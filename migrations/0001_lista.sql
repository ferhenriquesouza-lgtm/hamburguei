-- Lista de espera do Hamburguei (D1). Aplicar com: npx wrangler d1 migrations apply hamburguei --remote
CREATE TABLE IF NOT EXISTS lista (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tipo TEXT NOT NULL CHECK (tipo IN ('visitante', 'hamburgueria')),
  whatsapp TEXT NOT NULL,
  cidade TEXT NOT NULL,
  casa TEXT,
  email TEXT,
  ip_hash TEXT,
  origem TEXT,
  criado_em TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS lista_whatsapp ON lista (whatsapp);
CREATE INDEX IF NOT EXISTS lista_ip_hora ON lista (ip_hash, criado_em);
