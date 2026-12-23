import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { onRequest as casas } from '../functions/api/casas.js';
import { onRequest as conta } from '../functions/api/conta/[[rota]].js';
import { endereco, reservarTentativa } from '../servidor/freio.js';

function banco() {
  const sql = new DatabaseSync(':memory:');
  for (const n of ['0002_admin_tentativas', '0004_contas_casas', '0008_cnpj_recusado'])
    sql.exec(readFileSync(new URL(`../migrations/${n}.sql`, import.meta.url), 'utf8'));
  const prepare = (q) => {
    const s = sql.prepare(q);
    const com = (v) => ({
      bind: (...x) => com(x),
      all: async () => ({ results: s.all(...v) }),
      first: async (c) => (c ? s.get(...v)?.[c] : (s.get(...v) ?? null)),
      run: async () => {
        const r = s.run(...v);
        return { meta: { changes: Number(r.changes), last_row_id: Number(r.lastInsertRowid) } };
      },
    });
    return com([]);
  };
  return { sql, prepare };
}
const O = 'https://local.example';
const pedido = (caminho, corpo, ip, cookie = '') =>
  new Request(O + caminho, {
    method: 'POST',
    headers: { Origin: O, 'cf-connecting-ip': ip, Cookie: cookie },
    body: JSON.stringify(corpo),
  });
const usar = (DB, rota, corpo, ip, cookie) =>
  conta({
    request: pedido('/api/conta/' + rota, corpo, ip, cookie),
    env: { DB, SAL: 'sal' },
    params: { rota },
  });
const cookies = (r) =>
  r.headers
    .getSetCookie()
    .map((c) => c.split(';')[0])
    .join('; ');
const pessoa = (email) => ({ nome: 'Teste', cidade: 'Cidade', email, senha: 'senha-bem-longa' });

test('IPv6 conta por bloco e IPv4 por endereço', () => {
  const de = (ip) => endereco(new Request(O, { headers: { 'cf-connecting-ip': ip } }));
  assert.equal(de('2001:db8:1:2::1'), de('2001:0db8:1:2:ffff:1:2:3'));
  assert.notEqual(de('2001:db8:1:2::1'), de('2001:db8:1:3::1'));
  assert.equal(de('10.0.0.1'), '10.0.0.1');
});
test('limite geral barra desconhecido e não barra aparelho com contagem própria', async () => {
  const db = banco();
  for (let i = 0; i < 3; i++) assert.ok(await reservarTentativa(db, 'admin_tentativas', 'e' + i, 5, 3));
  assert.equal(await reservarTentativa(db, 'admin_tentativas', 'novo', 5, 3), false);
  assert.ok(await reservarTentativa(db, 'admin_tentativas', 'aparelho', 5));
});
test('senha errada trava a conta em endereços novos, mas não no aparelho do dono', async () => {
  const db = banco();
  const dono = pessoa('dono@teste.example');
  const guardados = cookies(await usar(db, 'criar', dono, '10.0.0.1'));
  const situacoes = [];
  for (let i = 0; i < 12; i++)
    situacoes.push((await usar(db, 'entrar', { ...dono, senha: 'senha-errada-aqui' }, '10.1.0.' + i)).status);
  assert.deepEqual(situacoes, [...Array(10).fill(401), 429, 429]);
  assert.equal((await usar(db, 'entrar', dono, '10.2.0.1')).status, 429);
  assert.equal((await usar(db, 'entrar', dono, '10.2.0.2', guardados)).status, 200);
  const outro = cookies(await usar(db, 'criar', pessoa('outro@teste.example'), '10.0.0.2'));
  assert.equal((await usar(db, 'entrar', dono, '10.2.0.3', outro)).status, 429);
});
test('cadastro recusado libera o CNPJ; pendente continua bloqueando', async () => {
  const db = banco();
  const a = cookies(await usar(db, 'criar', pessoa('a@teste.example'), '10.0.0.1'));
  const b = cookies(await usar(db, 'criar', pessoa('b@teste.example'), '10.0.0.2'));
  const casa = {
    nome: 'Casa',
    cidade: 'Cidade',
    estado: 'SP',
    endereco: 'Rua Um, 10',
    whatsapp: '18900000000',
    cnpj: '11222333000181',
  };
  const enviar = async (c) =>
    (await casas({ request: pedido('/api/casas', casa, '10.0.0.3', c), env: { DB: db } })).status;
  assert.equal(await enviar(a), 201);
  assert.equal(await enviar(b), 409);
  db.sql.exec("UPDATE hamburguerias SET estado_cadastro='recusada'");
  assert.equal(await enviar(b), 201);
  assert.equal(await enviar(a), 409);
});
