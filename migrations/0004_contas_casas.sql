CREATE TABLE IF NOT EXISTS usuarios (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  email TEXT NOT NULL COLLATE NOCASE UNIQUE,
  cidade TEXT NOT NULL,
  senha_hash TEXT NOT NULL,
  senha_sal TEXT NOT NULL,
  criado_em TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS sessoes (
  token_hash TEXT PRIMARY KEY,
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  expira_em TEXT NOT NULL,
  criado_em TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS sessoes_usuario ON sessoes(usuario_id);
CREATE TABLE IF NOT EXISTS tentativas_conta (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ip_hash TEXT NOT NULL,
  criado_em TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS tentativas_conta_ip ON tentativas_conta(ip_hash, criado_em);
CREATE TABLE IF NOT EXISTS hamburguerias (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  cidade TEXT NOT NULL,
  estado TEXT NOT NULL,
  endereco TEXT NOT NULL,
  cnpj TEXT,
  whatsapp TEXT NOT NULL,
  responsavel_id INTEGER NOT NULL REFERENCES usuarios(id),
  estado_cadastro TEXT NOT NULL DEFAULT 'pendente' CHECK (estado_cadastro IN ('pendente','aprovada','recusada')),
  criado_em TEXT NOT NULL DEFAULT (datetime('now')),
  revisado_em TEXT
);
CREATE INDEX IF NOT EXISTS hamburguerias_estado ON hamburguerias(estado_cadastro, criado_em);
CREATE UNIQUE INDEX IF NOT EXISTS hamburguerias_cnpj ON hamburguerias(cnpj) WHERE cnpj IS NOT NULL;
