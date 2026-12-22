// Só campos públicos. A busca normalizada permanece no banco.
const menu = "json_type(f.dados,'$.menu') IS NOT NULL";
const ifood = "json_type(f.dados,'$.ifood') IS NOT NULL";
const publicadas = "FROM guia g LEFT JOIN fichas f ON f.slug=g.slug AND f.estado='publicada'";
const colunas = `g.nome,g.cidade,g.uf,g.slug,(${menu}) AS menu,(${ifood}) AS ifood`;
const ordem = 'ORDER BY (menu OR ifood) DESC,g.cidade,g.nome,g.rowid';

export const todas = `SELECT ${colunas},g.busca ${publicadas} WHERE g.visivel=1 ORDER BY g.cidade,g.nome`;
export const manuais = `SELECT id,nome,cidade,estado,endereco FROM hamburguerias
  WHERE estado_cadastro='aprovada' ORDER BY nome LIMIT 200`;
export const minhas =
  'SELECT id,nome,cidade,estado,endereco,estado_cadastro,criado_em FROM hamburguerias WHERE responsavel_id=? ORDER BY id DESC';
export const pedidos =
  'SELECT g.nome,g.slug,p.situacao FROM pedidos_guia p JOIN guia g USING(slug) WHERE p.usuario=? ORDER BY p.id DESC';
const normal = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

export async function explorar(db, { busca, inicio, pedir, rota }) {
  const termos = normal(busca).split(' ').filter(Boolean);
  const filtros = ['g.visivel=1'];
  const valores = [];
  if (termos.length) {
    filtros.push('NOT EXISTS (SELECT 1 FROM json_each(?) t WHERE instr(g.busca,t.value)=0)');
    valores.push(JSON.stringify(termos));
  }
  if (rota) {
    filtros.push('g.slug IN (SELECT value FROM json_each(?))');
    valores.push(JSON.stringify(rota));
  }
  if (pedir) filtros.push(`(${menu} OR ${ifood})`);
  const onde = filtros.join(' AND ');
  const pagina = inicio ? 9 : 6;
  const consultas = [
    db
      .prepare(`SELECT ${colunas} ${publicadas} WHERE ${onde} ${ordem} LIMIT ? OFFSET ?`)
      .bind(...valores, pagina, inicio),
  ];
  // A contagem e os cadastros manuais só são necessários na primeira página.
  if (!inicio) {
    const origem = pedir ? publicadas : 'FROM guia g';
    const total = db.prepare(`SELECT count(*) AS n ${origem} WHERE ${onde}`);
    consultas.push(valores.length ? total.bind(...valores) : total);
    if (!rota && !pedir) consultas.push(db.prepare(manuais));
  }
  const [itens, total, outras] = await db.batch(consultas);
  if (inicio) return { casas: itens.results };
  const aprovadas = (outras?.results || []).filter((c) => {
    const texto = normal([c.nome, c.cidade, c.estado].join(' '));
    return termos.every((t) => texto.includes(t));
  });
  return { casas: itens.results, total: total.results[0].n, aprovadas };
}

export async function consultarCasa(db, slug, usuario) {
  const registro = await db
    .prepare(
      `
    SELECT g.nome,g.cidade,g.uf,g.dono IS NOT NULL AS vinculada,g.dono=? AS minha,
      f.dados,f.revisado,
      (SELECT situacao FROM pedidos_guia WHERE usuario=? AND slug=g.slug ORDER BY id DESC LIMIT 1) AS pedido
    ${publicadas} WHERE g.slug=? AND g.visivel=1
  `,
    )
    .bind(usuario?.id || 0, usuario?.id || null, slug)
    .first();
  if (!registro) return null;
  const { dados, revisado, ...casa } = registro;
  return {
    ...casa,
    ficha: JSON.parse(dados || '{}'),
    atualizada: revisado ?? undefined,
    logado: !!usuario,
  };
}
