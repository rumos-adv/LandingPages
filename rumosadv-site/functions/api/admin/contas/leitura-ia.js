// Painel do advogado: leitura de publicação com a OpenAI, pedida pela Central (extensão) por meio da aba do painel.
import { isAdmin } from '../../../_lib/marcas-auth.js';
import { validar, lerPublicacao } from '../../../_lib/leitura-publicacao.js';
const json = (body, status = 200) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } });
export async function onRequestPost({ request, env }) {
  if (!env.ANALYSIS_ADMIN_TOKEN) return json({ error: 'Painel indisponível.' }, 503);
  if (!isAdmin(request, env.ANALYSIS_ADMIN_TOKEN)) return json({ error: 'Não autorizado.' }, 401);
  if (!env.OPENAI_API_KEY) return json({ error: 'A leitura com a OpenAI ainda não foi ligada: falta a chave no servidor.' }, 503);
  const cru = await request.text();
  if (cru.length > 250000) return json({ error: 'Publicação longa demais para a leitura.' }, 413);
  let corpo; try { corpo = JSON.parse(cru); } catch { return json({ error: 'Pedido inválido.' }, 400); }
  const { erro, valor } = validar(corpo);
  if (erro) return json({ error: erro }, 422);
  try { return json({ ok: true, ...await lerPublicacao(valor, env) }); }
  catch (e) { return json({ error: e.status ? e.message : 'Não foi possível ler agora.' }, e.status || 500); }
}
