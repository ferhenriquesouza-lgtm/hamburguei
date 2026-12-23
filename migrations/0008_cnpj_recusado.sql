-- Cadastro recusado deixa de prender o CNPJ: o dono verdadeiro pode enviar a casa depois.
DROP INDEX IF EXISTS hamburguerias_cnpj;
CREATE UNIQUE INDEX hamburguerias_cnpj ON hamburguerias(cnpj) WHERE cnpj IS NOT NULL AND estado_cadastro<>'recusada';
