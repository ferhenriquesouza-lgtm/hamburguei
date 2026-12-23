// Freio de senha errada. Quem já entrou neste aparelho recebe um cookie assinado e passa a ter contagem própria:
// um ataque vindo de fora esgota o limite geral sem trancar o dono da conta.
import { hash } from './sessao.js';

const encoder = new TextEncoder();
const hex = (bytes) => [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
const ANO = 365 * 86400;

// No IPv6 uma pessoa tem um bloco /64 inteiro: conta o bloco, não cada endereço.
export function endereco(request) {
  const ip = request.headers.get('cf-connecting-ip') || '';
  if (!ip.includes(':') || ip.includes('.')) return ip;
  const [inicio, fim] = ip.toLowerCase().split('::');
  const grupos = inicio ? inicio.split(':') : [];
  if (fim !== undefined) {
    const resto = fim ? fim.split(':') : [];
    while (grupos.length + resto.length < 8) grupos.push('0');
    grupos.push(...resto);
  }
  return grupos
    .slice(0, 4)
    .map((g) => g.replace(/^0+(?=.)/, ''))
    .join(':');
}

async function chaveDoSal(sal) {
  return crypto.subtle.importKey(
    'raw',
    encoder.encode('hamburguei-aparelho|' + sal),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify'],
  );
}

// `dono` amarra o cookie: 'admin' ou o e-mail da conta. Sem SAL, nenhum aparelho é reconhecido.
export async function aparelhoConhecido(request, sal, nome, dono) {
  if (!sal) return null;
  const m = (request.headers.get('Cookie') || '').match(
    new RegExp(`(?:^|;\\s*)${nome}=([a-f0-9]{32})\\.([a-f0-9]{64})(?:;|$)`),
  );
  if (!m) return null;
  const assinatura = Uint8Array.from(m[2].match(/../g), (par) => parseInt(par, 16));
  const valida = await crypto.subtle.verify(
    'HMAC',
    await chaveDoSal(sal),
    assinatura,
    encoder.encode(`${dono}|${m[1]}`),
  );
  return valida ? hash(`aparelho|${m[1]}|${sal}`) : null;
}

export async function cookieDoAparelho(sal, nome, dono, caminho) {
  const id = hex(crypto.getRandomValues(new Uint8Array(16)));
  const assinatura = hex(
    await crypto.subtle.sign('HMAC', await chaveDoSal(sal), encoder.encode(`${dono}|${id}`)),
  );
  return `${nome}=${id}.${assinatura}; Path=${caminho}; Max-Age=${ANO}; HttpOnly; Secure; SameSite=Strict`;
}

// Conta e registra na mesma instrução: pedidos simultâneos não passam juntos pelo limite.
// `total` (opcional) limita a soma de todos os endereços.
export async function reservarTentativa(db, tabela, chave, limite, total = null) {
  if (!['admin_tentativas', 'tentativas_conta'].includes(tabela)) throw Error('tabela');
  const recentes = `SELECT COUNT(*) FROM ${tabela} WHERE criado_em > datetime('now', '-15 minutes')`;
  const valores = [chave, chave, limite];
  let sql = `INSERT INTO ${tabela}(ip_hash) SELECT ? WHERE (${recentes} AND ip_hash = ?) < ?`;
  if (total !== null) {
    sql += ` AND (${recentes}) < ?`;
    valores.push(total);
  }
  const r = await db
    .prepare(sql)
    .bind(...valores)
    .run();
  return r.meta.changes > 0;
}

export const limparTentativas = (db, tabela, chave) =>
  db.prepare(`DELETE FROM ${tabela} WHERE ip_hash = ?`).bind(chave).run();
