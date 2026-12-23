import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { explorar, lerIndice, consultarCasa } from '../servidor/catalogo.js';

function banco() {
  const sql = new DatabaseSync(':memory:');
  for (const nome of ['0004_contas_casas', '0005_guia']) {
    sql.exec(readFileSync(new URL('../migrations/' + nome + '.sql', import.meta.url), 'utf8'));
  }
  const inserir = sql.prepare("INSERT INTO guia VALUES(?,?,?,?,?,?,'local',null,?)");
  for (let i = 0; i <= 20; i++)
    inserir.run(
      'teste-' + i,
      String(i),
      'Casa ' + i,
      'São Paulo',
      'SP',
      'casa ' + i + ' sao paulo sp',
      Number(i !== 20),
    );
  sql.exec(`CREATE TABLE fichas(slug TEXT,estado TEXT,dados TEXT,revisado TEXT);
  INSERT INTO fichas VALUES ('teste-7','publicada','{"menu":"https://example.invalid"}',NULL),
  ('teste-8','pendente','{"ifood":"pendente"}',NULL),('teste-20','publicada','{"menu":"oculto"}',NULL);
  INSERT INTO usuarios(nome,email,cidade,senha_hash,senha_sal) VALUES ('local','teste','local','','');
  INSERT INTO pedidos_guia(usuario,slug,contato) VALUES (1,'teste-7','local');
  INSERT INTO hamburguerias(nome,cidade,estado,endereco,whatsapp,responsavel_id,estado_cadastro)
  VALUES ('Manual','São Paulo','SP','local','local',1,'aprovada');`);
  return {
    prepare(query) {
      const stmt = sql.prepare(query);
      return {
        bind(...valores) {
          return { all: () => stmt.all(...valores), first: () => stmt.get(...valores) };
        },
        all: () => stmt.all(),
      };
    },
    batch: (consultas) => consultas.map((q) => ({ results: q.all() })),
  };
}
const buscar = async (db, opcoes = {}) => explorar(await lerIndice(db), { busca: '', inicio: 0, ...opcoes });
test('paginação respeita a ordem e a visibilidade sem repetir registros', async () => {
  const db = banco();
  const a = await buscar(db);
  const b = await buscar(db, { inicio: 6 });
  const c = await buscar(db, { inicio: 15 });
  const todos = [...a.casas, ...b.casas, ...c.casas];
  assert.deepEqual([a.casas.length, b.casas.length, c.casas.length], [6, 9, 5]);
  assert.equal(new Set(todos.map((x) => x.slug)).size, a.total);
  assert.equal(a.casas[0].slug, 'teste-7');
  assert.deepEqual(Object.keys(a.casas[0]).sort(), ['cidade', 'ifood', 'menu', 'nome', 'slug', 'uf']);
  assert.equal(a.aprovadas.length, 1);
  assert.equal(b.aprovadas, undefined);
});
test('termos com acento, filtro de pedido e rota', async () => {
  const db = banco();
  assert.equal((await buscar(db, { busca: 'Paulo SÃO' })).total, 20);
  assert.equal((await buscar(db, { busca: 'São manual' })).aprovadas.length, 1);
  assert.equal((await buscar(db, { pedir: true })).total, 1);
  assert.equal((await buscar(db, { rota: [] })).total, 0);
  assert.equal((await buscar(db, { rota: ['teste-1', 'teste-20'] })).total, 1);
});
test('dados em revisão e pedidos de terceiros ficam privados', async () => {
  const db = banco();
  assert.equal(await consultarCasa(db, 'teste-20'), null);
  assert.deepEqual((await consultarCasa(db, 'teste-8')).ficha, {});
  assert.equal((await consultarCasa(db, 'teste-7', { id: 1 })).pedido, 'pendente');
  assert.equal((await consultarCasa(db, 'teste-7', { id: 2 })).pedido, null);
  assert.equal((await consultarCasa(db, 'teste-7')).pedido, null);
});
