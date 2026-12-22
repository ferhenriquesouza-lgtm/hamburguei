CREATE TABLE guia (
 slug TEXT PRIMARY KEY, cnpj TEXT UNIQUE NOT NULL, nome TEXT NOT NULL,
 cidade TEXT NOT NULL, uf TEXT NOT NULL, busca TEXT NOT NULL, fonte TEXT NOT NULL,
 dono INTEGER REFERENCES usuarios(id), visivel INTEGER NOT NULL DEFAULT 1
);
CREATE TABLE pedidos_guia (
 id INTEGER PRIMARY KEY, slug TEXT NOT NULL REFERENCES guia(slug), usuario INTEGER NOT NULL REFERENCES usuarios(id),
 contato TEXT NOT NULL, situacao TEXT DEFAULT 'pendente' NOT NULL,
 criado TEXT DEFAULT CURRENT_TIMESTAMP, revisado TEXT
);
CREATE UNIQUE INDEX pedido_aberto ON pedidos_guia(slug,usuario) WHERE situacao='pendente';
CREATE UNIQUE INDEX unico_dono ON pedidos_guia(slug) WHERE situacao='aprovado';
CREATE TRIGGER assumir AFTER UPDATE OF situacao ON pedidos_guia WHEN NEW.situacao='aprovado'
BEGIN
 UPDATE guia SET dono=NEW.usuario WHERE slug=NEW.slug;
 UPDATE pedidos_guia SET situacao='recusado',revisado=CURRENT_TIMESTAMP WHERE slug=NEW.slug AND situacao='pendente';
END;
