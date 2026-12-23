import { todas, pedidos, consultarCasa } from '../../servidor/catalogo.js';
import { indice } from '../../servidor/indice.js';
import { usuarioAtual, resposta, mesmaOrigem } from '../../servidor/sessao.js';
export async function onRequest({ env, request, waitUntil }) {
  const db = env.DB,
    p = new URL(request.url).searchParams;
  const slug = p.get('casa');
  if (request.method === 'GET' && !p.has('meus') && !slug)
    return resposta(todas(await indice(db, waitUntil)));
  const user = await usuarioAtual(request, db);
  if (request.method === 'GET') {
    if (p.has('meus')) {
      if (!user) return resposta({ erro: 'Entre na conta.' }, 401);
      return resposta((await db.prepare(pedidos).bind(user.id).all()).results);
    }
    const casa = await consultarCasa(db, slug, user);
    return casa ? resposta(casa) : resposta({ erro: 'Casa indisponível.' }, 404);
  }
  if (request.method !== 'POST' || !mesmaOrigem(request) || !user)
    return resposta({ erro: 'Entre na conta.' }, 403);
  const dados = await request.json().catch(() => null);
  const tel = String(dados?.telefone || '').replace(/\D/g, '');
  if (!slug || !/^\d{10,11}$/.test(tel)) return resposta({ erro: 'Informe o WhatsApp com DDD.' }, 400);
  const r = await db
    .prepare(
      "INSERT OR IGNORE INTO pedidos_guia(slug,usuario,contato) SELECT slug,?,? FROM guia WHERE slug=? AND dono IS NULL AND visivel=1 AND (SELECT COUNT(*) FROM pedidos_guia WHERE usuario=? AND criado>datetime('now','-1 day'))<5",
    )
    .bind(user.id, tel, slug, user.id)
    .run();
  return r.meta.changes
    ? resposta({ ok: true })
    : resposta({ erro: 'Pedido já enviado, casa indisponível ou limite diário atingido.' }, 409);
}
