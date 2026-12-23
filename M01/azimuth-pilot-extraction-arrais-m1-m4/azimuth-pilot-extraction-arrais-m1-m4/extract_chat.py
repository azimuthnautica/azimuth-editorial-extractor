#!/usr/bin/env python3
"""Extrai respostas textuais do assistente de uma conversa da exportação ChatGPT.
Uso:
  python extract_chat.py export.zip --conversation-id UUID --output ./saida
  python extract_chat.py export.zip --title "Editorial 02" --output ./saida

Preserva o texto e DIL; não baixa imagens. A divisão é por resposta do assistente,
não por heurística semântica. Mensagens sem numeração de seção viram introduções.
"""
import argparse, json, re, zipfile, unicodedata
from pathlib import Path

def slugify(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii","ignore").decode()
    return (re.sub(r"[^A-Za-z0-9]+", "-", s).strip("-").lower() or "sem-titulo")[:75]

def load_conversations(zpath):
    with zipfile.ZipFile(zpath) as z:
        names = [n for n in z.namelist()
                 if re.fullmatch(r"conversations-\d+\.json", Path(n).name)]
        for name in sorted(names):
            obj = json.loads(z.read(name))
            yield from (obj if isinstance(obj, list) else obj.values())

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("export_zip")
    group = ap.add_mutually_exclusive_group(required=True)
    group.add_argument("--conversation-id")
    group.add_argument("--title", help="Trecho do título da conversa")
    ap.add_argument("--output", required=True)
    args = ap.parse_args()

    conversations = list(load_conversations(args.export_zip))
    if args.conversation_id:
        found = [x for x in conversations if x.get("conversation_id") == args.conversation_id]
    else:
        found = [x for x in conversations if args.title.casefold() in x.get("title","").casefold()]
    if len(found) != 1:
        raise SystemExit(f"Esperada 1 conversa; encontradas {len(found)}. Refine o identificador/título.")
    conv = found[0]
    out = Path(args.output); out.mkdir(parents=True, exist_ok=True)
    records = []
    for node_id, node in conv.get("mapping", {}).items():
        msg = node.get("message")
        if not msg or msg.get("author",{}).get("role") != "assistant":
            continue
        content = msg.get("content") or {}
        parts = content.get("parts") or []
        text = "\n".join(p for p in parts if isinstance(p, str)).strip()
        if not text:
            continue
        # A seleção editorial é intencionalmente conservadora: mensagens com
        # cabeçalho de módulo ou seção numerada são exportadas; demais mensagens
        # são ignoradas para não misturar planejamento e conversa operacional.
        module = re.search(r"(?im)^#\s*M[ÓO]DULO\s*0?(\d+)\b", text)
        section = re.search(r"(?im)^#{1,3}\s*(\d{1,2}\\.\d{1,2})\s*[—–-]?\s*(.+?)\s*$", text)
        if not module and not section:
            continue
        module_no = int(section.group(1).split(".")[0]) if section else int(module.group(1))
        folder = out / f"M{module_no:02d}"; folder.mkdir(exist_ok=True)
        if section:
            filename = f"{section.group(1)}-{slugify(section.group(2))}.md"
        else:
            heading = next((x.lstrip("# ").strip() for x in text.splitlines() if x.strip()), "introducao")
            filename = f"introducao-{slugify(heading)}.md"
        target = folder / filename
        target.write_text(text + "\n", encoding="utf-8")
        records.append({"message_id": node_id, "file": str(target.relative_to(out)),
                        "characters": len(text), "section": section.group(1) if section else None})
    (out / "manifest.json").write_text(json.dumps({
        "conversation_id": conv.get("conversation_id"), "title": conv.get("title"),
        "extracted_messages": len(records), "items": records
    }, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"{len(records)} mensagens exportadas para {out}")

if __name__ == "__main__":
    main()
