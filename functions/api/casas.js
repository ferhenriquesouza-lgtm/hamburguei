import { minhas, manuais } from '../../servidor/catalogo.js';
import { usuarioAtual, resposta, mesmaOrigem } from '../../servidor/sessao.js';

const texto = (valor, limite) =>
  String(valor || '')
    .trim()
    .slice(0, limite);
function cnpjValido(cnpj) {
  if (!cnpj || /^(\d)\1{13}$/.test(cnpj)) return false;
  const digito = (base, pesos) => {
    const soma = [...base].reduce((total, d, i) => total + Number(d) * pesos[i], 0);
    const resto = soma % 11;
    return resto < 2 ? 0 : 11 - resto;
  };
  return (
    digito(cnpj.slice(0, 12), [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]) === Number(cnpj[12]) &&
    digito(cnpj.slice(0, 13), [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]) === Number(cnpj[13])
  );
}
export async function onRequest({ request, env }) {
  const db = env.DB;
  if (!db) return resposta({ ok: false, erro: 'indisponivel' }, 503);
  try {
    if (request.method === 'GET') {
      if (new URL(request.url).searchParams.get('minhas') === '1') {
        const usuario = await usuarioAtual(request, db);
        if (!usuario) return resposta({ ok: false, erro: 'entrar' }, 401);
        const { results } = await db.prepare(minhas).bind(usuario.id).all();
        return resposta({ ok: true, casas: results });
      }
      const { results } = await db.prepare(manuais).all();
      return resposta({ ok: true, casas: results });
    }
    if (request.method !== 'POST') return resposta({ ok: false, erro: 'metodo' }, 405);
    if (!mesmaOrigem(request)) return resposta({ ok: false, erro: 'origem' }, 403);
    const usuario = await usuarioAtual(request, db);
    if (!usuario) return resposta({ ok: false, erro: 'entrar' }, 401);
    let dados;
    try {
      dados = await request.json();
    } catch {
      return resposta({ ok: false, erro: 'dados' }, 400);
    }
    if (dados.site) return resposta({ ok: true });
    const nome = texto(dados.nome, 100),
      cidade = texto(dados.cidade, 80),
      estado = texto(dados.estado, 2).toUpperCase();
    const endereco = texto(dados.endereco, 180),
      whatsapp = String(dados.whatsapp || '').replace(/\D/g, '');
    const cnpj = String(dados.cnpj || '').replace(/\D/g, '') || null;
    if (
      nome.length < 2 ||
      cidade.length < 2 ||
      !/^[A-Z]{2}$/.test(estado) ||
      endereco.length < 5 ||
      whatsapp.length < 10 ||
      whatsapp.length > 13 ||
      (cnpj && !cnpjValido(cnpj))
    )
      return resposta({ ok: false, erro: 'dados' }, 400);
    const envios = await db
      .prepare(
        "SELECT COUNT(*) AS n FROM hamburguerias WHERE responsavel_id=? AND criado_em>datetime('now','-1 day')",
      )
      .bind(usuario.id)
      .first('n');
    if (envios >= 5) return resposta({ ok: false, erro: 'muitas' }, 429);
    const duplicata = await db
      .prepare(
        "SELECT id FROM hamburguerias WHERE lower(nome)=lower(?) AND lower(cidade)=lower(?) AND estado=? AND estado_cadastro<>'recusada'",
      )
      .bind(nome, cidade, estado)
      .first();
    if (duplicata) return resposta({ ok: false, erro: 'duplicata' }, 409);
    const resultado = await db
      .prepare(
        'INSERT INTO hamburguerias(nome,cidade,estado,endereco,cnpj,whatsapp,responsavel_id) VALUES(?,?,?,?,?,?,?)',
      )
      .bind(nome, cidade, estado, endereco, cnpj, whatsapp, usuario.id)
      .run();
    return resposta({ ok: true, id: resultado.meta.last_row_id, estado: 'pendente' }, 201);
  } catch (erro) {
    if (String(erro).includes('UNIQUE constraint')) return resposta({ ok: false, erro: 'duplicata' }, 409);
    return resposta({ ok: false, erro: 'servidor' }, 500);
  }
}
