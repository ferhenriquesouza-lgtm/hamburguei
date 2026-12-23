import { esquecerIndice } from './indice.js';
import { mesmaOrigem } from './sessao.js';

export async function revisar({ rota, metodo, request, env, json }) {
  if (rota === 'fichas' && metodo === 'GET') {
    return json(
      (
        await env.DB.prepare(
          "SELECT f.id,g.nome,g.cidade,f.dados,a.dados AS atual,u.email FROM fichas f JOIN guia g USING(slug) LEFT JOIN fichas a ON a.slug=f.slug AND a.estado='publicada' JOIN usuarios u ON u.id=f.autor WHERE f.estado='pendente' ORDER BY f.id LIMIT 4",
        ).all()
      ).results,
    );
  }
  if (rota === 'fichas' && metodo === 'POST') {
    if (!mesmaOrigem(request)) return json({ ok: false }, 403);
    const { id, estado } = await request.json();
    if (!Number.isSafeInteger(id) || !['publicada', 'recusada'].includes(estado))
      return json({ ok: false }, 400);
    const r = await env.DB.prepare(
      "UPDATE fichas SET dados=CASE WHEN ?='publicada' THEN json_patch(coalesce((SELECT a.dados FROM fichas a WHERE a.slug=fichas.slug AND a.estado='publicada'),'{}'),dados) ELSE dados END,estado=?,revisado=CURRENT_TIMESTAMP WHERE id=? AND estado='pendente'",
    )
      .bind(estado, estado, id)
      .run();
    if (estado === 'publicada') await esquecerIndice();
    return json({ ok: !!r.meta.changes });
  }
  if (rota === 'vinculos' && metodo === 'GET') {
    return json(
      (
        await env.DB.prepare(
          "SELECT p.id,g.nome,g.cidade,g.cnpj,u.email,u.nome AS pessoa,p.contato FROM pedidos_guia p JOIN guia g USING(slug) JOIN usuarios u ON u.id=p.usuario WHERE p.situacao='pendente' ORDER BY p.id",
        ).all()
      ).results,
    );
  }
  if (rota === 'vinculos' && metodo === 'POST') {
    if (!mesmaOrigem(request)) return json({ ok: false }, 403);
    const { id, situacao } = await request.json();
    if (!Number.isSafeInteger(id) || !['aprovado', 'recusado'].includes(situacao))
      return json({ ok: false }, 400);
    const r = await env.DB.prepare(
      "UPDATE pedidos_guia SET situacao=?,revisado=CURRENT_TIMESTAMP WHERE id=? AND situacao='pendente' AND slug IN (SELECT slug FROM guia WHERE dono IS NULL AND visivel=1)",
    )
      .bind(situacao, id)
      .run();
    return json({ ok: !!r.meta.changes });
  }
  if (rota === 'casas' && metodo === 'GET') {
    const pendentes = new URL(request.url).searchParams.has('pendentes');
    const filtro = pendentes ? "WHERE h.estado_cadastro='pendente'" : '';
    const { results } = await env.DB.prepare(
      `SELECT h.id,h.nome,h.cidade,h.estado,h.endereco,h.cnpj,h.whatsapp,h.estado_cadastro,h.criado_em,u.nome AS responsavel,u.email FROM hamburguerias h JOIN usuarios u ON u.id=h.responsavel_id ${filtro} ORDER BY CASE h.estado_cadastro WHEN 'pendente' THEN 0 ELSE 1 END,h.id DESC LIMIT 500`,
    ).all();
    return json({ ok: true, casas: results });
  }
  if (rota === 'casas/revisar' && metodo === 'POST') {
    if (!mesmaOrigem(request)) return json({ ok: false, erro: 'origem' }, 403);
    let dados;
    try {
      dados = await request.json();
    } catch {
      return json({ ok: false, erro: 'dados' }, 400);
    }
    const id = Number(dados.id);
    const estado = dados.estado;
    if (!Number.isSafeInteger(id) || id < 1 || !['aprovada', 'recusada'].includes(estado))
      return json({ ok: false, erro: 'dados' }, 400);
    const resultado = await env.DB.prepare(
      "UPDATE hamburguerias SET estado_cadastro=?,revisado_em=datetime('now') WHERE id=? AND estado_cadastro='pendente'",
    )
      .bind(estado, id)
      .run();
    if (!resultado.meta.changes) return json({ ok: false, erro: 'nao_pendente' }, 409);
    if (estado === 'aprovada') await esquecerIndice();
    return json({ ok: true });
  }
  return json({ ok: false, erro: 'rota' }, 404);
}
