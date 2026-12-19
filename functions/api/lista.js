// Lista de espera do Hamburguei: função do Cloudflare Pages (POST /api/lista), guarda no D1 (tabela `lista`).
// Campos: tipo (visitante | hamburgueria), whatsapp (só dígitos, 10 a 13), cidade, casa (só hamburgueria), email (opcional), site (isca de robô).
const json = (corpo, status = 200) => new Response(JSON.stringify(corpo), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });

async function sha256(texto) {
  const dados = new TextEncoder().encode(texto);
  const hash = await crypto.subtle.digest('SHA-256', dados);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function onRequestPost({ request, env }) {
  let dados;
  try { dados = await request.json(); } catch { return json({ ok: false, erro: 'dados' }, 400); }
  if (dados.site) return json({ ok: true }); // isca de robô: finge que deu certo e não guarda

  const tipo = dados.tipo === 'hamburgueria' ? 'hamburgueria' : 'visitante';
  const whatsapp = String(dados.whatsapp || '').replace(/\D/g, '');
  const cidade = String(dados.cidade || '').trim().slice(0, 80);
  const casa = tipo === 'hamburgueria' ? String(dados.casa || '').trim().slice(0, 80) : null;
  const email = String(dados.email || '').trim().slice(0, 120) || null;
  if (whatsapp.length < 10 || whatsapp.length > 13 || !cidade || (tipo === 'hamburgueria' && !casa)) return json({ ok: false, erro: 'dados' }, 400);

  const ip = request.headers.get('cf-connecting-ip') || '';
  const ipHash = await sha256(ip + (env.SAL || 'hamburguei'));
  try {
    // freio: até 20 cadastros por hora do mesmo endereço
    const { total } = await env.DB.prepare("SELECT COUNT(*) AS total FROM lista WHERE ip_hash = ?1 AND criado_em > datetime('now', '-1 hour')").bind(ipHash).first();
    if (total >= 20) return json({ ok: false, erro: 'muitos' }, 429);
    await env.DB.prepare('INSERT INTO lista (tipo, whatsapp, cidade, casa, email, ip_hash, origem) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)')
      .bind(tipo, whatsapp, cidade, casa, email, ipHash, (request.headers.get('referer') || '').slice(0, 200)).run();
  } catch (e) {
    return json({ ok: false, erro: 'servidor' }, 500);
  }
  return json({ ok: true });
}

export async function onRequestGet() {
  return json({ ok: false, erro: 'use POST' }, 405);
}
