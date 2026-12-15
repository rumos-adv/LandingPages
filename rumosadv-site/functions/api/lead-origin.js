// POST /api/lead-origin — registra a origem do clique no WhatsApp.
// No Instagram a referência interna não vai para a conversa. Registra página, botão, datas
// e contador, sem telefone, texto da conversa, identificadores de publicidade ou campanha.
const PAGES = new Set(['whatsapp-banido', 'whatsapp-business-banido', 'dinheiro-retido', 'divida-ativa']);
const INSTAGRAM_SOURCES = new Set(['header', 'hero', 'caso-1', 'caso-2', 'caso-3', 'caso-4', 'caso-5', 'caso-6', 'faca-ja', 'quem-pf', 'quem-pj', 'cta-final', 'footer', 'sticky', 'float']);
const SOURCES = new Set(['form', 'copiar', 'hero', 'header', 'sticky', 'float', 'footer', 'cta-final', 'faca-ja', 'quem-pf', 'quem-pj', 'form-urgente', 'form-whatsapp', 'situacao-1', 'situacao-2', 'situacao-3', 'situacao-4', 'situacao-outra']);
const ORIGINS = new Set(['https://rumosadv.com.br', 'https://www.rumosadv.com.br']);
const ID = /^[A-Za-z0-9_\-.~]{10,200}$/;
const TEXT = /^[\p{L}\p{N} _\-.+{}]{1,120}$/u;

const reply = (status, body) => new Response(body ? JSON.stringify(body) : null, {
  status,
  headers: { 'cache-control': 'no-store', ...(body ? { 'content-type': 'application/json; charset=utf-8' } : {}) }
});
const clean = (value, re) => {
  const v = typeof value === 'string' ? value.trim() : '';
  return v && re.test(v) ? v : null;
};

export function parseLeadOrigin(raw) {
  let body;
  try { body = JSON.parse(String(raw).slice(0, 4000)); } catch { return null; }
  if (!body || typeof body !== 'object') return null;
  const ref = typeof body.lead_ref === 'string' ? body.lead_ref.trim().toUpperCase() : '';
  if (body.page === 'instagram-suspenso') {
    // O cliente confere a preferência de análise no clique. Versões antigas não enviam a marca.
    if (body.analytics !== true || body.event !== 'whatsapp_click' ||
        !/^I[A-Z0-9]{9}$/.test(ref) || !INSTAGRAM_SOURCES.has(body.source)) return null;
    return {
      ref, page: body.page, source: body.source,
      gclid: null, gbraid: null, wbraid: null, fbclid: null,
      utm_source: null, utm_campaign: null, utm_term: null
    };
  }
  if (!PAGES.has(body.page) || !/^[CWBF][A-Z0-9]{3,9}$/.test(ref)) return null;
  const source = typeof body.source === 'string' && SOURCES.has(body.source) ? body.source : null;
  return {
    ref, page: body.page, source,
    gclid: clean(body.gclid, ID), gbraid: clean(body.gbraid, ID), wbraid: clean(body.wbraid, ID), fbclid: clean(body.fbclid, ID),
    utm_source: clean(body.utm_source, TEXT), utm_campaign: clean(body.utm_campaign, TEXT), utm_term: clean(body.utm_term, TEXT)
  };
}

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('origin');
  // LEAD_ORIGIN_DEV só existe em teste local (wrangler pages dev); em produção fica vazio.
  if (origin && !ORIGINS.has(origin) && origin !== env.LEAD_ORIGIN_DEV) return reply(403, { error: 'origin' });
  if (!env.ACEITES_DB) return reply(503, { error: 'db' });
  const lead = parseLeadOrigin(await request.text());
  if (!lead) return reply(400, { error: 'invalid' });
  const now = new Date().toISOString();
  try {
    // Primeiro clique define a origem; cliques seguintes só completam o que faltava.
    await env.ACEITES_DB.prepare(`
      INSERT INTO lead_origins (ref, created_at, last_seen_at, page, source, gclid, gbraid, wbraid, fbclid, utm_source, utm_campaign, utm_term)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(ref) DO UPDATE SET
        last_seen_at = excluded.last_seen_at,
        clicks = lead_origins.clicks + 1,
        gclid = COALESCE(lead_origins.gclid, excluded.gclid),
        gbraid = COALESCE(lead_origins.gbraid, excluded.gbraid),
        wbraid = COALESCE(lead_origins.wbraid, excluded.wbraid),
        fbclid = COALESCE(lead_origins.fbclid, excluded.fbclid),
        utm_source = COALESCE(lead_origins.utm_source, excluded.utm_source),
        utm_campaign = COALESCE(lead_origins.utm_campaign, excluded.utm_campaign),
        utm_term = COALESCE(lead_origins.utm_term, excluded.utm_term)
    `).bind(lead.ref, now, now, lead.page, lead.source, lead.gclid, lead.gbraid, lead.wbraid, lead.fbclid,
      lead.utm_source, lead.utm_campaign, lead.utm_term).run();
    return reply(204);
  } catch (error) {
    console.error('lead_origin_error', error && error.message);
    return reply(500, { error: 'store' });
  }
}

export function onRequestGet() { return reply(405, { error: 'method' }); }

