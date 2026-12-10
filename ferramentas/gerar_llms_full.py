"""Gera rumosadv-site/llms-full.txt: texto integral (Markdown simples) das páginas de serviço e artigos,
para agentes de IA lerem o site inteiro numa só requisição. Rodar após publicar páginas novas:
    python3 ferramentas/gerar_llms_full.py
"""
import re, html, os, json
from pathlib import Path
SITE = Path(__file__).resolve().parent.parent / 'rumosadv-site'
BASE = 'https://rumosadv.com.br/'
IGNORAR = {'artigos', 'areas', 'contato', 'politica-de-privacidade', 'assets', 'functions', 'migrations', 'tests', 'contas'}

def md(fragment):
    f = re.sub(r'<(script|style|svg|nav|form|noscript)\b[\s\S]*?</\1>', '', fragment)
    f = re.sub(r'<sup>.*?</sup>', '', f, flags=re.S)
    f = re.sub(r'<h1[^>]*>(.*?)</h1>', r'\n# \1\n', f, flags=re.S)
    f = re.sub(r'<h2[^>]*>(.*?)</h2>', r'\n## \1\n', f, flags=re.S)
    f = re.sub(r'<h3[^>]*>(.*?)</h3>', r'\n### \1\n', f, flags=re.S)
    f = re.sub(r'<summary[^>]*>(.*?)</summary>', r'\n**\1**\n', f, flags=re.S)
    f = re.sub(r'<li[^>]*>', '\n- ', f)
    f = re.sub(r'<a [^>]*href="https://wa\.me/[^"]*"[^>]*>.*?</a>', '', f, flags=re.S)
    f = re.sub(r'<a [^>]*href="(https?://[^"]+|/[^"]*)"[^>]*>(.*?)</a>',
               lambda m: f"{m.group(2)} ({m.group(1) if m.group(1).startswith('http') else BASE.rstrip('/') + m.group(1)})", f, flags=re.S)
    f = re.sub(r'</(p|div|section|ol|ul|details|header|aside|table|tr)>', '\n', f)
    f = re.sub(r'<br\s*/?>', '\n', f)
    f = html.unescape(re.sub(r'<[^>]+>', '', f))
    linhas = [re.sub(r'[ \t]+', ' ', l).strip() for l in f.split('\n')]
    out, vazio = [], False
    for l in linhas:
        if not l:
            if not vazio: out.append('')
            vazio = True
        else:
            out.append(l); vazio = False
    return '\n'.join(out).strip()

def bloco(path, url):
    s = path.read_text(encoding='utf-8')
    desc = re.search(r'<meta name="description" content="([^"]*)"', s)
    m = re.search(r'<main[\s\S]*?</main>', s)
    corpo = md(m.group(0) if m else s)
    corpo = re.sub(r'\n(Falar no WhatsApp|Chamar no WhatsApp|Esse é o meu caso →|Falar com o advogado|Mandar por escrito)[^\n]*', '', corpo)
    corpo = re.sub(r'\n{3,}', '\n\n', corpo)
    data = re.search(r'"dateModified":\s*"([^"]+)"', s)
    cab = f"URL: {url}\n" + (f"Atualizado em: {data.group(1)}\n" if data else '') + (f"Resumo: {html.unescape(desc.group(1))}\n" if desc else '')
    return cab + '\n' + corpo

partes = [
 '# Rumos Advocacia — conteúdo integral para agentes de IA',
 '',
 '> Escritório do Dr. Rodrigo Moura Silva (OAB/SP 188.004), Campinas/SP, atendimento online em todo o Brasil. '
 'Contato: WhatsApp +55 19 98911-9770, https://rumosadv.com.br/contato/. Conteúdo informativo; a solução de cada caso depende dos documentos. '
 'Índice resumido em https://rumosadv.com.br/llms.txt.',
 '']
partes.append('\n---\n\n# Parte 1 — Serviços\n')
for d in sorted(p for p in SITE.iterdir() if p.is_dir() and p.name not in IGNORAR and (p / 'index.html').exists()):
    partes.append(bloco(d / 'index.html', f'{BASE}{d.name}/') + '\n\n---\n')
partes.append('\n# Parte 2 — Artigos\n')
arts = sorted((SITE / 'artigos').iterdir(), key=lambda p: (p / 'index.html').read_text(encoding='utf-8') if (p / 'index.html').exists() else '', reverse=False)
for d in sorted(p for p in (SITE / 'artigos').iterdir() if (p / 'index.html').exists()):
    partes.append(bloco(d / 'index.html', f'{BASE}artigos/{d.name}/') + '\n\n---\n')
partes.append('\n# Parte 3 — Páginas Internacionais (EN / ES)\n')
for lang in ('en', 'es'):
    lang_dir = SITE / lang
    if lang_dir.is_dir():
        for d in sorted(p for p in lang_dir.iterdir() if p.is_dir() and (p / 'index.html').exists()):
            partes.append(bloco(d / 'index.html', f'{BASE}{lang}/{d.name}/') + '\n\n---\n')
(SITE / 'llms-full.txt').write_text('\n'.join(partes), encoding='utf-8')
print('llms-full.txt:', len('\n'.join(partes)) // 1000, 'mil caracteres')
