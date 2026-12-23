#!/usr/bin/env python3
"""
Azimuth Editorial Extractor 2.0
Extrai mensagens do assistente de conversas selecionadas na exportação oficial do ChatGPT.
Preserva texto/DIL. Não faz revisão editorial nem baixa imagens nesta versão.
"""
from __future__ import annotations
import argparse, json, re, zipfile, unicodedata, sys
from pathlib import Path
from datetime import datetime, timezone

CONVERSATION_FILES = re.compile(r"(^|/)conversations-\d+\.json$")
# Cria arquivos apenas para seções principais no formato "## 3.5 — Título".
# Subtítulos numerados (## 3.5.1) e títulos ###/#### permanecem no mesmo arquivo.
SECTION_HEADING = re.compile(
    r"(?m)^(##)(?!#)\s*(\d{1,2}\.\d{1,2})(?=\s|[—–:\-) ]|$)\s*[—–:\-.)]?\s*(.*?)\s*$"
)
MODULE_HEADING = re.compile(r"(?im)^#{1,6}\s*M[ÓO]DULO\s*0*(\d+)\b")
CHAPTER_HEADING = re.compile(r"(?m)^(#{1,6})\s*((?:CAP[IÍ]TULO|M[ÓO]DULO)\s+\d+.*?)\s*$", re.I)

def slugify(value: str) -> str:
    value = unicodedata.normalize("NFKD", value).encode("ascii", "ignore").decode()
    value = re.sub(r"[^A-Za-z0-9]+", "-", value).strip("-").lower()
    return (value[:80].rstrip("-") or "sem-titulo")

def read_export(zip_path: Path):
    with zipfile.ZipFile(zip_path) as archive:
        names = sorted(n for n in archive.namelist() if CONVERSATION_FILES.search(n))
        if not names:
            raise RuntimeError("Não encontrei conversations-*.json no ZIP.")
        for name in names:
            raw = json.loads(archive.read(name))
            if isinstance(raw, list):
                yield from raw
            elif isinstance(raw, dict):
                # Algumas exportações podem envolver os registros em uma chave.
                if "mapping" in raw:
                    yield raw
                else:
                    yield from raw.values()

def get_text(message: dict) -> str:
    content = message.get("content") or {}
    parts = content.get("parts") or []
    collected = []
    for part in parts:
        if isinstance(part, str):
            collected.append(part)
        elif isinstance(part, dict):
            # Preserva representações textuais disponíveis sem serializar blobs.
            for key in ("text", "content"):
                if isinstance(part.get(key), str):
                    collected.append(part[key])
                    break
    return "\n".join(x for x in collected if x).strip()

def assistant_messages(conversation: dict):
    mapping = conversation.get("mapping") or {}
    rows = []
    for node_id, node in mapping.items():
        msg = (node or {}).get("message")
        if not msg or (msg.get("author") or {}).get("role") != "assistant":
            continue
        text = get_text(msg)
        if not text:
            continue
        rows.append({
            "message_id": msg.get("id") or node_id,
            "create_time": msg.get("create_time"),
            "text": text,
            "metadata": msg.get("metadata") or {},
        })
    # create_time gives chronological order; stable sort retains source order for ties/missing values.
    rows.sort(key=lambda r: (r["create_time"] is None, r["create_time"] or 0))
    return rows

def split_sections(text: str):
    """Divide somente em cabeçalhos numerados explícitos; mantém integralmente cada trecho."""
    matches = list(SECTION_HEADING.finditer(text))
    if not matches:
        return []
    # Evita falsos positivos de numeração em listas: exige cabeçalho Markdown.
    chunks = []
    prefix = text[:matches[0].start()].strip()
    for idx, match in enumerate(matches):
        start = match.start()
        end = matches[idx+1].start() if idx+1 < len(matches) else len(text)
        body = text[start:end].strip()
        number = match.group(2)
        title = match.group(3).strip(" —–:-")
        chunks.append({"number": number, "title": title or f"Seção {number}", "text": body})
    if prefix:
        chunks.insert(0, {"number": None, "title": "Introdução ou conteúdo anterior à primeira seção", "text": prefix})
    return chunks

def detect_module(section_number: str | None, text: str, fallback: int | None):
    if section_number:
        return int(section_number.split(".")[0])
    match = MODULE_HEADING.search(text)
    if match:
        return int(match.group(1))
    return fallback or 0

def write_conversation(conversation: dict, output: Path):
    title = conversation.get("title") or "Conversa sem título"
    rows = assistant_messages(conversation)
    output.mkdir(parents=True, exist_ok=True)
    items, counters = [], {}
    current_module = None

    for order, row in enumerate(rows, 1):
        text = row["text"]
        pieces = split_sections(text)
        if pieces:
            for piece in pieces:
                module_no = detect_module(piece["number"], piece["text"], current_module)
                if module_no:
                    current_module = module_no
                folder = output / (f"M{module_no:02d}" if module_no else "SEM-MODULO")
                folder.mkdir(parents=True, exist_ok=True)
                if piece["number"]:
                    filename = f"{piece['number']}-{slugify(piece['title'])}.md"
                else:
                    counters[module_no] = counters.get(module_no, 0) + 1
                    filename = f"conteudo-adicional-{counters[module_no]:02d}.md"
                target = folder / filename
                # Não sobrescreve silenciosamente arquivos em colisão.
                if target.exists():
                    stem, suffix, n = target.stem, target.suffix, 2
                    while (target.with_name(f"{stem}-{n}{suffix}")).exists():
                        n += 1
                    target = target.with_name(f"{stem}-{n}{suffix}")
                target.write_text(piece["text"].rstrip() + "\n", encoding="utf-8")
                items.append({
                    "source_message_id": row["message_id"],
                    "source_message_order": order,
                    "create_time": row["create_time"],
                    "module": folder.name,
                    "section_number": piece["number"],
                    "section_title": piece["title"],
                    "file": str(target.relative_to(output)),
                    "characters": len(piece["text"]),
                    "preserves_dil": True,
                })
        else:
            # Mantém respostas editoriais não numeradas em vez de descartá-las.
            module_no = detect_module(None, text, current_module)
            if module_no:
                current_module = module_no
            folder = output / (f"M{module_no:02d}" if module_no else "SEM-MODULO")
            folder.mkdir(parents=True, exist_ok=True)
            counters[module_no] = counters.get(module_no, 0) + 1
            target = folder / f"resposta-{order:03d}-{slugify(text.splitlines()[0][:55])}.md"
            target.write_text(text.rstrip() + "\n", encoding="utf-8")
            items.append({
                "source_message_id": row["message_id"],
                "source_message_order": order,
                "create_time": row["create_time"],
                "module": folder.name,
                "section_number": None,
                "section_title": "Resposta sem cabeçalho numerado",
                "file": str(target.relative_to(output)),
                "characters": len(text),
                "preserves_dil": True,
            })

    manifest = {
        "schema": "azimuth-editorial-extractor-manifest-v2",
        "source_conversation_id": conversation.get("conversation_id"),
        "source_conversation_title": title,
        "extracted_at": datetime.now(timezone.utc).isoformat(),
        "assistant_messages_found": len(rows),
        "files_created": len(items),
        "total_characters": sum(x["characters"] for x in items),
        "images": "Não capturadas nesta etapa; usar capturador do navegador.",
        "items": items,
    }
    (output / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    (output / "LEIA-ME.md").write_text(
        f"# {title}\n\n"
        f"Conversa: `{conversation.get('conversation_id')}`\n\n"
        f"Respostas do assistente encontradas: {len(rows)}  \n"
        f"Arquivos gerados: {len(items)}\n\n"
        "Os textos foram preservados conforme a exportação. DIL não foi convertido. "
        "A divisão automática utiliza cabeçalhos Markdown numerados quando disponíveis. "
        "Conteúdos sem cabeçalho são mantidos como respostas independentes para revisão editorial.\n",
        encoding="utf-8"
    )
    return manifest

def main():
    parser = argparse.ArgumentParser(description="Extrator reutilizável de chats editoriais do ChatGPT.")
    parser.add_argument("export_zip", type=Path, help="ZIP original da exportação do ChatGPT")
    parser.add_argument("-o", "--output", type=Path, default=Path("extracoes"), help="Pasta de saída")
    parser.add_argument("--list", action="store_true", help="Lista as conversas disponíveis")
    parser.add_argument("--conversation-id", help="ID exato da conversa")
    parser.add_argument("--title", help="Trecho do título para localizar a conversa")
    args = parser.parse_args()

    conversations = list(read_export(args.export_zip))
    if args.list:
        for i, c in enumerate(conversations, 1):
            print(f"{i:03d} | {c.get('title','(sem título)')} | {c.get('conversation_id','')}")
        print(f"\nTotal: {len(conversations)} conversas")
        return
    if bool(args.conversation_id) == bool(args.title):
        parser.error("Informe --conversation-id ou --title.")
    if args.conversation_id:
        selected = [c for c in conversations if c.get("conversation_id") == args.conversation_id]
    else:
        selected = [c for c in conversations if args.title.casefold() in (c.get("title") or "").casefold()]
    if len(selected) != 1:
        raise SystemExit(f"Esperada exatamente 1 conversa; encontradas {len(selected)}. Use --list e refine a seleção.")
    safe_name = slugify(selected[0].get("title") or "conversa")
    destination = args.output / safe_name
    result = write_conversation(selected[0], destination)
    print(f"Extração concluída: {destination}")
    print(f"{result['files_created']} arquivos; {result['assistant_messages_found']} respostas do assistente.")

if __name__ == "__main__":
    main()
