#!/usr/bin/env python3
"""Confere se HTML novo ou alterado segue o padrão visual da Rumos (D-003).

Uso:  python3 ferramentas/checar_visual.py [arquivo.html ...]
Sem argumentos, confere os HTML alterados no último commit (git diff HEAD~1).
Por padrão só AVISA (saída 0). Com STRICT=1 reprova (saída 1) em problema novo.
"""
import os, re, subprocess, sys

SITE = "rumosadv-site"
# Tokens de referência = /marcas/ (fonte: skill rumos-design-padrao)
REF = {"--bg": "#fbfaf9", "--fg": "#223a23", "--primary": "#3d6420", "--secondary": "#3f2b56"}
FONTES_OK = {"cormorant garamond", "eb garamond", "archivo", "plus jakarta sans", "garamond", "georgia",
             "times new roman", "serif", "sans-serif", "system-ui", "-apple-system", "blinkmacsystemfont",
             "segoe ui", "roboto", "helvetica", "arial", "inherit", "monospace", "ui-monospace", "var"}
CSS_OK = {"/assets/rumos-base.css"}          # CSS compartilhado do padrão (a criar na unificação)
CSS_LEGADO = {"/ferramentas/rumos.css", "/artigos/artigos.css"}  # existentes; a migrar
FAMILIAS_GF_OK = {"cormorant garamond", "eb garamond", "archivo", "plus jakarta sans"}

def alterados():
    try:
        out = subprocess.run(["git", "diff", "--name-only", "--diff-filter=AM", "HEAD~1", "HEAD", "--", SITE],
                             capture_output=True, text=True, check=True).stdout.split()
    except Exception:
        out = []
    return [f for f in out if f.endswith(".html")]

def checar(path):
    s = open(path, encoding="utf-8", errors="ignore").read()
    probs = []
    css = "".join(re.findall(r"<style[^>]*>(.*?)</style>", s, re.S))
    for href in re.findall(r'<link[^>]+rel=["\']stylesheet["\'][^>]*href=["\']([^"\']+)', s) + \
                re.findall(r'<link[^>]+href=["\']([^"\']+\.css[^"\']*)', s):
        if href.startswith("/") and href not in CSS_OK:
            h = href.split("?")[0]
            if h in CSS_LEGADO:
                probs.append(("legado", f"usa folha de estilo legada {h}; migrar para o CSS do padrão"))
            elif not h.startswith("/assets/"):
                probs.append(("novo", f"folha de estilo não aprovada: {h}"))
        if "fonts.googleapis.com" in href:
            fams = {f.replace("+", " ").lower() for f in re.findall(r"family=([^:&]+)", href)}
            for f in fams - FAMILIAS_GF_OK:
                probs.append(("novo", f"fonte fora do padrão no Google Fonts: {f}"))
    for fam in re.findall(r"font-family\s*:\s*([^;}]+)", css):
        for nome in [x.strip().strip("'\"").lower() for x in fam.split(",")]:
            nome = re.sub(r"\(.*", "", nome)
            if nome and nome not in FONTES_OK:
                probs.append(("novo", f"font-family fora do padrão: {nome}")); break
    m = re.search(r":root\s*\{(.*?)\}", css, re.S)
    if m:
        d = dict(re.findall(r"(--[\w-]+)\s*:\s*([^;]+);", m.group(1)))
        for k, v in REF.items():
            if k in d and d[k].strip().lower() != v:
                probs.append(("novo", f":root redefine {k}={d[k].strip()} (padrão {v})"))
    return probs

def main():
    arqs = sys.argv[1:] or alterados()
    novos = 0
    for a in arqs:
        for nivel, msg in dict.fromkeys(checar(a)):
            print(f"::warning file={a}::[{nivel}] {msg}")
            novos += nivel == "novo"
    print(f"{len(arqs)} arquivo(s) conferido(s); {novos} problema(s) novo(s).")
    if novos and os.environ.get("STRICT") == "1":
        sys.exit(1)

if __name__ == "__main__":
    main()
