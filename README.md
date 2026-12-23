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
  15 min (ou 50 no total) travam por 15 min; tabela `admin_tentativas` (migração `0002`). O aparelho que já entrou
  tem contagem própria (cookie `hb_admin_aparelho`) e não depende do limite total.
- Página fora do Google e sem cache (`public/_headers`). Nada do formulário vira HTML na tela, e a
  planilha neutraliza célula que pareça fórmula.

## Vitrine de equipamentos (hamburguei.com.br/equipamentos/)
Feita em 2026-12-21, pela /chicote (100/100: `chicote/equipamentos/`), **ainda não publicada**. É a lista do
equipamento de hamburgueria e de quem faz em casa, com o link do Mercado Livre: cada compra pelo link de afiliado paga
uma comissão pro Hamburguei. O plano inteiro (regras, números, o que o Fernando faz) está em
`../vitrine-mercado-livre.md`.
- **Fonte única:** `vitrine/produtos.json` (as seis paradas, a parte de "em casa" e os 19 produtos). `afiliado` é o link
  que o painel de afiliados do Mercado Livre gera; vazio, o clique vai pro `anuncio`, sem comissão. `visto` é
  anotação interna (o que se viu no anúncio e quando).
- **A página:** `node gera-vitrine.cjs` monta `public/equipamentos/index.html` a partir de `vitrine/modelo.html` e do
  catálogo. Antes de gravar, confere slug, parada, link só do Mercado Livre e as 110 palavras por parada (a mesma
  conta da chicotada); com problema, não grava. `--conferir` só confere. Estilo em `public/css/equipamentos.css`,
  movimento em `public/js/equipamentos.js`.
- **O clique:** os botões apontam pra `/ir/<produto>?de=site` (`functions/ir/[produto].js`): conta o clique na tabela
  `cliques` (migração `0003`: só produto, origem e hora; robô de prévia de link não conta) e manda pro Mercado Livre.
  Só vai pra endereço do Mercado Livre que está no catálogo. Quem abre `/equipamentos/?de=insta` leva a origem pro
  clique. Pra post e story, o link direto é `hamburguei.com.br/ir/<produto>?de=insta` (ou `zap`).
- **Admin:** o quadro "Cliques na vitrine" (últimos 30 dias, por produto e por origem) em `/admin`, rota
  `/api/admin/cliques`. Antes da migração, diz que a vitrine ainda não está no ar.
- **Carimbos e imagem do link:** `node gera-imagens.cjs parada-1 parada-2 parada-3 parada-4 parada-5 parada-6 em-casa
  conferida og-equipamentos` (os carimbos das paradas saem do catálogo; a imagem do link, de `og-equipamentos.html`).
- **Trocar um link ou um produto:** muda o `produtos.json`, roda `node gera-vitrine.cjs`, mede de novo
  (`node ../../../.claude/skills/chicote/scripts/chicotada.mjs <endereço local>/equipamentos/ --publico b2b --saida
  chicote/equipamentos/chicotada --rubrica chicote/equipamentos/chicotada/rubrica.json`) e publica. Trocar só o link
  de afiliado não muda a página: só o `/ir/`.
- **Prévia só pro time:** `node gera-vitrine.cjs --previa ../../../playground/hamburguei-vitrine` monta a mesma página
  na raiz da pasta, com os arquivos que ela usa, e o botão indo direto pro anúncio (os Publicados não têm o `/ir/`).
  Abre em https://apps.originalandradina.com.br/hamburguei-vitrine/ com o login da Ratoeira (desde 2026-12-21).
  Mudou a vitrine, roda de novo e a versão se grava; tirar a prévia é apagar a pasta.
- **Publicar (só com o ok do Fernando):** `npx wrangler d1 migrations apply hamburguei --remote` (cria a tabela
  `cliques`), depois commit e push no `main`. Testado localmente com `npx wrangler pages dev public` e um `.dev.vars`
  de teste, em 2026-12-21: página, clique, origem, robô, produto inexistente e o quadro do admin.

## Ler a lista
Pelo admin, ou por comando:
`npx wrangler d1 execute hamburguei --remote --command "SELECT tipo, whatsapp, cidade, casa, criado_em FROM lista ORDER BY id DESC"`.
Pedido pra sair da lista: apagar a linha pelo WhatsApp (`DELETE FROM lista WHERE whatsapp = '...'`).

## Portal na página principal (2026-12-21)
O portal visual fica em `public/portal/` e a página inicial em `public/index.html` usa os recursos dessa pasta. As páginas do guia usam conteúdo ilustrativo de `public/portal/dados/exemplo.js`. O aviso visível deixa isso claro; cadastro, carimbo e assinatura avisam que ainda não estão abertos. A vitrine de equipamentos segue em `/equipamentos/` e o admin da lista em `/admin/`. A página inicial foi medida com 100/100 em `chicote/portal/chicotada/`.

## Contas e envio de hamburguerias (2026-12-22)
- `migrations/0004_contas_casas.sql` cria usuários, sessões, limite de tentativas e hamburguerias. Aplicar no D1 remoto antes de enviar o site.
- `/portal/conta.html` permite criar conta e entrar com e-mail e senha de pelo menos 12 caracteres. A senha usa PBKDF2-SHA256 com sal individual. Sessões duram 30 dias em cookie HttpOnly, Secure e SameSite Strict. O usuário pode sair. Recuperação de senha por e-mail ainda não existe.
- `/portal/para-hamburguerias.html#cadastro` envia nome, cidade, UF, endereço, WhatsApp e CNPJ opcional. É preciso entrar na conta. Casas novas ficam pendentes, com limite de cinco envios por conta por dia e conferência de duplicata. O cadastro não comprova propriedade da casa. A equipe precisa conferir antes da aprovação.
- `/admin/casas.html` usa a sessão já existente do admin para aprovar ou recusar casas. Só aprovadas aparecem na seção de casas cadastradas em `/portal/explorar.html` e na API pública `GET /api/casas`.
- O resto do portal continua com conteúdo ilustrativo. Conta e casa cadastradas ainda não geram carimbo, voto, avaliação, ranking ou benefício.

## Guia de SP • 22/12/2026
A migração 0005 separa as fichas de origem cadastral dos envios manuais. Para repetir a carga use python3 importar-guia.py ../triagem-sp-2026-11.sqlite com saída para um SQL temporário fora do repositório e execute esse arquivo no D1. O lote prevê 1.000 registros. O CNPJ já presente conserva a página e o vínculo. O endereço fiscal não é publicado.
Em /portal/guia a busca aceita cidade ou nome. O parâmetro casa abre a ficha. A solicitação exige login e telefone. Em /admin/casas a equipe confere por canal independente antes de aprovar. A aprovação só vincula a conta. Não habilita edição, cobrança ou carimbos. Para retirar uma ficha da consulta, definir visivel=0 na tabela guia.

## Fichas e rotas • 22/12/2026
As migrações 0006 e 0007 criam versões das informações e incluem o Original como ficha adicional, sem destaque. Fontes em originalandradina.com.br/sobre, site-v17 do Original (acervo próprio), pedido.brendi.com.br/nugrill-hamburgueria-artesanal, descubrariopreto.com.br (artigo sobre sete hamburguerias), cabanaburger.com.br e iFood da unidade Cerâmica. As URLs de pedido ficam nos dados das migrações.
A consulta /portal/guia?pedir=1 filtra fichas com pedido online. Minha rota é local ao navegador, sem votos ou carimbos.
Sugestões de contas autenticadas ficam pendentes em /admin/casas. Verifique direitos da imagem, domínio, unidade e endereço comercial antes de aprovar. A aprovação mescla campos e substitui a foto de contribuição anterior. Galerias editoriais ficam separadas. Fotos recebidas são reduzidas pelo navegador. Não há publicação automática.

## 2026-12-22 • Entrada pelo guia real
A raiz usa a mesma página de public/portal/guia.html com base /portal/. O conteúdo fictício foi arquivado fora da pasta pública. Os links antigos levam ao guia ou à conta. A vitrine usa anúncios comuns. Revisar o aviso de comissão ao incluir links de afiliado.

## Portal modular

Use Node 22.13 ou superior. Rode `npm ci` e `npm run build` ao alterar o portal. Os arquivos prontos ficam em `public/` para o Pages servir diretamente. Para validar consultas e permissões com SQLite em memória, use `npm test`.

- Edite a abertura e o guia em `portal/pagina.html`. O gerador `portal/build.mjs` produz a raiz e `/portal/guia` com a mesma base. Ele também junta as folhas de estilo do guia, da conta e do cadastro. Os arquivos CSS gerados são portal.css, acesso.css e cadastro.css.
- `portal/inicio.js` reúne busca, paginação e cartões. `portal/detalhe.js` cuida da ficha e do pedido de propriedade. Os dois usam os módulos de rota e navegação. Os dois arquivos homônimos em public/portal/js são gerados.
- `functions/api/explorar.js` recebe termo, posição e filtro de pedido. A primeira página traz seis casas, total e cadastros manuais aprovados. Cada página seguinte traz até nove casas do guia. O filtro da rota usa POST com os identificadores locais no corpo e não os grava no banco. A consulta antiga continua disponível em /api/guia.
- `servidor/catalogo.js` contém a leitura do guia e da conta. `servidor/sessao.js` reúne sessão e respostas. `servidor/revisao.js` trata a moderação após autenticação no admin. As consultas usam as migrações existentes até 0007.
- Em desenvolvimento, rode o Pages local com D1 de testes. Um servidor de arquivos simples não atende /api. Para a vitrine, rode `node gera-vitrine.cjs --conferir`.

### Desempenho na cópia local

Chrome em 390 × 844, cinco contextos limpos por versão, latência simulada de 100 ms e download de 190.000 bytes/s. Base local com 1.001 registros do guia e um cadastro manual aprovado para teste. O primeiro cartão apareceu em mediana de 1.416 ms antes e 599 ms depois. O teste mede a inserção do link na página, sem aguardar sua foto. Os dados iniciais das consultas caíram de 176.328 para 1.015 bytes antes da compressão. As 1.001 fichas foram percorridas na ordem original. Em escala maior, medir a leitura de JSON das fichas publicadas e o custo de busca por trecho antes de ampliar a base.

## Segurança • 23/12/2026

- `servidor/freio.js`: limite de senha errada do admin e das contas (10 por conta em 15 min) e o aparelho reconhecido, assinado com o `SAL`. Endereço IPv6 conta por bloco /64.
- `servidor/indice.js`: a lista pública fica 5 minutos em memória e no cache da Cloudflare. `/api/explorar` e a lista de `/api/guia` procuram nela. Aprovação no admin pode levar até 5 minutos pra aparecer na busca.
- Migração `0008`: cadastro recusado não prende mais o CNPJ. Aplicar no D1 remoto (`npx wrangler d1 migrations apply hamburguei --remote`) antes de enviar o código.
- A revisão em `/admin/casas` mostra antes e depois e avisa quando troca WhatsApp, cardápio, iFood ou site. O aviso "e-mail não confirmado" é fixo até existir confirmação por e-mail.
- Pendente: limite de fotos por armazenamento, encerrar sessão do admin no servidor e confirmação de e-mail.
