-- Cliques da vitrine de equipamentos (/ir/<produto>): só o produto, de onde veio e a hora. Nada da pessoa.
-- Aplicar com: npx wrangler d1 migrations apply hamburguei --remote
CREATE TABLE IF NOT EXISTS cliques (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  produto TEXT NOT NULL,
  origem TEXT NOT NULL DEFAULT 'direto',
  criado_em TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS cliques_dia ON cliques (criado_em);
CREATE INDEX IF NOT EXISTS cliques_produto ON cliques (produto, criado_em);
