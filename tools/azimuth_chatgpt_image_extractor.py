#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Azimuth ChatGPT Image Extractor
Extrai imagens binárias presentes em uma exportação ZIP do ChatGPT,
inclusive arquivos sem extensão, e gera inventários de arquivos e referências.

Python 3.10+ | Biblioteca padrão
"""
from __future__ import annotations
import argparse, csv, hashlib, json, mimetypes, os, re, shutil, sys, zipfile
from pathlib import Path, PurePosixPath
from collections import Counter

CONV_RE = re.compile(r"(^|/)conversations-\d+\.json$", re.I)
IMG_EXTS = {".png",".jpg",".jpeg",".gif",".webp",".bmp",".tif",".tiff",".svg",".avif",".heic",".ico"}
MAGIC = [
    (b"\x89PNG\r\n\x1a\n", ".png", "PNG"),
    (b"\xff\xd8\xff", ".jpg", "JPEG"),
    (b"GIF87a", ".gif", "GIF"),
    (b"GIF89a", ".gif", "GIF"),
    (b"BM", ".bmp", "BMP"),
    (b"II*\x00", ".tif", "TIFF"),
    (b"MM\x00*", ".tif", "TIFF"),
    (b"\x00\x00\x01\x00", ".ico", "ICO"),
]
def identify(data: bytes, name: str):
    low = name.lower()
    ext = PurePosixPath(low).suffix
    for sig, out_ext, label in MAGIC:
        if data.startswith(sig):
            return out_ext, label
    if data.startswith(b"RIFF") and data[8:12] == b"WEBP":
        return ".webp", "WEBP"
    if len(data) >= 12 and data[4:8] == b"ftyp":
        brand = data[8:12]
        if brand in (b"avif", b"avis"):
            return ".avif", "AVIF"
        if brand in (b"heic", b"heix", b"hevc", b"mif1"):
            return ".heic", "HEIC/HEIF"
    head = data[:2048].lstrip(b"\xef\xbb\xbf \t\r\n")
    if b"<svg" in head[:1024].lower() or head.lower().startswith(b"<?xml") and b"<svg" in head[:2048].lower():
        return ".svg", "SVG"
    if ext in IMG_EXTS:
        # Extension is a fallback only; don't mislabel arbitrary data.
        if ext == ".svg" and b"<svg" in head.lower():
            return ".svg", "SVG"
        if ext in {".png",".jpg",".jpeg",".gif",".webp",".bmp",".tif",".tiff",".avif",".heic",".ico"}:
            return ext, ext.lstrip(".").upper()+" (extensão)"
    return None

def sha(data):
    return hashlib.sha256(data).hexdigest()

def safe_name(s):
    s = re.sub(r"[^A-Za-z0-9._-]+", "_", s)
    return s.strip("._")[:100] or "arquivo"

def walk_refs(obj, path="$"):
    """Coleta strings que parecem apontar para imagem/anexo; não baixa URLs."""
    out=[]
    if isinstance(obj, dict):
        for k,v in obj.items():
            kp=f"{path}.{k}"
            if isinstance(v, str):
                vl=v.strip()
                kl=k.lower()
                if (any(x in kl for x in ("image","asset","file","attachment","photo","picture"))
                    or vl.startswith(("file-service://","az://","https://")) and
                    any(x in vl.lower() for x in ("image","upload","file","asset","blob"))):
                    if len(vl) < 3000:
                        out.append((kp, k, vl))
            else:
                out.extend(walk_refs(v,kp))
    elif isinstance(obj, list):
        for i,v in enumerate(obj):
            out.extend(walk_refs(v,f"{path}[{i}]"))
    return out

def main():
    ap=argparse.ArgumentParser(description="Extrai imagens binárias e inventaria referências de mídia da exportação ChatGPT.")
    ap.add_argument("export_zip", help="ZIP original da exportação do ChatGPT")
    ap.add_argument("-o","--output",default="AZIMUTH-IMAGENS-EXTRAIDAS",help="Pasta de saída")
    ap.add_argument("--conversation-id",action="append",default=[],help="Filtra referências JSON por ID de conversa; pode repetir. Arquivos binários continuam sendo varridos globalmente.")
    ap.add_argument("--list-only",action="store_true",help="Só inventaria, não grava binários")
    args=ap.parse_args()
    src=Path(args.export_zip).expanduser().resolve()
    out=Path(args.output).expanduser().resolve()
    if not src.is_file():
        ap.error(f"Arquivo não encontrado: {src}")
    if not zipfile.is_zipfile(src):
        ap.error("O ZIP não passou na validação. Use a exportação original completa, não um arquivo parcial/truncado.")
    out.mkdir(parents=True,exist_ok=True)
    media_dir=out/"IMAGENS-BINARIAS"
    refs_dir=out/"REFERENCIAS-DA-CONVERSA"
    media_dir.mkdir(exist_ok=True); refs_dir.mkdir(exist_ok=True)
    image_rows=[]; ref_rows=[]; errors=[]
    seen={}
    with zipfile.ZipFile(src) as z:
        infos=[i for i in z.infolist() if not i.is_dir()]
        for idx,info in enumerate(infos,1):
            name=info.filename
            # Parse conversation JSON for metadata references to image/file assets.
            if CONV_RE.search(name):
                try:
                    raw=json.loads(z.read(info))
                    conversations=raw if isinstance(raw,list) else list(raw.values()) if isinstance(raw,dict) and "mapping" not in raw else [raw]
                    for conv in conversations:
                        cid=str(conv.get("id") or conv.get("conversation_id") or "")
                        if args.conversation_id and cid not in args.conversation_id:
                            continue
                        for path,key,value in walk_refs(conv):
                            ref_rows.append([cid,name,path,key,value[:1500]])
                except Exception as e:
                    errors.append([name,"JSON",str(e)])
            # Scan all entries: extensions can be absent or misleading.
            try:
                with z.open(info) as f:
                    data=f.read()
                found=identify(data,name)
                if not found:
                    continue
                ext,label=found
                digest=sha(data)
                duplicate=digest in seen
                if not duplicate:
                    seen[digest]=name
                rel=safe_name(PurePosixPath(name).name)
                dest_name=f"{digest[:12]}__{Path(rel).stem}{ext}"
                dest=media_dir/dest_name
                if not args.list_only and not duplicate and not dest.exists():
                    dest.write_bytes(data)
                image_rows.append([name,label,ext,len(data),digest,seen[digest], "duplicada" if duplicate else "extraida",str(dest) if not args.list_only else ""])
            except Exception as e:
                errors.append([name,"BINARIO",str(e)])
    with open(out/"inventario-imagens.csv","w",newline="",encoding="utf-8-sig") as f:
        w=csv.writer(f,delimiter=";"); w.writerow(["caminho_no_zip","formato","extensao","bytes","sha256","primeira_ocorrencia","status","arquivo_extraido"]); w.writerows(image_rows)
    with open(out/"referencias-de-midia.csv","w",newline="",encoding="utf-8-sig") as f:
        w=csv.writer(f,delimiter=";"); w.writerow(["conversation_id","json_origem","caminho_json","campo","referencia"]); w.writerows(ref_rows)
    with open(out/"erros.csv","w",newline="",encoding="utf-8-sig") as f:
        w=csv.writer(f,delimiter=";"); w.writerow(["entrada","tipo","erro"]); w.writerows(errors)
    summary={
        "zip":str(src),"entradas_zip":len(infos),"imagens_detectadas":len(image_rows),
        "imagens_unicas":len(seen),"duplicatas":len(image_rows)-len(seen),
        "referencias_de_midia":len(ref_rows),"erros":len(errors),
        "conversation_filter":args.conversation_id,
        "nota":"Referências JSON não garantem que o binário correspondente esteja incluído no ZIP. Consultas DIL AsyncImage não são URLs nem arquivos binários."
    }
    (out/"RESUMO.json").write_text(json.dumps(summary,ensure_ascii=False,indent=2),encoding="utf-8")
    print(json.dumps(summary,ensure_ascii=False,indent=2))
    print(f"Resultado: {out}")
if __name__=="__main__":
    main()
