-- Freio da senha do admin: cada tentativa errada fica aqui por um dia (sem IP, só o hash com o SAL).
CREATE TABLE IF NOT EXISTS admin_tentativas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ip_hash TEXT NOT NULL,
  criado_em TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS admin_tentativas_ip ON admin_tentativas (ip_hash, criado_em);
