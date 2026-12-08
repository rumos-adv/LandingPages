// Cloudflare Pages Middleware — Agent Readiness (Markdown Negotiation + RFC 8288 Link Headers)
// Ativa negociação de conteúdo (Accept: text/markdown) e cabeçalhos Link sem exigir plano Pro.

const SITE_ORIGIN = 'https://rumosadv.com.br';
const LINK_HEADER_VALUE =
  '</llms.txt>; rel="describedby"; type="text/markdown", ' +
  '</llms-full.txt>; rel="alternate"; type="text/markdown", ' +
  '</sitemap.xml>; rel="sitemap"; type="application/xml"';
const CONTENT_SIGNAL_VALUE = 'search=yes, ai-input=yes, ai-train=yes';

const BYPASS_PREFIXES = [
  '/api/',
  '/assets/',
  '/marcas/aceite',
  '/marcas/admin',
  '/contas/',
  '/migrations/',
  '/tests/',
];

const STATIC_EXT_RE = /\.(?:css|js|mjs|json|xml|txt|png|jpe?g|webp|gif|svg|ico|mp4|mp3|pdf|woff2?|ttf|eot|map)$/i;

export function shouldBypassPath(pathname) {
  if (!pathname) return true;
  for (const prefix of BYPASS_PREFIXES) {
    if (pathname.startsWith(prefix)) return true;
  }
  return STATIC_EXT_RE.test(pathname);
}

export function wantsMarkdown(acceptHeader) {
  if (!acceptHeader || typeof acceptHeader !== 'string') return false;
  const parts = acceptHeader
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  let mdQ = -1;
  let htmlQ = -1;

  for (const part of parts) {
    const [rawType, ...params] = part.split(';').map((s) => s.trim().toLowerCase());
    let q = 1;
    for (const p of params) {
      if (p.startsWith('q=')) {
        const parsed = Number.parseFloat(p.slice(2));
        if (!Number.isNaN(parsed)) q = parsed;
      }
    }
    if (rawType === 'text/markdown' || rawType === 'text/x-markdown') {
      mdQ = Math.max(mdQ, q);
    } else if (rawType === 'text/html' || rawType === 'application/xhtml+xml') {
      htmlQ = Math.max(htmlQ, q);
    }
  }

  return mdQ > 0 && mdQ >= htmlQ;
}

function decodeEntities(text) {
  if (!text) return '';
  return text
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&mdash;/gi, '—')
    .replace(/&ndash;/gi, '–')
    .replace(/&middot;/gi, '·')
    .replace(/&rarr;/gi, '→')
    .replace(/&#(\d+);/g, (_, n) => {
      const code = Number.parseInt(n, 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    })
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      const code = Number.parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    });
}

function stripTags(s) {
  return decodeEntities(s.replace(/<[^>]+>/g, '')).replace(/[ \t]+/g, ' ').trim();
}

function resolveUrl(href) {
  if (!href) return '';
  if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:')) {
    return href;
  }
  if (href.startsWith('/')) return `${SITE_ORIGIN}${href}`;
  return href;
}

function convertTables(html) {
  return html.replace(/<table\b[\s\S]*?<\/table>/gi, (tableHtml) => {
    const rows = [...tableHtml.matchAll(/<tr\b[\s\S]*?<\/tr>/gi)].map((m) =>
      [...m[0].matchAll(/<t[hd]\b[\s\S]*?<\/t[hd]>/gi)].map((cell) =>
        stripTags(cell[0]).replace(/\|/g, '\\|')
      )
    ).filter((r) => r.length > 0);

    if (rows.length === 0) return '';
    const colCount = Math.max(...rows.map((r) => r.length));
    const norm = rows.map((r) => {
      const padded = r.slice();
      while (padded.length < colCount) padded.push('');
      return padded;
    });

    const header = `| ${norm[0].join(' | ')} |`;
    const sep = `| ${norm[0].map(() => '---').join(' | ')} |`;
    const body = norm.slice(1).map((r) => `| ${r.join(' | ')} |`);
    return `\n\n${[header, sep, ...body].join('\n')}\n\n`;
  });
}

export function htmlToMarkdown(html, requestUrl = `${SITE_ORIGIN}/`) {
  if (!html || typeof html !== 'string') return '';

  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i)
    || html.match(/<meta\s+content=["']([^"']*)["']\s+name=["']description["']/i);
  const canonicalMatch = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']*)["']/i)
    || html.match(/<link\s+href=["']([^"']*)["']\s+rel=["']canonical["']/i);

  const title = titleMatch ? stripTags(titleMatch[1]) : 'Rumos Advocacia';
  const description = descMatch ? decodeEntities(descMatch[1]).trim() : '';
  const canonical = canonicalMatch ? canonicalMatch[1].trim() : requestUrl;

  const mainMatch = html.match(/<main\b[\s\S]*?<\/main>/i);
  let body = mainMatch ? mainMatch[0] : html;

  body = body
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|svg|noscript|iframe|form)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/<nav\b[^>]*aria-label=["']Caminho de navegação["'][\s\S]*?<\/nav>/gi, '');

  body = convertTables(body);

  body = body
    .replace(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, (_, href, inner) => {
      const label = stripTags(inner);
      if (!label) return '';
      if (href.startsWith('#')) return label;
      const full = resolveUrl(href);
      return `[${label}](${full})`;
    })
    .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, (_, t) => `\n\n# ${stripTags(t)}\n\n`)
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, (_, t) => `\n\n## ${stripTags(t)}\n\n`)
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, (_, t) => `\n\n### ${stripTags(t)}\n\n`)
    .replace(/<h4[^>]*>([\s\S]*?)<\/h4>/gi, (_, t) => `\n\n#### ${stripTags(t)}\n\n`)
    .replace(/<summary[^>]*>([\s\S]*?)<\/summary>/gi, (_, t) => `\n\n### ${stripTags(t)}\n\n`)
    .replace(/<strong[^>]*>([\s\S]*?)<\/strong>/gi, (_, t) => `**${stripTags(t)}**`)
    .replace(/<b[^>]*>([\s\S]*?)<\/b>/gi, (_, t) => `**${stripTags(t)}**`)
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, t) => `\n- ${stripTags(t)}`)
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|section|article|aside|details|header|ul|ol|blockquote)>/gi, '\n\n')
    .replace(/<[^>]+>/g, '');

  body = decodeEntities(body)
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  const frontmatter = [
    '---',
    `title: "${title.replace(/"/g, '\\"')}"`,
    `url: ${canonical}`,
    description ? `description: "${description.replace(/"/g, '\\"')}"` : null,
    'publisher: Rumos Advocacia — Dr. Rodrigo Moura Silva (OAB/SP 188.004) · Campinas/SP',
    'contact: https://rumosadv.com.br/contato/ | WhatsApp +55 19 98911-9770',
    '---',
    '',
  ].filter((line) => line !== null).join('\n');

  return `${frontmatter}\n${body}\n`;
}

function appendVary(headers, token) {
  const current = headers.get('Vary');
  if (!current) {
    headers.set('Vary', token);
    return;
  }
  const tokens = current.split(',').map((t) => t.trim().toLowerCase());
  if (!tokens.includes(token.toLowerCase())) {
    headers.set('Vary', `${current}, ${token}`);
  }
}

export async function onRequest(context) {
  const { request } = context;
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return context.next();
  }

  const url = new URL(request.url);
  if (shouldBypassPath(url.pathname)) {
    return context.next();
  }

  const response = await context.next();
  const contentType = (response.headers.get('content-type') || '').toLowerCase();
  if (response.status !== 200 || !contentType.includes('text/html')) {
    return response;
  }

  const accept = request.headers.get('accept') || '';

  if (wantsMarkdown(accept)) {
    try {
      const html = await response.text();
      const markdown = htmlToMarkdown(html, url.toString());
      const tokens = Math.max(1, Math.ceil(markdown.length / 4));
      const mdHeaders = new Headers();
      mdHeaders.set('Content-Type', 'text/markdown; charset=utf-8');
      mdHeaders.set('Cache-Control', 'public, max-age=300, must-revalidate');
      mdHeaders.set('Vary', 'Accept');
      mdHeaders.set('Link', LINK_HEADER_VALUE);
      mdHeaders.set('Content-Signal', CONTENT_SIGNAL_VALUE);
      mdHeaders.set('X-Markdown-Tokens', String(tokens));
      mdHeaders.set('X-Content-Type-Options', 'nosniff');
      return new Response(request.method === 'HEAD' ? null : markdown, {
        status: 200,
        headers: mdHeaders,
      });
    } catch {
      return response;
    }
  }

  const headers = new Headers(response.headers);
  appendVary(headers, 'Accept');
  if (!headers.has('Link')) {
    headers.set('Link', LINK_HEADER_VALUE);
  }
  if (!headers.has('Content-Signal')) {
    headers.set('Content-Signal', CONTENT_SIGNAL_VALUE);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
