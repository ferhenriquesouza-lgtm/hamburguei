---
name: Hamburguei · telas da equipe (admin)
colors:
  fundo: "#E7E1D5"        # mesa: atrás dos painéis
  superficie: "#F2EEE5"   # papel do passaporte, com pauta fina
  rebaixo: "#FFFFFF"      # dentro do campo de texto
  folha: "#FBF8F2"        # a página de dentro do passaporte (formulário de entrar)
  capa: "#1C2B4A"         # marinho com o fio de segurança dourado (faixa do topo, tela de entrar)
  capa-funda: "#15213B"   # a lombada da capa
  tinta: "#1C2B4A"
  tinta-2: "rgb(28 43 74 / .78)"
  tinta-3: "rgb(28 43 74 / .45)"  # só placeholder
  tinta-capa: "#F2EEE5"   # texto sobre a capa; apoio a 86%
  linha: "rgb(28 43 74 / .15)"
  linha-forte: "#1C2B4A"
  acao: "#C62F2B"         # vermelho-carimbo: Entrar, Baixar planilha, e a barra de hoje no gráfico
  acao-texto: "#F2EEE5"
  jogo: "#D9A441"         # dourado: o número grande do placar e o símbolo na capa, só sobre marinho
  erro: "#C62F2B"         # borda de 2px do campo errado, sempre com texto
  ok: "não usado ainda"
  alerta: "não usado ainda"
  info: "não usado ainda"
  dark: "não tem: a marca é papel claro (color-scheme: light)"
---

# Design System: telas da equipe do Hamburguei

Partes 1 a 5 descrevem o que o código tem hoje: tokens e componentes em `public/css/site.css` (a marca,
vinda de `../marca/design-guide.md`) e o arranjo do admin em `public/admin/admin.css`. A parte 6 são as
regras daqui pra frente. A parte 7 é a verificação obrigatória.

A página de lançamento (`public/index.html`) é da /chicote (ficha, medidas e composição em `chicote/`).
Este arquivo vale pras telas que a equipe usa: hoje, o admin da lista de espera (`/admin`), versão 2 de
2026-12-20 (a proposta visual aprovada em direção pelo Fernando: `../marca/proposta-visual/`).

## 1. Atmosfera

O passaporte: a capa marinho com o fio de segurança dourado em cima, a página pautada embaixo. A capa
guarda o que se lê de longe (o título e o número grande em dourado); a página guarda o trabalho (o
gráfico, a lista, as cidades). Letra redonda: Baloo 2 no título e no número, Nunito no resto, Barlow
Condensed só no carimbo e na faixa de leitura. Quem usa é o Fernando, quase sempre no celular Android.

Travas: nada da marca do Original; sem linha pequena em cima do título e sem rótulo em maiúscula espaçada
(lista de vícios da marca, que vence a moldura padrão da /cara-propria); sem neon, vidro ou degradê
colorido; sem emoji como ícone; o dourado só sobre marinho, nunca como texto no papel.

Temas: só claro. `color-scheme: light` faz o modo escuro do celular não inverter a tela.

## 2. Cores e papéis

Os nomes de verdade estão no `:root` do `site.css`: `--papel`, `--marinho`, `--vermelho`, `--dourado`,
`--mesa`, `--folha`, `--capa-funda`, `--texto-suave`, `--texto-claro`, `--borda`, `--pauta`, `--fio-capa`,
`--fio-ondas`. No admin: `--neutro-8` (marinho a 8%, fundo da etiqueta), `--t-detalhe` e `--pilula`. Um
bloco cheio de vermelho por área de tela; a barra de hoje no gráfico é vermelha com o rótulo "hoje".

## 3. Tipografia

Escala do `site.css` (`--tm2` 13, `--tm1` 14, `--t0` 17, `--t1` 21, `--t2` 27, `--t3` 33, `--t4` 42, `--t6` 65).
Título Baloo 2 800 com ponto final, de 33 a 64px na faixa; o número do placar em Baloo 2 800 de 88 a
150px, dourado, `tabular-nums`. Texto de leitura nunca abaixo de 15px (`--t-detalhe`, fora da escala de
propósito); 13 e 14 só em rótulo, etiqueta e eixo do gráfico.

## 4. Componentes

- Faixa de capa (`.faixa.capa`): marca dourada e Sair (`.botao.secundario.claro.pequeno`) em cima; título,
  hora e Atualizar à esquerda; o placar à direita (número dourado, "cadastros", a quebra pessoas e
  hamburguerias).
- Entrar (`.entrar.capa`): a capa com a marca em dourado e papel (`logo-capa.svg`) e a página de dados (`.entrar-pagina`)
  com o campo, "Mostrar a senha", o botão e a faixa de leitura no pé.
- Botão principal (`.botao.principal`): vermelho, letra papel, 52px, verbo ("Entrar", "Baixar planilha").
- Botão secundário (`.botao.secundario.pequeno`): contorno de 2px, 44px ("Sair", "Chamar").
- Botão de texto (`.botao-texto`, `.claro` sobre a capa): sublinhado, 44px de alvo.
- Campo (`.campo`): rótulo em cima, 52px; errado = borda vermelha de 2px e o aviso em texto.
- Filtro (`.filtro`): pílula com a contagem; apertado = marinho cheio (`aria-pressed`).
- Gráfico por dia (`.grafico`): uma série, barras marinho com ponta de 4px, hoje em vermelho; número só
  em hoje e no dia maior; dica ao passar o dedo ou o mouse (`data-dica`); tabela escondida pra leitor de
  tela; no celular, rótulo só no primeiro dia, no do meio e em hoje.
- Cidades (`.cidades`): nome e número em cima, barra marinho num trilho a 10%. A mesma barra mostra os cliques da
  vitrine.
- Cliques na vitrine (`.vitrine-cliques`, 2026-12-21): embaixo da planilha, separado por um fio; título, uma linha com
  o total dos últimos 30 dias (e quantos produtos ainda estão sem link de afiliado), a barra por produto, uma linha
  "De onde:" e o link "Abrir a vitrine". Antes da tabela `cliques` existir, só a frase de que a vitrine não está no ar.
- Registro (`.registro`): selo reduzido de 56 px (gerado pelo `carimbo.js` com o símbolo e o aro), nº de
  chegada, quem, cidade/telefone/data e Chamar (WhatsApp).
- Etiqueta (`.tipo`): marinho a 8%, 13px, canto 8px.

## 5. Layout

A tela de entrar é a capa sozinha, centrada (460px). Na lista, a faixa de capa ocupa o topo; embaixo, o
corpo pautado: a partir de 900px, 8/4 (o gráfico e o livro de chegada à esquerda; as cidades, a planilha e os
cliques da vitrine à direita, grudados ao rolar só quando a janela tem 1100px de altura ou mais, porque a coluna
passou de 900px). No celular, uma coluna: faixa, gráfico, lista, cidades, planilha, cliques da vitrine.

## 6. Regras daqui pra frente

- **Moldura de toda tela da equipe:** a faixa de capa com o título de ponto final, uma linha de apoio (a
  hora) e os controles no topo da faixa. Sem sobrelinha.
- **Estrutura dominante:**
  - Entrar: a capa do passaporte com a página de dados. Por quê: só existe uma ação, e a tela já diz de
    quem é o documento.
  - Lista de espera: o placar dourado na capa + o livro de chegada (um registro por linha, o mais novo
    em cima, com nº de chegada e o carimbinho). Por quê: o Fernando quer saber quantos são, se está
    crescendo (o gráfico) e chamar quem chegou, nessa ordem.
  - Tela nova não repete a forma da anterior: escrever a estrutura e o porquê aqui antes de montar.
- **Números:** só do banco. Vazio diz que está vazio e o que vai aparecer ali. Nada de número em toda barra.
- **Cartões:** lista é lista (sem cartão por registro); nunca cartão dentro de cartão.
- **Nome de classe:** o admin usa o `site.css`; não reusar nome de peça da página de lançamento (`.livro`,
  `.dados`, `.passaporte`…) pra outra coisa.
- **Dado de fora:** tudo que veio de formulário entra por `textContent`, nunca como HTML; o carimbinho sai
  do `carimbo.js`, que escapa o texto; na planilha, célula que começa com `=`, `+`, `-` ou `@` ganha um
  apóstrofo.
- **Acessibilidade:** alvo de 44px, AA de contraste, foco visível (anel dourado), aviso em `aria-live`,
  gráfico com tabela e rótulo "hoje" (nunca só cor), nada de rolagem lateral a 360px.

## 7. Verificação (toda vez que mexer numa tela)

1. `node <cara-propria>/scripts/varredura.mjs public/admin` sem apontamento.
2. A tela num navegador de verdade a 360, 390 e 1440px, claro e com o celular em modo escuro, com o
   `medir-no-navegador.js` da /cara-propria: sem rolagem lateral, texto pequeno, contraste ruim ou alvo
   pequeno. Dica escondida que alarga a tela também conta (por isso `display: none` fora do toque).
3. Os prints conferidos contra a lista de vícios da marca (`../marca/vicios-de-ia.md`) e a anti-IA da
   /cara-propria; o gráfico, contra os anti-padrões da skill dataviz.
4. Pra testar sem mexer na lista de verdade: `wrangler pages dev public` com um `.dev.vars` (senha de teste,
   fora do git) e o banco local (`wrangler d1 migrations apply hamburguei --local`).
