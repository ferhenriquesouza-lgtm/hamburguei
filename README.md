# Página de lançamento do Hamburguei (hamburguei.com.br)

Feita com a /chicote em 2026-12-19, na marca do Hamburguei (`../marca/`). **Ainda não está no ar.**

## O que tem aqui
- `public/`: a página (`index.html`, `css/site.css`, `js/site.js`, `js/carimbo.js` que é cópia do
  gerador da marca, `img/` com os carimbos em PNG/WebP e o `og.jpg`).
- `functions/api/lista.js`: a lista de espera, função do Cloudflare Pages que grava no D1.
- `migrations/0001_lista.sql`: a tabela `lista`. `wrangler.toml`: a configuração do Pages e do D1.
- `gera-imagens.cjs` e `og.html`: geram os carimbos e a imagem do link a partir da marca
  (`node gera-imagens.cjs`; precisa do Playwright da Ratoeira e do ffmpeg).
- `chicote/`: a ficha, as medidas, a composição, os prompts de imagem e a chicotada (medição).

## Ver localmente
```sh
cd projetos/hamburguei/site && python3 -m http.server 8765 --directory public --bind 127.0.0.1
```
Abrir http://127.0.0.1:8765/. O formulário só grava com a função no ar (ou com `npx wrangler pages dev public`).

## Medir (a chicotada)
```sh
node ../../../.claude/skills/chicote/scripts/chicotada.mjs http://127.0.0.1:8765/ --publico geral --saida chicote/chicotada --rubrica chicote/chicotada/rubrica.json
```

## Pôr no ar (só com o ok do Fernando; o jeito da casa está na skill `cloudflare-ratos`)
1. Repositório no GitHub (conta originalandradina) com esta pasta `site/` (ou o projeto inteiro).
2. Cloudflare Pages conectado ao repositório: build nenhum, pasta de saída `public`, pasta raiz `site`.
3. `npx wrangler d1 create hamburguei`, copiar o id pro `wrangler.toml`, `npx wrangler d1 migrations
   apply hamburguei --remote`; no painel do Pages, ligar o D1 como `DB` e a variável `SAL` (um texto
   aleatório) em Settings › Functions.
4. Domínio: no Registro.br, apontar hamburguei.com.br pros nameservers da Cloudflare (ou CNAME do
   `www` + redirecionamento), e no Pages adicionar o domínio personalizado.
5. Conferir: a página, o formulário gravando (`npx wrangler d1 execute hamburguei --remote --command
   "SELECT * FROM lista ORDER BY id DESC LIMIT 5"`), a prévia do link no WhatsApp (og.jpg).

## Ler a lista
`npx wrangler d1 execute hamburguei --remote --command "SELECT tipo, whatsapp, cidade, casa, criado_em FROM lista ORDER BY id DESC"`.
Pedido pra sair da lista: apagar a linha pelo WhatsApp (`DELETE FROM lista WHERE whatsapp = '...'`).
