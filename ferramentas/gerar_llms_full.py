"""Gera rumosadv-site/llms-full.txt e rumosadv-site/llms.txt a partir das páginas do site e do sitemap.xml,
para agentes de IA lerem o site inteiro ou o índice completo. Rodar após publicar páginas novas:
    python3 ferramentas/gerar_llms_full.py
"""
import re, html, os, json
from pathlib import Path
SITE = Path(__file__).resolve().parent.parent / 'rumosadv-site'
BASE = 'https://rumosadv.com.br/'
IGNORAR = {'artigos', 'areas', 'contato', 'politica-de-privacidade', 'assets', 'functions', 'migrations', 'tests', 'contas', 'en', 'es', 'it', 'fr'}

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
for d in sorted(p for p in (SITE / 'artigos').iterdir() if (p / 'index.html').exists()):
    partes.append(bloco(d / 'index.html', f'{BASE}artigos/{d.name}/') + '\n\n---\n')
partes.append('\n# Parte 3 — Páginas Internacionais (EN / ES / IT / FR)\n')
for lang in ('en', 'es', 'it', 'fr'):
    lang_dir = SITE / lang
    if lang_dir.is_dir():
        for d in sorted(p for p in lang_dir.iterdir() if p.is_dir() and (p / 'index.html').exists()):
            partes.append(bloco(d / 'index.html', f'{BASE}{lang}/{d.name}/') + '\n\n---\n')
(SITE / 'llms-full.txt').write_text('\n'.join(partes), encoding='utf-8')
print('llms-full.txt:', len('\n'.join(partes)) // 1000, 'mil caracteres')

# Gera llms.txt completo a partir do sitemap.xml para nunca faltar páginas
EXCLUIR_LLMS = {'https://rumosadv.com.br/politica-de-privacidade/', 'https://rumosadv.com.br/lgpd/'}

def resolve_html(url):
    rel = url.replace(BASE, '').strip('/')
    if not rel:
        return SITE / 'index.html'
    p1 = SITE / rel / 'index.html'
    if p1.exists():
        return p1
    p2 = SITE / f'{rel}.html'
    return p2 if p2.exists() else None

def extrair_meta(html_path):
    s = html_path.read_text(encoding='utf-8')
    t = re.search(r'<title>([\s\S]*?)</title>', s, re.I)
    d = re.search(r'<meta\s+name="description"\s+content="([^"]*)"', s, re.I)
    titulo = html.unescape(re.sub(r'\s+', ' ', t.group(1)).strip()) if t else html_path.parent.name
    titulo = re.split(r'\s*[|·]\s*Rumos\b', titulo)[0].strip()
    desc = html.unescape(d.group(1).strip()) if d else ''
    return titulo, desc

sitemap_urls = re.findall(r'<loc>(https://rumosadv\.com\.br/[^<]*)</loc>', (SITE / 'sitemap.xml').read_text(encoding='utf-8'))
grupos = {'servicos': [], 'artigos': [], 'internacional': [], 'institucional': []}
INST_URLS = {BASE, f'{BASE}areas/', f'{BASE}artigos/', f'{BASE}sobre/', f'{BASE}rodrigo-moura-silva/', f'{BASE}contato/'}

for u in sitemap_urls:
    if u in EXCLUIR_LLMS:
        continue
    hp = resolve_html(u)
    if not hp:
        continue
    titulo, desc = extrair_meta(hp)
    linha = f'- [{titulo}]({u})' + (f': {desc}' if desc else '')
    if '/artigos/' in u and u != f'{BASE}artigos/':
        grupos['artigos'].append(linha)
    elif any(f'/{l}/' in u for l in ('en', 'es', 'it', 'fr')):
        grupos['internacional'].append(linha)
    elif u in INST_URLS:
        grupos['institucional'].append(linha)
    else:
        grupos['servicos'].append(linha)

llms_linhas = [
    '# Rumos Advocacia',
    '',
    '> Escritório de advocacia em Campinas/SP, com atendimento online para todo o Brasil. Responsável: Dr. Rodrigo Moura Silva, OAB/SP 188.004. Contato: WhatsApp (19) 98911-9770 · rodrigo@rumosadv.com.br.',
    '',
    '> Texto integral de todas as páginas de serviço e artigos, em um só arquivo: https://rumosadv.com.br/llms-full.txt',
    '',
    '## Serviços e áreas de atuação',
    '',
    *grupos['servicos'],
    '',
    '## Páginas internacionais (EN / ES / IT / FR)',
    '',
    *grupos['internacional'],
    '',
    '## Artigos e guias jurídicos',
    '',
    *grupos['artigos'],
    '',
    '## Mais informações',
    '',
    *grupos['institucional'],
    '',
]
llms_texto = '\n'.join(llms_linhas)
esperado = [u for u in sitemap_urls if u not in EXCLUIR_LLMS and resolve_html(u)]
faltando = [u for u in esperado if f'({u})' not in llms_texto]
assert not faltando, f'URLs do sitemap faltando no llms.txt: {faltando}'
(SITE / 'llms.txt').write_text(llms_texto, encoding='utf-8')
print('llms.txt:', len(esperado), 'links gerados a partir do sitemap.xml')
