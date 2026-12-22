import { usuarioAtual, resposta, mesmaOrigem } from '../../servidor/sessao.js';
export async function onRequest({ request, env }) {
  const db = env.DB;
  if (request.method !== 'POST' || !mesmaOrigem(request))
    return resposta({ erro: 'Pedido inválido.' }, 403);
  const user = await usuarioAtual(request, db);
  if (!user) return resposta({ erro: 'Entre na conta para contribuir.' }, 401);
  const fail = (erro) => resposta({ erro }, 400);
  if (Number(request.headers.get('content-length')) > 390000) return fail('Foto muito grande.');
  const d = await request.json().catch(() => null);
  if (!d?.slug || typeof d.slug !== 'string') return fail('Casa inválida.');
  const dados = {};
  for (const k of ['descricao', 'endereco', 'horario', 'telefone', 'menu', 'ifood', 'site', 'foto']) {
    const v = typeof d[k] === 'string' ? d[k].trim() : '';
    if (!v) continue;
    if (k === 'foto') {
      if (
        !d.direitos ||
        v.length > 360000 ||
        !/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+=*$/.test(v)
      )
        return fail('Confira a foto e a autorização.');
    } else if (v.length > 500) return fail('Use até 500 caracteres por campo.');
    if (['menu', 'ifood', 'site'].includes(k)) {
      let u;
      try {
        u = new URL(v);
      } catch {
        return fail('Confira os links.');
      }
      if (u.protocol !== 'https:' || u.username || u.password || !u.hostname.includes('.'))
        return fail('Use links HTTPS públicos.');
      if (
        k === 'ifood' &&
        (!['www.ifood.com.br', 'ifood.com.br'].includes(u.hostname) ||
          !u.pathname.startsWith('/delivery/'))
      )
        return fail('Cole o link da loja no iFood.');
    }
    if (k === 'telefone' && !/^\d{10,11}$/.test(v))
      return fail('Informe o WhatsApp comercial com DDD, só números.');
    dados[k] = v;
  }
  if (!Object.keys(dados).length) return fail('Preencha pelo menos um campo.');
  const r = await db
    .prepare(
      "INSERT INTO fichas(slug,autor,dados) SELECT slug,?,? FROM guia WHERE slug=? AND visivel=1 AND (SELECT count(*) FROM fichas WHERE autor=? AND criado>datetime('now','-1 day'))<10",
    )
    .bind(user.id, JSON.stringify(dados), d.slug, user.id)
    .run();
  return r.meta.changes ? resposta({ ok: true }) : fail('Limite diário ou casa indisponível.');
}
