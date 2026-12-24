#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import argparse, csv, hashlib, html, zipfile
from pathlib import Path

def detect(data):
    sigs = [
        (b"\xff\xd8\xff", ".jpg", "image/jpeg"),
        (b"\x89PNG\r\n\x1a\n", ".png", "image/png"),
        (b"GIF87a", ".gif", "image/gif"),
        (b"GIF89a", ".gif", "image/gif"),
        (b"BM", ".bmp", "image/bmp"),
        (b"II*\x00", ".tif", "image/tiff"),
        (b"MM\x00*", ".tif", "image/tiff"),
        (b"\x00\x00\x01\x00", ".ico", "image/x-icon"),
    ]
    for sig, ext, mime in sigs:
        if data.startswith(sig):
            return ext, mime
    if len(data) >= 12 and data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        return ".webp", "image/webp"
    if b"<svg" in data[:4096].lower():
        return ".svg", "image/svg+xml"
    return None, None

def main():
    ap = argparse.ArgumentParser(description="Organiza imagens de ZIP por seção.")
    ap.add_argument("zip_entrada")
    ap.add_argument("--secao", required=True)
    ap.add_argument("--titulo", default="")
    ap.add_argument("--saida", default="")
    a = ap.parse_args()
    sec = a.secao.strip()
    if not sec or any(c in sec for c in '<>:"/\\|?*'):
        raise SystemExit("Número de seção inválido (exemplo: 1.5).")
    src = Path(a.zip_entrada).expanduser().resolve()
    if not src.is_file():
        raise SystemExit(f"ZIP não encontrado: {src}")
    out = Path(a.saida).expanduser().resolve() if a.saida else src.parent / f"AZIMUTH_SECAO_{sec}_ORGANIZADA"
    assets = out / "assets" / sec
    assets.mkdir(parents=True, exist_ok=True)
    rows, skipped, hashes = [], [], set()
    with zipfile.ZipFile(src) as z:
        for item in z.infolist():
            if item.is_dir() or item.filename.startswith("__MACOSX/"):
                continue
            data = z.read(item)
            ext, mime = detect(data)
            if not ext:
                skipped.append(item.filename)
                continue
            digest = hashlib.sha256(data).hexdigest()
            if digest in hashes:
                continue
            hashes.add(digest)
            name = f"{sec}-img-{len(rows)+1:03d}{ext}"
            (assets / name).write_bytes(data)
            rows.append({"arquivo": name, "caminho": f"assets/{sec}/{name}",
                         "origem_zip": item.filename, "formato": mime,
                         "bytes": len(data), "sha256": digest})
    if not rows:
        raise SystemExit("Nenhuma imagem reconhecida no ZIP.")
    out.mkdir(parents=True, exist_ok=True)
    with (out / f"inventario-{sec}.csv").open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0]), delimiter=";")
        w.writeheader()
        w.writerows(rows)
    title = a.titulo.strip() or f"Seção {sec}"
    cards = []
    for r in rows:
        rel, name = html.escape(r["caminho"], quote=True), html.escape(r["arquivo"])
        cards.append(f'<article><a href="{rel}" target="_blank"><img src="{rel}" alt="{name}" loading="lazy"></a><h3>{name}</h3><p>{r["formato"]} · {r["bytes"]} bytes</p></article>')
    page = f'''<!doctype html><html lang="pt-br"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>{html.escape(title)}</title>
<style>body{{font:15px Arial;background:#f3f4f6;margin:24px;color:#222}}
main{{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:16px}}
article{{background:white;border:1px solid #ddd;border-radius:9px;padding:12px;overflow-wrap:anywhere}}
img{{width:100%;height:190px;object-fit:contain;background:#eee}}h3{{font-size:15px}}</style>
</head><body><h1>{html.escape(title)} — galeria local</h1>
<p>{len(rows)} imagens organizadas. Clique na imagem para abrir o arquivo.</p>
<main>{''.join(cards)}</main></body></html>'''
    (out / f"galeria-{sec}.html").write_text(page, encoding="utf-8")
    (out / "LEIA-ME.txt").write_text(
        f"AZIMUTH — SEÇÃO {sec}\nImagens organizadas: {len(rows)}\n"
        "Extensões identificadas pelo conteúdo binário. Arquivos copiados sem recompressão.\n"
        f"Arquivos ignorados: {len(skipped)}\n", encoding="utf-8")
    package = src.parent / f"AZIMUTH_SECAO_{sec}_ORGANIZADA.zip"
    with zipfile.ZipFile(package, "w", zipfile.ZIP_DEFLATED) as z:
        for file in out.rglob("*"):
            if file.is_file():
                z.write(file, file.relative_to(out).as_posix())
    print(f"Imagens: {len(rows)} | Ignorados: {len(skipped)}")
    print(f"Pasta: {out}\nPacote: {package}")
    if skipped:
        print("Arquivos ignorados:", *skipped, sep="\n - ")

if __name__ == "__main__":
    main()
