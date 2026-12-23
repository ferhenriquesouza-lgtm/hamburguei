const encoder = new TextEncoder();
const resposta = (dados, status = 200, cookies = []) => {
  const r = new Response(JSON.stringify(dados), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
  for (const c of cookies) r.headers.append('Set-Cookie', c);
  return r;
};
const hex = (bytes) => [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
const hash = async (texto) => hex(await crypto.subtle.digest('SHA-256', encoder.encode(texto)));
const aleatorio = () => hex(crypto.getRandomValues(new Uint8Array(32)));
const cookie = (valor, idade) =>
  `hb_usuario=${valor}; Path=/api; Max-Age=${idade}; HttpOnly; Secure; SameSite=Strict`;
const mesmaOrigem = (req) => req.headers.get('Origin') === new URL(req.url).origin;
async function senhaHash(senha, sal) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(senha), 'PBKDF2', false, ['deriveBits']);
  return hex(
    await crypto.subtle.deriveBits(
      { name: 'PBKDF2', salt: encoder.encode(sal), iterations: 210000, hash: 'SHA-256' },
      key,
      256,
    ),
  );
}
async function usuarioAtual(req, db) {
  const token = (req.headers.get('Cookie') || '').match(/(?:^|;\s*)hb_usuario=([a-f0-9]{64})(?:;|$)/)?.[1];
  if (!token) return null;
  return await db
    .prepare(
      "SELECT u.id,u.nome,u.email,u.cidade FROM sessoes s JOIN usuarios u ON u.id=s.usuario_id WHERE s.token_hash=? AND s.expira_em>datetime('now')",
    )
    .bind(await hash(token))
    .first();
}
async function criarSessao(db, id) {
  const token = aleatorio();
  await db
    .prepare("INSERT INTO sessoes(token_hash,usuario_id,expira_em) VALUES (?,?,datetime('now','+30 days'))")
    .bind(await hash(token), id)
    .run();
  return cookie(token, 30 * 86400);
}
export { resposta, mesmaOrigem, usuarioAtual, criarSessao, cookie, hash, senhaHash, aleatorio };
