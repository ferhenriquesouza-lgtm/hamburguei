// Só campos públicos. A busca normalizada permanece no banco.
const menu = "json_type(f.dados,'$.menu') IS NOT NULL";
const ifood = "json_type(f.dados,'$.ifood') IS NOT NULL";
const publicadas = "FROM guia g LEFT JOIN fichas f ON f.slug=g.slug AND f.estado='publicada'";
const colunas = `g.nome,g.cidade,g.uf,g.slug,(${menu}) AS menu,(${ifood}) AS ifood`;
const ordem = 'ORDER BY (menu OR ifood) DESC,g.cidade,g.nome,g.rowid';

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

export async function lerIndice(db) {
  const [casas, aprovadas] = await db.batch([
    db.prepare(`SELECT ${colunas},g.busca ${publicadas} WHERE g.visivel=1 ${ordem}`),
    db.prepare(manuais),
  ]);
  return { casas: casas.results, aprovadas: aprovadas.results };
}

const publica = ({ busca, ...casa }) => casa;

export function explorar(indice, { busca, inicio, pedir, rota }) {
  const termos = normal(busca).split(' ').filter(Boolean);
  const naRota = rota && new Set(rota);
  const achadas = indice.casas.filter(
    (c) =>
      termos.every((t) => c.busca.includes(t)) &&
      (!naRota || naRota.has(c.slug)) &&
      (!pedir || c.menu || c.ifood),
  );
  const casas = achadas.slice(inicio, inicio + (inicio ? 9 : 6)).map(publica);
  if (inicio) return { casas };
  const aprovadas =
    rota || pedir
      ? []
      : indice.aprovadas.filter((c) => {
          const texto = normal([c.nome, c.cidade, c.estado].join(' '));
          return termos.every((t) => texto.includes(t));
        });
  return { casas, total: achadas.length, aprovadas };
}

const comparar = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
export const todas = (indice) =>
  [...indice.casas].sort((a, b) => comparar(a.cidade, b.cidade) || comparar(a.nome, b.nome));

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
