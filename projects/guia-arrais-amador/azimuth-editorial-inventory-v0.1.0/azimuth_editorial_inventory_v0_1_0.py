#!/usr/bin/env python3
"""
Azimuth Editorial Extractor — DIL/Media Inventory v0.1.0
Read-only audit utility for ChatGPT export ZIP + manual editorial ZIP.
Python 3.10+, standard library only. Never modifies source archives.
"""
from __future__ import annotations
import argparse, collections, hashlib, json, re, sys, zipfile
from pathlib import Path
from datetime import datetime, timezone

TARGETS = {
    "6b0adf53-0c38-83ea-a20b-ec797293d37e": "Editorial 02 — Guia do Arrais-Amador (1)",
    "6b0e309b-6ad4-83e9-9a4d-b5b74c6ac855": "Editorial 02 — Guia do Arrais-Amador (2)",
}
MEDIA_TAGS = {"AsyncImage", "AsyncImageGroup", "svg"}
TAG_START = re.compile(r"<([A-Za-z][A-Za-z0-9:_-]*)")

def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()

def read_conversations(zf: zipfile.ZipFile):
    conversations = []
    for name in sorted(n for n in zf.namelist()
                       if re.fullmatch(r"conversations-\d+\.json", n)):
        conversations.extend(json.loads(zf.read(name).decode("utf-8")))
    return conversations

def active_chain(conv):
    mapping = conv.get("mapping", {})
    cur = conv.get("current_node")
    chain, seen = [], set()
    while cur and cur in mapping and cur not in seen:
        seen.add(cur)
        node = mapping[cur]
        chain.append(node)
        cur = node.get("parent")
    chain.reverse()
    return chain

def message_text(message):
    content = (message or {}).get("content") or {}
    parts = content.get("parts") or []
    return "\n".join(p for p in parts if isinstance(p, str))

def tag_end(text: str, start: int):
    """Find > outside quoted strings and JSX {...} expressions."""
    quote, brace, escaped = None, 0, False
    i = start
    while i < len(text):
        ch = text[i]
        if quote:
            if escaped: escaped = False
            elif ch == "\\": escaped = True
            elif ch == quote: quote = None
        else:
            if ch in ("'", '"', "`"): quote = ch
            elif ch == "{": brace += 1
            elif ch == "}" and brace: brace -= 1
            elif ch == ">" and brace == 0: return i + 1
        i += 1
    return None

def scan_tags(text: str):
    """Lex tags, then pair opening/closing tags to capture complete components."""
    tokens, i = [], 0
    while True:
        p = text.find("<", i)
        if p < 0: break
        # Ignore comments and declarations.
        if text.startswith("<!--", p):
            q = text.find("-->", p + 4)
            i = len(text) if q < 0 else q + 3
            continue
        m = TAG_START.match(text, p)
        if not m:
            i = p + 1
            continue
        end = tag_end(text, m.end())
        if end is None: break
        raw = text[p:end]
        name = m.group(1)
        closing = raw.startswith("</")
        self_closing = raw.rstrip().endswith("/>")
        tokens.append({"name": name, "start": p, "open_end": end,
                       "closing": closing, "self": self_closing, "raw": raw})
        i = end
    stack, components = [], []
    for t in tokens:
        if t["closing"]:
            # Pair with nearest matching opener; tolerate malformed/partial DIL.
            idx = next((j for j in range(len(stack)-1, -1, -1)
                        if stack[j]["name"] == t["name"]), None)
            if idx is not None:
                opener = stack[idx]
                del stack[idx:]
                components.append({
                    "tag": opener["name"], "start": opener["start"],
                    "end": t["open_end"], "raw": text[opener["start"]:t["open_end"]],
                    "complete": True
                })
        elif t["self"]:
            components.append({"tag": t["name"], "start": t["start"],
                               "end": t["open_end"], "raw": t["raw"],
                               "complete": True})
        else:
            stack.append(t)
    for opener in stack:
        components.append({"tag": opener["name"], "start": opener["start"],
                           "end": opener["open_end"],
                           "raw": text[opener["start"]:opener["open_end"]],
                           "complete": False})
    return sorted(components, key=lambda x: (x["start"], -(x["end"]-x["start"])))

def context_at(text: str, pos: int):
    before = text[:pos]
    headings = list(re.finditer(r"(?m)^\s{0,3}(#{1,6})\s+(.+?)\s*$", before))
    heading = headings[-1].group(2).strip() if headings else None
    module = None
    # Prefer explicit module number in the latest heading/context.
    for candidate in reversed(headings):
        s = candidate.group(2)
        mm = re.search(r"\b(?:M(?:ódulo)?\s*)?0?([1-9]|10)\b", s, re.I)
        if mm:
            module = f"M{int(mm.group(1)):02d}"
            break
    if not module:
        mm = re.search(r"(?i)\bM(?:ódulo)?\s*0?([1-9]|10)\b", before[-1500:])
        if mm: module = f"M{int(mm.group(1)):02d}"
    return module, heading

def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--export", required=True, type=Path)
    ap.add_argument("--manual", required=True, type=Path)
    ap.add_argument("--out", required=True, type=Path)
    args = ap.parse_args()
    for p in (args.export, args.manual):
        if not p.is_file() or not zipfile.is_zipfile(p):
            raise SystemExit(f"Arquivo ZIP inválido ou ausente: {p}")
    args.out.mkdir(parents=True, exist_ok=True)

    with zipfile.ZipFile(args.manual) as mz:
        bad = mz.testzip()
        if bad: raise SystemExit(f"ZIP manual corrompido: {bad}")
        manual_entries = [{"path": n, "size": mz.getinfo(n).file_size}
                          for n in mz.namelist() if not n.endswith("/")]
    with zipfile.ZipFile(args.export) as ez:
        bad = ez.testzip()
        if bad: raise SystemExit(f"ZIP export corrompido: {bad}")
        convs = read_conversations(ez)

    selected = [c for c in convs if c.get("conversation_id") in TARGETS]
    found = {c.get("conversation_id") for c in selected}
    missing = sorted(set(TARGETS) - found)
    if missing: raise SystemExit("Conversas-alvo não encontradas: " + ", ".join(missing))

    messages, components = [], []
    conv_summary = []
    for conv in selected:
        cid = conv["conversation_id"]
        chain = active_chain(conv)
        assistant_count = text_count = 0
        for order, node in enumerate(chain):
            msg = node.get("message") or {}
            author = (msg.get("author") or {}).get("role", "")
            if author != "assistant": continue
            assistant_count += 1
            txt = message_text(msg)
            if not txt.strip(): continue
            text_count += 1
            mid = msg.get("id") or node.get("id")
            messages.append({
                "conversation_id": cid, "conversation_title": conv.get("title"),
                "message_id": mid, "chain_order": order,
                "create_time": msg.get("create_time"),
                "content_type": (msg.get("content") or {}).get("content_type"),
                "text": txt
            })
            for comp in scan_tags(txt):
                module, heading = context_at(txt, comp["start"])
                components.append({
                    "conversation_id": cid, "conversation_title": conv.get("title"),
                    "message_id": mid, "chain_order": order,
                    "module_context": module, "heading_context": heading,
                    "tag": comp["tag"], "start_char": comp["start"],
                    "end_char": comp["end"], "complete": comp["complete"],
                    "raw": comp["raw"]
                })
        conv_summary.append({
            "conversation_id": cid, "title": conv.get("title"),
            "mapping_nodes": len(conv.get("mapping", {})),
            "active_chain_nodes": len(chain),
            "assistant_nodes_active_chain": assistant_count,
            "assistant_messages_with_text": text_count
        })

    tag_counts = collections.Counter(c["tag"] for c in components)
    media = [c for c in components if c["tag"] in MEDIA_TAGS]
    image_exact = tag_counts["AsyncImage"]
    group_exact = tag_counts["AsyncImageGroup"]
    svg_exact = tag_counts["svg"]

    # DIL image tags are query specifications; this inventory does not fetch rendered images.
    manifest = {
        "schema": "azimuth-editorial-inventory/0.1.0",
        "generated_at_utc": datetime.now(timezone.utc).isoformat(),
        "read_only": True,
        "source_files": {
            "chatgpt_export": {"path": str(args.export), "size_bytes": args.export.stat().st_size,
                               "sha256": sha256_file(args.export)},
            "manual_capture": {"path": str(args.manual), "size_bytes": args.manual.stat().st_size,
                               "sha256": sha256_file(args.manual)}
        },
        "manual_capture_entries": manual_entries,
        "conversations": conv_summary,
        "counts": {
            "assistant_messages_with_text": len(messages),
            "dil_components_all_tags": len(components),
            "tag_counts": dict(sorted(tag_counts.items())),
            "AsyncImage_exact": image_exact,
            "AsyncImageGroup_exact": group_exact,
            "svg_exact": svg_exact,
            "image_components_total": image_exact + group_exact
        },
        "media_components": media,
        "all_components": components,
        "messages": messages,
        "limitations": [
            "AsyncImage/AsyncImageGroup registram consultas e parâmetros DIL; não representam, por si só, arquivos de imagem recuperados.",
            "A associação módulo/seção é contextual e heurística; requer revisão humana.",
            "O inventário segue somente a cadeia ativa via current_node/parent; ramos alternativos não são incluídos.",
            "O ZIP-fonte e a captura manual não são modificados."
        ]
    }
    (args.out / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    with (args.out / "messages.jsonl").open("w", encoding="utf-8") as f:
        for row in messages: f.write(json.dumps(row, ensure_ascii=False) + "\n")

    lines = [
        "# Azimuth Editorial Extractor — Inventário DIL e mídia v0.1.0", "",
        f"Gerado em UTC: {manifest['generated_at_utc']}", "",
        "## Integridade e escopo", "",
        "- Leitura somente; arquivos de origem não foram alterados.",
        f"- ZIP do export: `{args.export.name}` — SHA-256 `{manifest['source_files']['chatgpt_export']['sha256']}`.",
        f"- ZIP da captura manual: `{args.manual.name}` — SHA-256 `{manifest['source_files']['manual_capture']['sha256']}`.",
        "- Conversas processadas pela cadeia ativa (`current_node` → `parent`), em ordem cronológica.", "",
        "## Conversas processadas", "",
        "| Conversa | Nós na cadeia ativa | Nós assistant | Mensagens assistant com texto |",
        "|---|---:|---:|---:|"
    ]
    for s in conv_summary:
        lines.append(f"| {s['title']} | {s['active_chain_nodes']} | {s['assistant_nodes_active_chain']} | {s['assistant_messages_with_text']} |")
    lines += ["", "## Componentes identificados", "",
              f"- Componentes DIL identificados: **{len(components)}**.",
              f"- `AsyncImage` (tag exata): **{image_exact}**.",
              f"- `AsyncImageGroup` (tag exata): **{group_exact}**.",
              f"- Total de componentes de imagem: **{image_exact + group_exact}**.",
              f"- `svg`: **{svg_exact}**.", "",
              "| Tag | Ocorrências |", "|---|---:|"]
    for tag, count in sorted(tag_counts.items(), key=lambda x: (-x[1], x[0])):
        lines.append(f"| `{tag}` | {count} |")
    lines += ["", "## Limitações e interpretação", "",
              "- `AsyncImage` e `AsyncImageGroup` preservam consultas e atributos DIL. Este inventário **não baixa nem recupera as imagens renderizadas**.",
              "- O campo `raw` de cada componente preserva o trecho original capturado, inclusive atributos e conteúdo interno quando o bloco pôde ser balanceado.",
              "- A identificação de módulo e cabeçalho é heurística, registrada como contexto, não como classificação editorial definitiva.",
              "- Apenas a cadeia ativa da conversa foi incluída. Ramos alternativos não foram concatenados.",
              "- A captura manual v3 é inventariada como estrutura de arquivos; seu conteúdo editorial não é alterado nem reescrito.",
              "", "## Arquivos", "",
              "- `manifest.json`: inventário completo, componentes, trechos DIL, metadados e mensagens.",
              "- `messages.jsonl`: mensagens assistant com texto, em ordem da cadeia ativa.",
              "- `report.md`: este relatório.", ""]
    (args.out / "report.md").write_text("\n".join(lines), encoding="utf-8")
    print(json.dumps({"out": str(args.out), "counts": manifest["counts"],
                      "conversations": conv_summary}, ensure_ascii=False, indent=2))

if __name__ == "__main__":
    main()
