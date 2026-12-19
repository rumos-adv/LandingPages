"""Gera o sitemap incremental a partir da lista editorial do XML versionado.

Após incorporar um lote, rode python3 ferramentas/gerar_sitemap.py antes de
gerar os índices de texto. Use --check para conferir sem gravar.
Preserva a ordem e os metadados das entradas e não inclui HTMLs por descoberta.
"""
import argparse
from pathlib import Path
from urllib.parse import urlsplit
import xml.etree.ElementTree as ET

MAPA = Path(__file__).resolve().parents[1] / "rumosadv-site" / "sitemap.xml"
NS = "http://www.sitemaps.org/schemas/sitemap/0.9"
ORIGEM = "https://rumosadv.com.br"
NOINDEX = {"/lgpd", "/politica-de-privacidade"}


def gerar(xml):
    raiz = ET.fromstring(xml)
    if raiz.tag != f"{{{NS}}}urlset":
        raise ValueError("Esperado um urlset do protocolo de sitemaps")

    total = len(raiz)
    mantidas = set()
    for item in list(raiz):
        loc = item.findtext(f"{{{NS}}}loc", "").strip()
        if item.tag != f"{{{NS}}}url" or not loc.startswith(ORIGEM + "/"):
            raise ValueError(f"Entrada inválida no sitemap: {loc!r}")
        rota = urlsplit(loc).path.removesuffix("/index.html").rstrip("/")
        if rota in NOINDEX:
            raiz.remove(item)
            continue
        if loc in mantidas:
            raise ValueError(f"URL duplicada no sitemap: {loc}")
        mantidas.add(loc)

    if ORIGEM + "/lgpd-empresas/" not in mantidas:
        raise ValueError("A rota comercial /lgpd-empresas/ precisa constar do sitemap")

    if len(raiz) == total:
        return xml

    ET.register_namespace("", NS)
    return (b'<?xml version="1.0" encoding="UTF-8"?>\n'
            + ET.tostring(raiz, encoding="utf-8") + b"\n")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="verifica sem gravar")
    args = parser.parse_args()
    original = MAPA.read_bytes()
    novo = gerar(original)
    if novo != original:
        if args.check:
            raise SystemExit("Sitemap desatualizado. Rode python3 ferramentas/gerar_sitemap.py")
        MAPA.write_bytes(novo)
    print(f"Sitemap conferido com {novo.count(b'<loc>')} URLs.")


if __name__ == "__main__":
    main()
