// POST /api/contas/contato — formulário das páginas /whatsapp-banido/ e /whatsapp-business-banido/,
// para quem não consegue abrir o WhatsApp no próprio aparelho. Grava o pedido de retorno no D1;
// o advogado vê e responde pelo painel /contas/admin/.
const PAGES = new Set([
  'whatsapp-banido', 'whatsapp-business-banido', 'dinheiro-retido', 'divida-ativa',
  'execucao', 'bloqueio-judicial', 'bloqueio-conta-pessoal',
  'inventario', 'divorcio', 'alimentos', 'imoveis', 'due-diligence-imobiliaria',
  'compra-imovel-na-planta', 'distrato-de-imovel', 'leilao-de-imovel', 'leiloes',
  'assessoria-empresarial', 'societario', 'cobranca-empresarial', 'locacao-comercial',
  'planejamento-patrimonial', 'contratos-prestacao-servicos-empresas', 'marcas',
  'marketplace', 'instagram-suspenso', 'isencao-ir-doenca-grave',
  'en-real-estate', 'en-probate', 'es-real-estate', 'es-herencia'
]);
const PREFS = new Set(['ligacao', 'whatsapp_outro', 'email']);
const ORIGINS = new Set(['https://rumosadv.com.br', 'https://www.rumosadv.com.br']);
const LIMITE_HORA = 40; // teto global por hora, contra abuso do formulário

const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const txt = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '').replace(/[ \t]+/g, ' ').trim().slice(0, max);
const digits = (v) => String(v || '').replace(/\D/g, '');

export function parseContato(body) {
  if (!body || typeof body !== 'object') return { error: 'Dados inválidos.' };
  if (txt(body.site, 50)) return { spam: true }; // campo invisível: só robôs preenchem
  const page = PAGES.has(body.page) ? body.page : null;
  if (!page) return { error: 'Página inválida.' };
  const isIntl = page.startsWith('en-') || page.startsWith('es-');
  const nome = txt(body.nome, 120);
  if (nome.length < 2) return { error: isIntl ? 'Please enter your name.' : 'Informe seu nome.' };
  let tel = digits(body.telefone);
  if (!isIntl) {
    tel = tel.replace(/^55(?=\d{10,11}$)/, '');
    if (tel.length < 10 || tel.length > 11) return { error: 'Informe um telefone com DDD.' };
  } else {
    if (tel && (tel.length < 7 || tel.length > 15)) return { error: 'Please enter a valid phone/WhatsApp number.' };
  }
  const preferencia = PREFS.has(body.preferencia) ? body.preferencia : (isIntl ? 'email' : 'ligacao');
  const email = txt(body.email, 160).toLowerCase();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { error: isIntl ? 'Please check your email address.' : 'Confira o e-mail informado.' };
  if (preferencia === 'email' && !email) return { error: isIntl ? 'Please enter your email address.' : 'Informe o e-mail para o retorno.' };
  if (isIntl && !tel && !email) return { error: 'Please enter an email address or WhatsApp number.' };
  const ref = typeof body.lead_ref === 'string' && /^[CWBF][A-Z0-9]{3,9}$/.test(body.lead_ref.trim().toUpperCase()) ? body.lead_ref.trim().toUpperCase() : null;
  const nb = digits(body.numero_banido).replace(/^55(?=\d{10,11}$)/, '');
  return { contato: { page, ref, nome, telefone: tel || email, email: email || null, preferencia, numero_banido: nb.length >= 10 && nb.length <= 11 ? nb : null, relato: txt(body.relato, 800) || null } };
}

// Aviso ao Rod no WhatsApp a cada pedido novo, via Worker rumos-whatsapp-atendimento (rota interna protegida).
// Sem OWNER_ALERT_URL/OWNER_ALERT_TOKEN configurados, não faz nada. Nunca envia nome, telefone ou relato.
const PAGE_LABEL = {
  'whatsapp-banido': 'WhatsApp banido',
  'whatsapp-business-banido': 'WhatsApp Business banido',
  'dinheiro-retido': 'Dinheiro retido',
  'divida-ativa': 'Dívida ativa / execução fiscal',
  'execucao': 'Defesa em execução (empresas)',
  'bloqueio-judicial': 'Bloqueio judicial PJ',
  'bloqueio-conta-pessoal': 'Bloqueio de conta pessoal',
  'inventario': 'Inventário extrajudicial',
  'divorcio': 'Divórcio extrajudicial',
  'alimentos': 'Pensão alimentícia',
  'imoveis': 'Regularização de imóveis',
  'due-diligence-imobiliaria': 'Due diligence imobiliária',
  'compra-imovel-na-planta': 'Compra de imóvel na planta',
  'distrato-de-imovel': 'Distrato de imóvel',
  'leilao-de-imovel': 'Leilão de imóvel',
  'leiloes': 'Leilões de imóveis',
  'assessoria-empresarial': 'Assessoria empresarial',
  'societario': 'Direito societário',
  'cobranca-empresarial': 'Cobrança empresarial',
  'locacao-comercial': 'Locação comercial',
  'planejamento-patrimonial': 'Planejamento patrimonial',
  'contratos-prestacao-servicos-empresas': 'Contratos de prestação de serviços',
  'marcas': 'Registro e proteção de marcas',
  'marketplace': 'Conta em marketplace',
  'instagram-suspenso': 'Instagram suspenso',
  'isencao-ir-doenca-grave': 'Isenção de IR',
  'en-real-estate': 'Real Estate Brazil (EN)',
  'en-probate': 'Brazil Probate (EN)',
  'es-real-estate': 'Inmuebles Brasil (ES)',
  'es-herencia': 'Herencia Brasil (ES)'
};
const PREF_LABEL = { ligacao: 'ligação', whatsapp_outro: 'WhatsApp', email: 'e-mail' };
export function alertText(c) {
  return `Novo pedido de retorno pelo formulário: ${PAGE_LABEL[c.page] || c.page}, prefere ${PREF_LABEL[c.preferencia] || 'contato'}${c.ref ? ` (Ref. ${c.ref})` : ''}. Abra o painel: https://rumosadv.com.br/contas/admin/`;
}
async function avisarRod(env, c) {
  if (!env.OWNER_ALERT_URL || !env.OWNER_ALERT_TOKEN) return;
  try {
    const r = await fetch(env.OWNER_ALERT_URL, { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + env.OWNER_ALERT_TOKEN }, body: JSON.stringify({ kind: 'form_contact', text: alertText(c) }), signal: AbortSignal.timeout(8000) });
    if (!r.ok) console.error(JSON.stringify({ event: 'contato_alerta_falhou', status: r.status }));
  } catch { console.error(JSON.stringify({ event: 'contato_alerta_falhou', status: 0 })); }
}

export async function onRequestPost({ request, env, waitUntil }) {
  const origin = request.headers.get('origin');
  if (origin && !ORIGINS.has(origin) && origin !== env.LEAD_ORIGIN_DEV) return json({ error: 'Origem não permitida.' }, 403);
  if (!env.ACEITES_DB) return json({ error: 'Formulário indisponível no momento. Fale pelo WhatsApp (19) 98911-9770.' }, 503);
  let body; try { body = JSON.parse((await request.text()).slice(0, 6000)); } catch { return json({ error: 'Dados inválidos.' }, 400); }
  const out = parseContato(body);
  if (out.spam) return json({ ok: true }); // não revela o filtro
  if (out.error) return json({ error: out.error }, 400);
  const c = out.contato, now = new Date().toISOString();
  try {
    const recent = await env.ACEITES_DB.prepare(`SELECT COUNT(*) n FROM contas_contatos WHERE created_at > ?`).bind(new Date(Date.now() - 3600e3).toISOString()).first();
    if ((recent?.n || 0) >= LIMITE_HORA) return json({ error: 'Muitos envios neste momento. Tente de novo em alguns minutos ou fale pelo WhatsApp (19) 98911-9770.' }, 429);
    // Reenvio do mesmo telefone em 10 minutos atualiza o pedido em vez de duplicar.
    const dup = await env.ACEITES_DB.prepare(`SELECT id FROM contas_contatos WHERE telefone=? AND page=? AND status='novo' AND created_at > ? ORDER BY created_at DESC LIMIT 1`).bind(c.telefone, c.page, new Date(Date.now() - 600e3).toISOString()).first();
    if (dup) {
      await env.ACEITES_DB.prepare(`UPDATE contas_contatos SET nome=?, email=?, preferencia=?, numero_banido=?, relato=?, ref=COALESCE(ref, ?) WHERE id=?`).bind(c.nome, c.email, c.preferencia, c.numero_banido, c.relato, c.ref, dup.id).run();
    } else {
      await env.ACEITES_DB.prepare(`INSERT INTO contas_contatos (id, created_at, ref, page, nome, telefone, email, preferencia, numero_banido, relato) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
        .bind(crypto.randomUUID(), now, c.ref, c.page, c.nome, c.telefone, c.email, c.preferencia, c.numero_banido, c.relato).run();
      const aviso = avisarRod(env, c);
      if (typeof waitUntil === 'function') waitUntil(aviso); else await aviso;
    }
    return json({ ok: true, ref: c.ref }, 201);
  } catch (e) {
    console.error('contas_contato_error', e?.message);
    return json({ error: 'Não foi possível registrar agora. Tente de novo ou fale pelo WhatsApp (19) 98911-9770.' }, 500);
  }
}

