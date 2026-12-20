# Página de lançamento do Hamburguei (hamburguei.com.br)

Feita com a /chicote em 2026-12-19, na marca do Hamburguei (`../marca/`).

**No ar desde 2026-12-19** em https://hamburguei.com.br (e www; o endereço definitivo abriu às 21h34) e em
https://hamburguei.pages.dev (Cloudflare Pages, conta ferhenriquesouza@gmail.com,
projeto `hamburguei`, ligado ao repositório GitHub `ferhenriquesouza-lgtm/hamburguei`, branch `main`, saída
`public`). Banco D1 `hamburguei` (id no `wrangler.toml`) com a tabela `lista`; segredo `SAL` gravado no
projeto. Domínios `hamburguei.com.br` e `www` ligados ao projeto: no Registro.br, os servidores DNS são
`leland.ns.cloudflare.com` e `macy.ns.cloudflare.com`, e a zona na Cloudflare tem os dois registros
CNAME, `@` e `www` → `hamburguei.pages.dev`. Esta pasta é um repositório git próprio (nasceu em 2026-12-19); o push usa a chave
`GITHUB_PAT_HAMBURGUEI` do chaves.env do Fernando (`GIT_ASKPASS`, nunca na URL do remote).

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

## Como foi posto no ar (o jeito da casa está na skill `cloudflare-ratos`)
1. Repositório `hamburguei` criado pelo Fernando na conta GitHub `ferhenriquesouza-lgtm` (2026-12-19);
   esta pasta virou repositório git próprio e foi enviada pra lá (branch `main`).
2. Cloudflare Pages conectado ao repositório pelo painel (app do GitHub instalado na conta): sem
   build, pasta de saída `public`, raiz do repositório.
3. D1: `wrangler d1 create hamburguei`, id no `wrangler.toml` (o Pages lê o `wrangler.toml` do
   repositório pra ligar o banco como `DB`), `wrangler d1 migrations apply hamburguei --remote`;
   segredo `SAL` com `wrangler pages secret put SAL --project-name hamburguei`.
4. Domínio: zona `hamburguei.com.br` criada na Cloudflare (plano grátis) e os domínios `hamburguei.com.br`
   e `www` ligados ao projeto pela API; no Registro.br, os servidores DNS passam a ser
   `leland.ns.cloudflare.com` e `macy.ns.cloudflare.com`. Ligar pela API não cria os registros DNS
   (pelo painel do projeto, em Custom domains, eles nascem sozinhos), e o login do wrangler não edita
   DNS: os dois CNAME (`@` e `www` → `hamburguei.pages.dev`, proxy ligado) se criam no painel da zona,
   em DNS › Records.
5. Conferido em 2026-12-19: página no ar em hamburguei.pages.dev, formulário gravando no D1 (linha de
   teste criada e apagada).

## Atualizar o site no ar
Editou → `git add` + `commit` + `push` (com `GIT_ASKPASS` apontando pra um script que devolve
`ferhenriquesouza-lgtm` e a chave `GITHUB_PAT_HAMBURGUEI`). O Cloudflare publica sozinho em 1 a 3 min.
Mudança não commitada não vai pro ar.

## Ler a lista
`npx wrangler d1 execute hamburguei --remote --command "SELECT tipo, whatsapp, cidade, casa, criado_em FROM lista ORDER BY id DESC"`.
Pedido pra sair da lista: apagar a linha pelo WhatsApp (`DELETE FROM lista WHERE whatsapp = '...'`).
