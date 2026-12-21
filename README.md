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
- A pasta `public/` contém a página, o admin, as fontes locais e os arquivos vetoriais da marca em `img/`.
  O gerador em `public/js/carimbo.js` inclui o desenho completo e a redução usada nos selos do admin.
  A capa usa `img/capa.svg` a partir de 1080 px e `img/capa-pequena.svg` nas telas menores.
  Nas duas versões, o texto já está convertido em curvas.
- `functions/api/lista.js`: a lista de espera, função do Cloudflare Pages que grava no D1.
- `migrations/0001_lista.sql`: a tabela `lista`. `wrangler.toml`: a configuração do Pages e do D1.
- Rode `node gera-imagens.cjs` para atualizar os PNG e WebP dos carimbos e a imagem de compartilhamento
  de `og.html`. O gerador usa Playwright com Chromium e ffmpeg. A variável `CHROMIUM_PATH` permite
  indicar um Chromium já instalado. A geração usa os arquivos do próprio site.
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

## Admin da lista (hamburguei.com.br/admin)
Feito em 2026-12-20, só pro Fernando: total de cadastros (pessoas e hamburguerias), de onde vêm, a lista
em ordem de chegada com o botão de chamar no WhatsApp e a planilha (CSV com `;`, abre no Excel).
- Tela em `public/admin/` (regras de design no `DESIGN.md`); a parte de dentro em
  `functions/api/admin/[[rota]].js` (`entrar`, `sair`, `lista`, `planilha`).
- Senha: segredo `ADMIN_SENHA` do projeto Pages, gravado a partir da chave `HAMBURGUEI_ADMIN_SENHA` do
  chaves.env do Fernando (ele escolheu pelo cartão da Ratoeira). Sem o segredo, o admin fica desligado.
- Trocar a senha: o Fernando grava a nova pelo cartão (`pedir_chave`), depois
  `printf '%s' "$(ratoeira-chave HAMBURGUEI_ADMIN_SENHA)" | wrangler pages secret put ADMIN_SENHA --project-name hamburguei`
  (o `printf` tira a quebra de linha) e um push pra publicar. Trocar a senha derruba as sessões abertas.
- Sessão de 30 dias num cookie assinado, só em `/api/admin`. Freio: 5 senhas erradas por endereço em
  15 min (ou 50 no total) travam por 15 min; tabela `admin_tentativas` (migração `0002`).
- Página fora do Google e sem cache (`public/_headers`). Nada do formulário vira HTML na tela, e a
  planilha neutraliza célula que pareça fórmula.

## Ler a lista
Pelo admin, ou por comando:
`npx wrangler d1 execute hamburguei --remote --command "SELECT tipo, whatsapp, cidade, casa, criado_em FROM lista ORDER BY id DESC"`.
Pedido pra sair da lista: apagar a linha pelo WhatsApp (`DELETE FROM lista WHERE whatsapp = '...'`).
