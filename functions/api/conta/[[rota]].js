import {
  resposta,
  mesmaOrigem,
  usuarioAtual,
  criarSessao,
  cookie,
  hash,
  senhaHash,
  aleatorio,
} from '../../../servidor/sessao.js';
import {
  aparelhoConhecido,
  cookieDoAparelho,
  endereco,
  limparTentativas,
  reservarTentativa,
} from '../../../servidor/freio.js';
import { minhas, pedidos } from '../../../servidor/catalogo.js';

const APARELHO = 'hb_aparelho';
const ERRADAS_POR_CONTA = 10; // em 15 minutos, somando os endereços desconhecidos
export async function onRequest({ request, env, params }) {
  const rota = [].concat(params.rota || []).join('/');
  const metodo = request.method;
  if (!env.DB || !env.SAL) return resposta({ ok: false, erro: 'indisponivel' }, 503);
  if (metodo !== 'GET' && !mesmaOrigem(request)) return resposta({ ok: false, erro: 'origem' }, 403);
  const db = env.DB;
  try {
    if (rota === 'painel' && metodo === 'GET') {
      const usuario = await usuarioAtual(request, db);
      if (!usuario) return resposta({ ok: true, usuario: null });
      const [casas, vinculos] = await db.batch(
        [minhas, pedidos].map((sql) => db.prepare(sql).bind(usuario.id)),
      );
      return resposta({ ok: true, usuario, casas: casas.results, pedidos: vinculos.results });
    }
    if (rota === 'eu' && metodo === 'GET')
      return resposta({ ok: true, usuario: await usuarioAtual(request, db) });
    if (rota === 'sair' && metodo === 'POST') {
      const token = (request.headers.get('Cookie') || '').match(
        /(?:^|;\s*)hb_usuario=([a-f0-9]{64})(?:;|$)/,
      )?.[1];
      if (token)
        await db
          .prepare('DELETE FROM sessoes WHERE token_hash=?')
          .bind(await hash(token))
          .run();
      return resposta({ ok: true }, 200, [cookie('', 0)]);
    }
    if (!['criar', 'entrar'].includes(rota) || metodo !== 'POST')
      return resposta({ ok: false, erro: 'rota' }, 404);
    const ipHash = await hash(endereco(request) + env.SAL);
    const tentativas = await db
      .prepare(
        "SELECT COUNT(*) AS n FROM tentativas_conta WHERE ip_hash=? AND criado_em>datetime('now','-1 hour')",
      )
      .bind(ipHash)
      .first('n');
    if (tentativas >= 20) return resposta({ ok: false, erro: 'muitas' }, 429);
    await db.prepare('INSERT INTO tentativas_conta(ip_hash) VALUES(?)').bind(ipHash).run();
    let dados;
    try {
      dados = await request.json();
    } catch {
      return resposta({ ok: false, erro: 'dados' }, 400);
    }
    if (dados.site) return resposta({ ok: true });
    const email = String(dados.email || '')
      .trim()
      .toLowerCase();
    const senha = String(dados.senha || '');
    if (
      email.length > 180 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      senha.length < 12 ||
      senha.length > 200
    )
      return resposta({ ok: false, erro: 'dados' }, 400);
    if (rota === 'criar') {
      const nome = String(dados.nome || '')
        .trim()
        .slice(0, 80);
      const cidade = String(dados.cidade || '')
        .trim()
        .slice(0, 80);
      if (nome.length < 2 || cidade.length < 2) return resposta({ ok: false, erro: 'dados' }, 400);
      const sal = aleatorio();
      const resultado = await db
        .prepare('INSERT INTO usuarios(nome,email,cidade,senha_hash,senha_sal) VALUES(?,?,?,?,?)')
        .bind(nome, email, cidade, await senhaHash(senha, sal), sal)
        .run();
      return resposta({ ok: true, usuario: { id: resultado.meta.last_row_id, nome, email, cidade } }, 201, [
        await criarSessao(db, resultado.meta.last_row_id),
        await cookieDoAparelho(env.SAL, APARELHO, email, '/api/conta'),
      ]);
    }
    // Vale também pra e-mail sem conta: o limite não revela quem tem cadastro.
    const freio =
      (await aparelhoConhecido(request, env.SAL, APARELHO, email)) ||
      (await hash(`conta|${email}|${env.SAL}`));
    if (!(await reservarTentativa(db, 'tentativas_conta', freio, ERRADAS_POR_CONTA)))
      return resposta({ ok: false, erro: 'muitas' }, 429);
    const usuario = await db
      .prepare('SELECT id,nome,email,cidade,senha_hash,senha_sal FROM usuarios WHERE email=?')
      .bind(email)
      .first();
    const esperado = usuario?.senha_hash || '0'.repeat(64);
    const recebido = await senhaHash(senha, usuario?.senha_sal || '0'.repeat(64));
    let diferenca = 0;
    for (let i = 0; i < 64; i++) diferenca |= esperado.charCodeAt(i) ^ recebido.charCodeAt(i);
    if (!usuario || diferenca) return resposta({ ok: false, erro: 'credenciais' }, 401);
    await limparTentativas(db, 'tentativas_conta', freio);
    return resposta(
      {
        ok: true,
        usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email, cidade: usuario.cidade },
      },
      200,
      [await criarSessao(db, usuario.id), await cookieDoAparelho(env.SAL, APARELHO, email, '/api/conta')],
    );
  } catch (erro) {
    if (String(erro).includes('UNIQUE constraint')) return resposta({ ok: false, erro: 'email_em_uso' }, 409);
    return resposta({ ok: false, erro: 'servidor' }, 500);
  }
}
