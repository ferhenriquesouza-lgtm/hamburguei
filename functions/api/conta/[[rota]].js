const encoder = new TextEncoder();
const resposta = (dados, status = 200, headers = {}) => new Response(JSON.stringify(dados), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers } });
const hex = bytes => [...new Uint8Array(bytes)].map(b => b.toString(16).padStart(2, '0')).join('');
const hash = async texto => hex(await crypto.subtle.digest('SHA-256', encoder.encode(texto)));
const aleatorio = () => hex(crypto.getRandomValues(new Uint8Array(32)));
const cookie = (valor, idade) => `hb_usuario=${valor}; Path=/api; Max-Age=${idade}; HttpOnly; Secure; SameSite=Strict`;
const mesmaOrigem = req => req.headers.get('Origin') === new URL(req.url).origin;
async function senhaHash(senha, sal) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(senha), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: encoder.encode(sal), iterations: 210000, hash: 'SHA-256' }, key, 256));
}
async function usuarioAtual(req, db) {
  const token = (req.headers.get('Cookie') || '').match(/(?:^|;\s*)hb_usuario=([a-f0-9]{64})(?:;|$)/)?.[1];
  if (!token) return null;
  return await db.prepare("SELECT u.id,u.nome,u.email,u.cidade FROM sessoes s JOIN usuarios u ON u.id=s.usuario_id WHERE s.token_hash=? AND s.expira_em>datetime('now')").bind(await hash(token)).first();
}
async function criarSessao(db, id) {
  const token = aleatorio();
  await db.prepare("INSERT INTO sessoes(token_hash,usuario_id,expira_em) VALUES (?,?,datetime('now','+30 days'))").bind(await hash(token), id).run();
  return cookie(token, 30 * 86400);
}
export async function onRequest({ request, env, params }) {
  const rota = [].concat(params.rota || []).join('/');
  const metodo = request.method;
  if (!env.DB || !env.SAL) return resposta({ ok: false, erro: 'indisponivel' }, 503);
  if (metodo !== 'GET' && !mesmaOrigem(request)) return resposta({ ok: false, erro: 'origem' }, 403);
  const db = env.DB;
  try {
    if (rota === 'eu' && metodo === 'GET') return resposta({ ok: true, usuario: await usuarioAtual(request, db) });
    if (rota === 'sair' && metodo === 'POST') {
      const token = (request.headers.get('Cookie') || '').match(/(?:^|;\s*)hb_usuario=([a-f0-9]{64})(?:;|$)/)?.[1];
      if (token) await db.prepare('DELETE FROM sessoes WHERE token_hash=?').bind(await hash(token)).run();
      return resposta({ ok: true }, 200, { 'Set-Cookie': cookie('', 0) });
    }
    if (!['criar','entrar'].includes(rota) || metodo !== 'POST') return resposta({ ok: false, erro: 'rota' }, 404);
    const ipHash = await hash((request.headers.get('cf-connecting-ip') || '') + env.SAL);
    const tentativas = await db.prepare("SELECT COUNT(*) AS n FROM tentativas_conta WHERE ip_hash=? AND criado_em>datetime('now','-1 hour')").bind(ipHash).first('n');
    if (tentativas >= 20) return resposta({ ok: false, erro: 'muitas' }, 429);
    await db.prepare('INSERT INTO tentativas_conta(ip_hash) VALUES(?)').bind(ipHash).run();
    let dados; try { dados = await request.json(); } catch { return resposta({ ok: false, erro: 'dados' }, 400); }
    if (dados.site) return resposta({ ok: true });
    const email = String(dados.email || '').trim().toLowerCase();
    const senha = String(dados.senha || '');
    if (email.length > 180 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || senha.length < 12 || senha.length > 200) return resposta({ ok: false, erro: 'dados' }, 400);
    if (rota === 'criar') {
      const nome = String(dados.nome || '').trim().slice(0, 80);
      const cidade = String(dados.cidade || '').trim().slice(0, 80);
      if (nome.length < 2 || cidade.length < 2) return resposta({ ok: false, erro: 'dados' }, 400);
      const sal = aleatorio();
      const resultado = await db.prepare('INSERT INTO usuarios(nome,email,cidade,senha_hash,senha_sal) VALUES(?,?,?,?,?)').bind(nome, email, cidade, await senhaHash(senha, sal), sal).run();
      return resposta({ ok: true, usuario: { id: resultado.meta.last_row_id, nome, email, cidade } }, 201, { 'Set-Cookie': await criarSessao(db, resultado.meta.last_row_id) });
    }
    const usuario = await db.prepare('SELECT id,nome,email,cidade,senha_hash,senha_sal FROM usuarios WHERE email=?').bind(email).first();
    const esperado = usuario?.senha_hash || '0'.repeat(64);
    const recebido = await senhaHash(senha, usuario?.senha_sal || '0'.repeat(64));
    let diferenca = 0; for (let i = 0; i < 64; i++) diferenca |= esperado.charCodeAt(i) ^ recebido.charCodeAt(i);
    if (!usuario || diferenca) return resposta({ ok: false, erro: 'credenciais' }, 401);
    return resposta({ ok: true, usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email, cidade: usuario.cidade } }, 200, { 'Set-Cookie': await criarSessao(db, usuario.id) });
  } catch (erro) {
    if (String(erro).includes('UNIQUE constraint')) return resposta({ ok: false, erro: 'email_em_uso' }, 409);
    return resposta({ ok: false, erro: 'servidor' }, 500);
  }
}
export { usuarioAtual, resposta, mesmaOrigem };
