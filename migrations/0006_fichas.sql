INSERT INTO guia(slug,cnpj,nome,cidade,uf,busca,fonte)
VALUES('original-andradina','43714604000187','Original','ANDRADINA','SP','original meat house andradina sp','https://originalandradina.com.br/sobre/') ON CONFLICT(cnpj) DO NOTHING;
CREATE TABLE fichas(
 id INTEGER PRIMARY KEY, slug TEXT NOT NULL REFERENCES guia(slug),
 autor INTEGER REFERENCES usuarios(id), dados TEXT NOT NULL,
 estado TEXT NOT NULL DEFAULT 'pendente' CHECK(estado IN ('pendente','publicada','recusada','anterior')),
 criado TEXT DEFAULT CURRENT_TIMESTAMP, revisado TEXT
);
CREATE UNIQUE INDEX ficha_atual ON fichas(slug) WHERE estado='publicada';
CREATE INDEX fila_fichas ON fichas(estado,id);
CREATE TRIGGER substituir_ficha BEFORE UPDATE OF estado ON fichas
WHEN NEW.estado='publicada' AND OLD.estado='pendente'
BEGIN
 UPDATE fichas SET estado='anterior' WHERE slug=NEW.slug AND estado='publicada';
END;
INSERT INTO fichas(slug,dados,estado,revisado) VALUES
('original-andradina','{"endereco":"Rua Corumbá, 1000, Centro","horario":"Quarta a segunda, das 18h às 23h. Uma vez por mês a folga muda. Confirme antes de ir.","descricao":"Burguer na chapa, pão brioche e maionese da casa. Tem salão climatizado e delivery.","menu":"https://originalmeathouse.saipos.com/home","site":"https://originalandradina.com.br/sobre/","telefone":"18981041000"}','publicada',CURRENT_TIMESTAMP),
('nugrill-hamburgueria-artesanal-sao-jose-do-rio-preto-fbd3af9ca6dd','{"endereco":"Avenida Monte Aprazível, 3319, Eldorado","descricao":"Unidade Norte. No cardápio, hambúrgueres artesanais, anéis de cebola e palitos de muçarela.","menu":"https://pedido.brendi.com.br/nugrill-hamburgueria-artesanal","site":"https://www.instagram.com/nugrill.hamburgueria/"}','publicada',CURRENT_TIMESTAMP);
