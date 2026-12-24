#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Azimuth Editorial Extractor 2.1
Extrai capítulos/seções do caminho ativo das conversas exportadas do ChatGPT.
Preserva o texto original, identifica referências visuais e copia anexos da conversa.

Limitação importante:
- AsyncImage/AsyncImageGroup com query={...} guardam consultas/descrições visuais,
  não o arquivo binário da imagem. O script registra essas consultas no inventário,
  mas não consegue recuperar a imagem renderizada original a partir delas.
- Não baixa URLs automaticamente nem modifica o Markdown de origem.
"""
from __future__ import annotations

import argparse
import ast
import csv
import hashlib
import json
import re
import shutil
import unicodedata
import zipfile
from collections import defaultdict, Counter
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlparse

CONVERSATION_FILES = re.compile(r"(^|/)conversations-\d+\.json$")
SECTION_HEADING = re.compile(
    r"(?m)^(#{1,2})[ \t]+(\d{1,2}\.\d{1,2})(?!\.\d)"
    r"(?=$|[ \t]|[—–:.)-])(?:[ \t]*[—–:.)-]?[ \t]*)(.*?)\s*$"
)
MODULE_HEADING = re.compile(r"(?im)^(?:#{1,6}[ \t]*)?(?:\*\*)?M[ÓO]DULO[ \t]*0*(\d+)\b")
MODULE_NAMES = {
    1: "Introdução à Navegação Amadora",
    2: "Marinharia e Manobras",
    3: "RIPEAM",
    4: "Luzes e Marcas de Navegação",
    5: "Balizamento Marítimo Brasileiro",
    6: "Sinais de Perigo e Emergência",
    7: "Segurança e Sobrevivência",
    8: "Meteorologia e Condições de Navegação",
    9: "Comunicações Náuticas",
    10: "Revisão e Preparação para a Prova",
}

def slugify(value: str, limit: int = 75) -> str:
    value = unicodedata.normalize("NFKD", value).encode("ascii", "ignore").decode()
    value = re.sub(r"[^A-Za-z0-9]+", "-", value).strip("-").lower()
    return (value[:limit].rstrip("-") or "sem-titulo")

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
                if "mapping" in raw:
                    yield raw
                else:
                    yield from raw.values()

def active_path(conversation: dict):
    """Retorna apenas a cadeia ativa, do primeiro nó até current_node."""
    mapping = conversation.get("mapping") or {}
    current = conversation.get("current_node")
    path, seen = [], set()
    while current and current not in seen and current in mapping:
        seen.add(current)
        node = mapping[current] or {}
        path.append(current)
        current = node.get("parent")
    if path:
        return list(reversed(path))
    # Fallback para exportações sem current_node.
    return sorted(
        mapping.keys(),
        key=lambda k: (
            ((mapping[k] or {}).get("message") or {}).get("create_time") is None,
            (((mapping[k] or {}).get("message") or {}).get("create_time") or 0)
        )
    )

def get_text(message: dict) -> str:
    content = message.get("content") or {}
    parts = content.get("parts") or []
    collected = []
    for part in parts:
        if isinstance(part, str):
            collected.append(part)
        elif isinstance(part, dict):
            for key in ("text", "content"):
                if isinstance(part.get(key), str):
                    collected.append(part[key])
                    break
    if not collected and isinstance(content.get("text"), str):
        collected.append(content["text"])
    return "\n".join(x for x in collected if x).strip()

def assistant_messages(conversation: dict):
    mapping = conversation.get("mapping") or {}
    rows = []
    for order, node_id in enumerate(active_path(conversation), 1):
        node = mapping.get(node_id) or {}
        msg = node.get("message")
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
            "order": order,
        })
    return rows

def mask_fenced_code(text: str) -> str:
    """Oculta blocos de código para que headings dentro deles não virem divisões."""
    lines = text.splitlines(keepends=True)
    out, in_fence, fence_char, fence_len = [], False, None, 0
    for line in lines:
        stripped = line.lstrip()
        m = re.match(r"(`{3,}|~{3,})", stripped)
        if m:
            token = m.group(1)
            if not in_fence:
                in_fence, fence_char, fence_len = True, token[0], len(token)
            elif token[0] == fence_char and len(token) >= fence_len:
                in_fence, fence_char, fence_len = False, None, 0
            out.append("".join("\n" if ch == "\n" else "\r" if ch == "\r" else " " for ch in line))
        elif in_fence:
            out.append("".join("\n" if ch == "\n" else "\r" if ch == "\r" else " " for ch in line))
        else:
            out.append(line)
    return "".join(out)

def section_matches(text: str):
    masked = mask_fenced_code(text)
    found, seen_numbers = [], set()
    for match in SECTION_HEADING.finditer(masked):
        number = match.group(2)
        # Repetições do mesmo número dentro da mesma resposta são subtítulos/quadros,
        # não uma nova seção. A primeira ocorrência define o início da seção.
        if number in seen_numbers:
            continue
        seen_numbers.add(number)
        title = match.group(3).strip(" \t—–:.-)")
        found.append({
            "start": match.start(),
            "number": number,
            "title": title or f"Seção {number}",
            "level": len(match.group(1)),
        })
    return found

def detect_module(text: str, fallback: int | None = None):
    matches = list(MODULE_HEADING.finditer(text))
    if matches:
        return int(matches[-1].group(1))
    return fallback

def module_folder(root: Path, number: int) -> Path:
    name = MODULE_NAMES.get(number, f"Módulo {number:02d}")
    folder = root / f"MÓDULO {number:02d} - {name.upper()}"
    folder.mkdir(parents=True, exist_ok=True)
    (folder / "assets").mkdir(exist_ok=True)
    return folder

def unique_path(path: Path) -> Path:
    if not path.exists():
        return path
    stem, suffix, n = path.stem, path.suffix, 2
    while path.with_name(f"{stem}__{n:02d}{suffix}").exists():
        n += 1
    return path.with_name(f"{stem}__{n:02d}{suffix}")

def parse_query_value(raw: str):
    raw = raw.strip()
    if raw.startswith('"') and raw.endswith('"'):
        try:
            return json.loads(raw)
        except Exception:
            return raw[1:-1]
    if raw.startswith("{") and raw.endswith("}"):
        inner = raw[1:-1].strip()
        try:
            return ast.literal_eval(inner)
        except Exception:
            # Preserva o valor bruto se a expressão JSX não for literal Python.
            return inner
    return raw

def add_visual_record(records, *, source, message_id="", module="", section="",
                      kind="", description="", target="", status=""):
    records.append({
        "source": source,
        "source_message_id": message_id,
        "module": module,
        "section": section,
        "kind": kind,
        "description": description,
        "target": target,
        "status": status,
    })

def scan_visuals(text: str, source: str, message_id: str, visual_records: list,
                 source_kind="assistant"):
    matches = section_matches(text)
    # DIL AsyncImage e AsyncImageGroup: query descreve a busca, não é o binário.
    tag_re = re.compile(r"<(AsyncImageGroup|AsyncImage)\b([\s\S]*?)/>")
    for tag in tag_re.finditer(text):
        before = text[:tag.start()]
        prior = [m for m in matches if m["start"] < tag.start()]
        sec = prior[-1]["number"] if prior else ""
        mod = int(sec.split(".")[0]) if sec else detect_module(before)
        attrs = tag.group(2)
        qm = re.search(r"\bquery\s*=\s*(\{[\s\S]*?\}|\"(?:\\.|[^\"])*\")", attrs)
        query = parse_query_value(qm.group(1)) if qm else ""
        values = query if isinstance(query, (list, tuple)) else [query]
        for value in values:
            if not value:
                continue
            add_visual_record(
                visual_records, source=source, message_id=message_id,
                module=f"{mod:02d}" if mod else "", section=sec,
                kind=tag.group(1), description=str(value),
                status="consulta visual preservada; imagem binária não consta neste registro da conversa"
            )

    # Imagens Markdown.
    for m in re.finditer(r"!\[([^\]]*)\]\(([^)\s]+)(?:\s+[^)]*)?\)", text):
        target = m.group(2).strip()
        prior = [x for x in matches if x["start"] < m.start()]
        sec = prior[-1]["number"] if prior else ""
        mod = int(sec.split(".")[0]) if sec else detect_module(text[:m.start()])
        status = "URL externa não baixada" if target.lower().startswith(("http://", "https://")) else "referência local; verificar existência do arquivo"
        add_visual_record(
            visual_records, source=source, message_id=message_id,
            module=f"{mod:02d}" if mod else "", section=sec,
            kind="Markdown image", description=m.group(1), target=target, status=status
        )

    # Tags HTML img.
    for m in re.finditer(r"<img\b[^>]*\bsrc\s*=\s*[\"']([^\"']+)[\"'][^>]*>", text, re.I):
        target = m.group(1)
        prior = [x for x in matches if x["start"] < m.start()]
        sec = prior[-1]["number"] if prior else ""
        mod = int(sec.split(".")[0]) if sec else detect_module(text[:m.start()])
        status = "URL externa não baixada" if target.lower().startswith(("http://", "https://")) else "referência local; verificar existência do arquivo"
        add_visual_record(
            visual_records, source=source, message_id=message_id,
            module=f"{mod:02d}" if mod else "", section=sec,
            kind="HTML img", target=target, status=status
        )

def extract_attachments(archive: zipfile.ZipFile, conversations: list, root: Path,
                        visual_records: list, attachment_records: list):
    names = set(archive.namelist())
    name_map = {}
    if "conversation_asset_file_names.json" in names:
        try:
            name_map = json.loads(archive.read("conversation_asset_file_names.json"))
        except Exception:
            name_map = {}
    seen_hashes = {}
    for conv in conversations:
        title = conv.get("title") or "Conversa"
        mapping = conv.get("mapping") or {}
        for node_id in active_path(conv):
            msg = (mapping.get(node_id) or {}).get("message") or {}
            md = msg.get("metadata") or {}
            for att in md.get("attachments") or []:
                aid = att.get("id")
                if not aid:
                    continue
                archive_name = aid + ".dat"
                if archive_name not in names:
                    attachment_records.append({
                        "conversation": title, "name": att.get("name",""),
                        "id": aid, "status": "arquivo binário não encontrado no ZIP"
                    })
                    continue
                data = archive.read(archive_name)
                digest = hashlib.sha256(data).hexdigest()
                original = att.get("name") or name_map.get(archive_name) or aid
                is_image = (att.get("mime_type") or "").startswith("image/")
                folder = root / ("ANEXOS-DA-CONVERSA/assets" if is_image else "ANEXOS-DA-CONVERSA")
                folder.mkdir(parents=True, exist_ok=True)
                safe_name = Path(original).name
                target = unique_path(folder / safe_name)
                target.write_bytes(data)
                duplicate_of = seen_hashes.get(digest, "")
                seen_hashes[digest] = str(target.relative_to(root))
                attachment_records.append({
                    "conversation": title, "name": original, "id": aid,
                    "mime_type": att.get("mime_type",""), "size": len(data),
                    "sha256": digest, "file": str(target.relative_to(root)),
                    "duplicate_of": duplicate_of, "status": "copiado"
                })
                if is_image:
                    add_visual_record(
                        visual_records, source=f"anexo:{original}", message_id=aid,
                        kind="image attachment", description=original,
                        target=str(target.relative_to(root)),
                        status="arquivo binário copiado do ZIP"
                    )
                if target.suffix.lower() in {".md", ".markdown", ".txt"}:
                    try:
                        body = data.decode("utf-8-sig")
                    except UnicodeDecodeError:
                        continue
                    scan_visuals(body, f"anexo:{original}", aid, visual_records, "attachment")

def write_csv(path: Path, rows: list[dict], fields: list[str]):
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", newline="", encoding="utf-8-sig") as f:
        writer = csv.DictWriter(f, fieldnames=fields, extrasaction="ignore")
        writer.writeheader()
        writer.writerows(rows)

def extract_selected(conversations: list, output: Path, archive: zipfile.ZipFile):
    output.mkdir(parents=True, exist_ok=True)
    visual_records, attachment_records = [], []
    section_records, auxiliary_records, intro_records = [], [], []
    conversation_summaries = []

    for conv in conversations:
        title = conv.get("title") or "Conversa sem título"
        conv_id = conv.get("conversation_id") or conv.get("id") or ""
        rows = assistant_messages(conv)
        conversation_summaries.append({
            "title": title, "conversation_id": conv_id,
            "assistant_text_messages": len(rows)
        })
        for row in rows:
            text = row["text"]
            scan_visuals(text, title, row["message_id"], visual_records)
            matches = section_matches(text)
            module = detect_module(text)
            if matches:
                first = matches[0]["start"]
                prefix = text[:first].strip()
                if prefix:
                    module_match = MODULE_HEADING.search(prefix)
                    if module_match:
                        prefix = prefix[module_match.start():].strip()
                        # Não cria um arquivo de introdução quando o prefixo contém
                        # somente o cabeçalho do módulo repetido antes da seção.
                        body_after_heading = "\\n".join(prefix.splitlines()[1:]).strip()
                        if len(body_after_heading) >= 50:
                            intro_records.append({
                                "module": detect_module(prefix),
                                "text": prefix, "title": title,
                                "message_id": row["message_id"], "order": row["order"]
                            })
                    else:
                        auxiliary_records.append({
                            "title": title, "message_id": row["message_id"],
                            "order": row["order"], "text": prefix,
                            "reason": "texto anterior ao primeiro cabeçalho de seção"
                        })
                for i, match in enumerate(matches):
                    end = matches[i+1]["start"] if i+1 < len(matches) else len(text)
                    body = text[match["start"]:end].strip()
                    section_records.append({
                        "conversation": title, "conversation_id": conv_id,
                        "message_id": row["message_id"], "message_order": row["order"],
                        "module": int(match["number"].split(".")[0]),
                        "section": match["number"], "section_title": match["title"],
                        "heading_level": match["level"], "text": body,
                        "characters": len(body)
                    })
            else:
                mod_match = MODULE_HEADING.search(text)
                if mod_match:
                    intro_records.append({
                        "module": int(mod_match.group(1)),
                        "text": text[mod_match.start():].strip(), "title": title,
                        "message_id": row["message_id"], "order": row["order"]
                    })
                else:
                    auxiliary_records.append({
                        "title": title, "message_id": row["message_id"],
                        "order": row["order"], "text": text,
                        "reason": "resposta sem cabeçalho de módulo/seção"
                    })

    # Detecta seções repetidas entre respostas/conversas antes de nomear arquivos.
    section_counts = Counter((r["module"], r["section"]) for r in section_records)
    section_seen = Counter()
    for record in section_records:
        mod = record["module"]
        folder = module_folder(output, mod)
        section_seen[(mod, record["section"])] += 1
        version = section_seen[(mod, record["section"])]
        version_suffix = f"__v{version:02d}" if section_counts[(mod, record["section"])] > 1 else ""
        filename = f"{record['section']}-{slugify(record['section_title'])}{version_suffix}.md"
        target = unique_path(folder / filename)
        target.write_text(record["text"].rstrip() + "\n", encoding="utf-8")
        record["file"] = str(target.relative_to(output))
        record["version"] = version
        record["duplicate_section_number"] = section_counts[(mod, record["section"])] > 1

    # Introduções de módulo.
    intro_counts = Counter()
    for record in intro_records:
        folder = module_folder(output, record["module"])
        intro_counts[record["module"]] += 1
        suffix = "" if intro_counts[record["module"]] == 1 else f"-{intro_counts[record['module']]:02d}"
        target = unique_path(folder / f"00-INTRODUCAO{suffix}.md")
        target.write_text(record["text"].rstrip() + "\n", encoding="utf-8")
        record["file"] = str(target.relative_to(output))

    # Respostas auxiliares não são misturadas aos capítulos.
    for i, record in enumerate(auxiliary_records, 1):
        folder = output / "MATERIAIS-AUXILIARES" / slugify(record["title"])
        folder.mkdir(parents=True, exist_ok=True)
        name = f"msg-{i:03d}-{slugify(record['text'].splitlines()[0][:50])}.md"
        target = unique_path(folder / name)
        target.write_text(record["text"].rstrip() + "\n", encoding="utf-8")
        record["file"] = str(target.relative_to(output))

    # Copia anexos do caminho ativo e também inventaria imagens em anexos Markdown.
    extract_attachments(archive, conversations, output, visual_records, attachment_records)

    # Conflitos: todas as ocorrências de uma mesma numeração.
    groups = defaultdict(list)
    for record in section_records:
        groups[(record["module"], record["section"])].append(record)
    conflict_rows = []
    for (mod, sec), items in groups.items():
        if len(items) > 1:
            for item in items:
                conflict_rows.append({
                    "module": f"{mod:02d}", "section": sec,
                    "occurrences": len(items), "title": item["section_title"],
                    "conversation": item["conversation"],
                    "message_id": item["message_id"], "file": item["file"]
                })

    reports = output / "RELATORIOS"
    reports.mkdir(exist_ok=True)
    write_csv(reports / "inventario-visual.csv", visual_records,
              ["source","source_message_id","module","section","kind","description","target","status"])
    write_csv(reports / "anexos.csv", attachment_records,
              ["conversation","name","id","mime_type","size","sha256","file","duplicate_of","status"])
    write_csv(reports / "conflitos-secoes.csv", conflict_rows,
              ["module","section","occurrences","title","conversation","message_id","file"])

    manifest = {
        "schema": "azimuth-editorial-extractor-manifest-v2.1",
        "created_at": datetime.now(timezone.utc).isoformat(),
        "source_conversations": conversation_summaries,
        "section_occurrences": len(section_records),
        "unique_section_numbers": len(set((r["module"], r["section"]) for r in section_records)),
        "duplicate_section_numbers": len({(r["module"], r["section"]) for r in section_records if r["duplicate_section_number"]}),
        "module_section_counts": dict(Counter(f"M{r['module']:02d}" for r in section_records)),
        "module_intro_files": len(intro_records),
        "auxiliary_responses": len(auxiliary_records),
        "visual_records": len(visual_records),
        "attachments_copied": sum(1 for x in attachment_records if x.get("status") == "copiado"),
        "image_attachments_copied": sum(
            1 for x in attachment_records
            if x.get("status") == "copiado" and (x.get("mime_type") or "").startswith("image/")
        ),
        "sections": section_records,
        "introductions": intro_records,
        "auxiliary": auxiliary_records,
        "visual_inventory": visual_records,
        "attachments": attachment_records,
    }
    (reports / "manifesto-extracao.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    (output / "LEIA-ME.md").write_text(
        "# Extração editorial Azimuth\n\n"
        "Os arquivos dos módulos contêm seções extraídas das respostas do assistente no caminho ativo das conversas.\n\n"
        f"- Ocorrências de seções: **{len(section_records)}**\n"
        f"- Numerações únicas: **{manifest['unique_section_numbers']}**\n"
        f"- Numerações com versões concorrentes: **{manifest['duplicate_section_numbers']}**\n"
        f"- Registros visuais: **{len(visual_records)}**\n"
        f"- Anexos copiados: **{manifest['attachments_copied']}**\n"
        f"- Anexos que são imagens binárias: **{manifest['image_attachments_copied']}**\n\n"
        "Consulte `RELATORIOS/manifesto-extracao.json`, `inventario-visual.csv`, "
        "`conflitos-secoes.csv` e `anexos.csv`.\n\n"
        "**Limitação de imagens:** componentes `AsyncImage` e `AsyncImageGroup` com `query` "
        "fornecem descrições de busca, não os arquivos binários originais. O inventário preserva "
        "essas descrições; imagens binárias só são copiadas quando existem como anexos no ZIP.\n",
        encoding="utf-8"
    )
    return manifest

def main():
    parser = argparse.ArgumentParser(
        description="Azimuth Editorial Extractor 2.1 — capítulos, seções, anexos e inventário visual."
    )
    parser.add_argument("export_zip", type=Path, help="ZIP original da exportação do ChatGPT")
    parser.add_argument("-o", "--output", type=Path, default=Path("extracoes"), help="Pasta de saída")
    parser.add_argument("--list", action="store_true", help="Lista as conversas disponíveis")
    parser.add_argument("--conversation-id", action="append", help="ID exato; pode ser repetido")
    parser.add_argument("--title", help="Trecho do título para localizar exatamente uma conversa")
    args = parser.parse_args()

    conversations = list(read_export(args.export_zip))
    if args.list:
        for i, c in enumerate(conversations, 1):
            print(f"{i:03d} | {c.get('title','(sem título)')} | {c.get('conversation_id','')}")
        print(f"\nTotal: {len(conversations)} conversas")
        return
    if bool(args.conversation_id) == bool(args.title):
        parser.error("Informe --conversation-id (uma ou mais vezes) ou --title.")
    if args.conversation_id:
        wanted = set(args.conversation_id)
        selected = [c for c in conversations if c.get("conversation_id") in wanted]
        missing = wanted - {c.get("conversation_id") for c in selected}
        if missing:
            raise SystemExit("IDs não encontrados: " + ", ".join(sorted(missing)))
    else:
        selected = [c for c in conversations if args.title.casefold() in (c.get("title") or "").casefold()]
        if len(selected) != 1:
            raise SystemExit(
                f"Esperada exatamente 1 conversa; encontradas {len(selected)}. Use --list ou --conversation-id."
            )
    with zipfile.ZipFile(args.export_zip) as archive:
        result = extract_selected(selected, args.output, archive)
    print(f"Extração concluída: {args.output}")
    print(f"{result['section_occurrences']} ocorrências de seção; "
          f"{result['unique_section_numbers']} numerações únicas; "
          f"{result['visual_records']} registros visuais; "
          f"{result['attachments_copied']} anexos copiados.")

if __name__ == "__main__":
    main()
