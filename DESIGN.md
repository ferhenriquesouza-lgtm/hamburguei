---
name: Hamburguei · telas da equipe (admin)
colors:
  fundo: "#E7E1D5"        # mesa: atrás do painel
  superficie: "#F2EEE5"   # papel do passaporte, com pauta fina
  rebaixo: "#FFFFFF"      # dentro do campo de texto
  tinta: "#1C2B4A"        # marinho da capa
  tinta-2: "rgb(28 43 74 / .78)"
  tinta-3: "rgb(28 43 74 / .45)"  # só placeholder
  linha: "rgb(28 43 74 / .15)"
  linha-forte: "#1C2B4A"  # contorno de 2px do botão secundário
  acao: "#C62F2B"         # vermelho-carimbo
  acao-texto: "#F2EEE5"
  erro: "#C62F2B"         # borda de 2px do campo errado, sempre com texto
  ok: "não usado ainda"
  alerta: "não usado ainda"
  info: "não usado ainda"
  dark: "não tem: a marca é papel claro (color-scheme: light)"
---

# Design System: telas da equipe do Hamburguei

Partes 1 a 5 descrevem o que o código tem hoje: os tokens e componentes moram em `public/css/site.css`
(a marca, vinda de `../marca/design-guide.md`) e o arranjo do admin em `public/admin/admin.css`. A parte 6
são as regras daqui pra frente. A parte 7 é a verificação obrigatória.

A página de lançamento (`public/index.html`) é da /chicote (ficha e medidas em `chicote/`). Este arquivo
vale pras telas que a equipe usa: hoje, o admin da lista de espera (`/admin`).

## 1. Atmosfera

Um documento de viagem: a tela é uma página de passaporte (papel com pauta fina) sobre a mesa, tinta
marinho, e o vermelho-carimbo só na ação que conta. Letra redonda: Baloo 2 no título e no número, Nunito
no resto. Quem usa é o Fernando, quase sempre no celular Android, entre um pedido e outro.

Travas: nada da marca do Original; sem linha pequena em cima do título e sem rótulo em maiúscula espaçada
(lista de vícios da marca, que vence a moldura padrão da /cara-propria); sem neon, vidro ou degradê
colorido; sem emoji como ícone.

Temas: só claro. `color-scheme: light` faz o modo escuro do celular não inverter a tela.

## 2. Cores e papéis

Os nomes de verdade estão no `:root` do `site.css`: `--papel`, `--marinho`, `--vermelho`, `--dourado`,
`--mesa`, `--texto-suave`, `--borda`, `--pauta`. No admin: `--neutro-8` (marinho a 8%, fundo da etiqueta),
`--t-detalhe` e `--pilula`. Um bloco cheio de vermelho por tela; dourado só no foco (anel de 3px) e nas
etiquetas de jogo do portal, nunca como texto no papel.

## 3. Tipografia

Escala do `site.css` (`--tm2` 13, `--tm1` 14, `--t0` 17, `--t1` 21, `--t2` 27, `--t3` 33, `--t4` 42, `--t6` 65).
Título Baloo 2 800 com ponto final e tracking −0,015em; número grande Baloo 2 800 a `--t6`, com
`tabular-nums`. Texto de leitura nunca abaixo de 15px (`--t-detalhe`, fora da escala de propósito);
13 e 14 só em rótulo e etiqueta.

## 4. Componentes

- Botão principal (`.botao.principal`): vermelho, letra papel, 52px, verbo ("Entrar", "Baixar planilha").
- Botão secundário (`.botao.secundario.pequeno`): contorno marinho de 2px, 44px ("Sair", "Chamar").
- Botão de texto (`.botao-texto`): sublinhado, 44px de alvo ("Mostrar a senha", "Atualizar").
- Campo (`.campo`): rótulo em cima, 52px, borda da marca; errado = borda vermelha de 2px e o aviso em texto.
- Filtro (`.filtro`): pílula com a contagem; apertado = marinho cheio (`aria-pressed`).
- Etiqueta (`.tipo`): marinho a 8%, 13px, canto 8px.

## 5. Layout

Cabeçalho do site (56px, marca à esquerda, Sair à direita). O conteúdo num `.painel.pagina-longa`. No
admin, a partir de 900px, grade 4/8: placar e cidades à esquerda (grudados ao rolar), o livro de chegada
à direita. No celular, uma coluna: número, planilha, cidades, livro.

## 6. Regras daqui pra frente

- **Moldura de toda tela da equipe:** título com ponto final, uma linha de apoio (a hora da atualização,
  por exemplo), controles na linha do título ou no cabeçalho. Sem sobrelinha.
- **Estrutura dominante:**
  - Entrar: uma coluna estreita com o campo e o botão. Por quê: só existe uma ação.
  - Lista de espera: o livro de chegada (um registro por linha, o mais novo em cima, com o nº de chegada)
    e o número grande ao lado. Por quê: o Fernando quer saber quantos são e chamar quem chegou, nessa ordem.
  - Tela nova não repete a forma da anterior: escrever a estrutura e o porquê aqui antes de montar.
- **Números:** só do banco. Vazio diz que está vazio e o que vai aparecer ali.
- **Cartões:** lista é lista (sem cartão por registro); nunca cartão dentro de cartão.
- **Dado de fora:** tudo que veio de formulário entra por `textContent`, nunca como HTML; na planilha,
  célula que começa com `=`, `+`, `-` ou `@` ganha um apóstrofo.
- **Acessibilidade:** alvo de 44px, AA de contraste, foco visível (anel dourado do site), aviso em
  `aria-live`, nada de rolagem lateral a 360px.

## 7. Verificação (toda vez que mexer numa tela)

1. `node <cara-propria>/scripts/varredura.mjs public/admin` sem apontamento.
2. A tela num navegador de verdade a 360, 390 e 1440px, claro e com o celular em modo escuro, com o
   `medir-no-navegador.js` da /cara-propria: sem rolagem lateral, texto pequeno, contraste ruim ou alvo
   pequeno.
3. Os prints conferidos contra a lista de vícios da marca (`../marca/vicios-de-ia.md`) e a anti-IA da
   /cara-propria.
4. Pra testar sem mexer na lista de verdade: `wrangler pages dev public` com um `.dev.vars` (senha de teste,
   fora do git) e o banco local (`wrangler d1 migrations apply hamburguei --local`).
