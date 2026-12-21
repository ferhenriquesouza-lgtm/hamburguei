# Composição: página de lançamento do Hamburguei (versão 2, 2026-12-20)

A versão 1 (2026-12-19, no histórico do repositório) mediu 100, mas o Fernando achou "muito simples": o
carimbo aparecia em quase toda seção, não havia foto e a tela grande sobrava vazia. A versão 2 mostra
**o passaporte inteiro**, não só o carimbo: a capa (azul com o fio de segurança dourado), a página de
dados (o formulário, com a faixa de leitura no pé), as páginas de visto (o passo a passo), o painel de
embarque (o ranking), o cartão de embarque (a hamburgueria) e a contracapa (o rodapé). Proposta aprovada
em direção pelo Fernando ("está melhorando", 2026-12-20): `../../marca/proposta-visual/`.

Tokens: `site.css` (`:root`), que segue `medidas/tokens.css` (público geral, aparelho médio). A grade é a
de 12 colunas do `medidas.md`; margem `clamp(20px, 5vw, 40px)`; conteúdo de 1200px.

## Capítulo 1: a capa e a página de dados (hero)
- **Função:** fisgar e já colher. **Pergunta:** "Isso é pra mim? Como eu entro?"
- **Celular:** a capa é o fundo do topo do painel (marinho + `fio-rosa.svg` + o símbolo dourado a 35% no
  canto); o título (33px, 3 linhas a 360px, `medidas.md`) e o apoio moram nela, em papel. A página de dados
  (o formulário) sai de baixo da capa, subindo 40px por cima dela. Porquê: o botão principal termina em
  602px, dentro da dobra de 640px (portão `cta-360`), e a primeira tela já tem a peça visual (a capa).
- **Desktop:** 6/6. Esquerda: título a 74px (4 linhas curtas; o nível de referência pede 56 a 96px, e o
  `medidas.md` dava 51px pra 2 linhas: a frase tem 6 palavras e vira capa de revista), apoio a 21px e a
  página de dados com os dois campos lado a lado (Hick: 2 campos, 1 botão). Direita: o passaporte em 3D,
  capa girada −6° e aberta 16° na lombada (perspectiva de 1600px), a página de dentro a +6° com 3 carimbos
  que batem um por um (0,5 s, 1,1 s e 1,7 s; a animação da marca, 0,7 s cada).
- **Pesos:** 1 = o título; 2 = o botão "Entra na lista de espera" (52px, vermelho, o único bloco cheio de
  ação na dobra); 3 = o passaporte. Rota do olhar: título → passaporte → botão (Z).
- **Faixa da página de dados:** duas linhas de leitura de passaporte em Barlow Condensed 17px (a letra do
  carimbo, proposta de 2026-12-20), por CSS, fora do leitor de tela e da contagem de palavras.

## Costura 1 → 2
O fio de segurança da capa continua no painel da história (as ondas douradas do `fio-ondas.svg`): a capa
abre e a gente está dentro do passaporte.

## Capítulo 2: a história ("Quem acha é quem come")
- **Função:** dizer por que confiar no ranking. **Pergunta:** "Mais um guia? Quem decide o que é bom?"
- Painel marinho, eixo central, coluna estreita (820px). A declaração da marca, uma vez na página: Baloo
  62px, duas cores (papel inteiro e papel a 58%, contraste 4,5:1 pra texto grande), depois 2 frases a 21px
  e a assinatura do Fernando em dourado. Peso 1 = a declaração.
- Porquê: é a história aprovada em `../../marca/tom-de-voz.md`; o nível de referência pede uma declaração
  grande sobre painel de cor forte, uma vez por página.

## Costura 2 → 3
O carimbo de fundador (240px no desktop, 150px no celular) atravessa a borda de baixo da história e cai
na página do passaporte aberto (−110px), girado −10°.

## Capítulo 3: em três carimbos (o passaporte aberto)
- **Função:** explicar e provar por demonstração. **Pergunta:** "Como funciona? Funciona mesmo?"
- Um livro aberto, centrado (1080px), duas páginas de 6 colunas com a dobra no meio (sombra de 60px no
  vinco). Esquerda: os 3 vistos (carimbo de 132px + título 21px + uma linha), que batem quando o livro
  aparece (0, 0,35 s e 0,7 s). Direita, centrada: "Faz o seu carimbo agora", o campo da cidade, o botão
  "Carimbar" e o carimbo de fundador com a cidade da pessoa (270px). Números das páginas: 14 e 15.
- **Celular:** as páginas empilham, com a dobra virando sombra no topo da segunda.
- Pesos: 1 = o carimbo ao vivo; 2 = os vistos. Porquê: ver o próprio carimbo vale mais que ler sobre ele.

## Costura 3 → 4
Pergunta-ponte no pé da página da direita: "E como eu ganho o de verdade? Entra na lista".

## Capítulo 4: depois vem o jogo (o painel de embarque)
- **Função:** mostrar o depois do carimbo. **Pergunta:** "E aí, o que eu ganho colecionando?"
- Painel marinho. Desktop 4/8: texto, as abas (Andradina, São Paulo, Brasil), o cartão de fundador e o
  botão à esquerda; à direita, o painel de partidas com plaquetas que viram (rotateX, 0,34 s, 22 ms de uma
  pra outra) quando a aba muda. Ouro só na posição 1 (manual da marca). Celular: o painel embaixo, sem a
  coluna de cidades e com plaquetas de 22×32px (cabe em 320px).
- Nota "Ranking de exemplo." embaixo: os nomes não são gente real.
- Pesos: 1 = o painel; 2 = o botão.

## Costura 4 → 5
O cartão de embarque sobe 96px por cima do painel azul (o painel de baixo tem `overflow: visible`), com o
furo do picote de cima na cor do painel de trás.

## Capítulo 5: tem uma hamburgueria? (o cartão de embarque)
- **Função:** ofertar pro segundo público. **Pergunta:** "E a minha casa?"
- Um cartão de embarque centrado (1080px): o corpo à esquerda (título, uma frase, 3 campos lado a lado a
  partir de 700px, botão vermelho) e o canhoto de 330px à direita, separado pelo picote tracejado com os
  dois furos: o carimbo de parceira num disco de papel e os 4 campos do bilhete (carimbo da casa, placa do
  QR Code, página no guia: grátis; aparecer mais: opcional). Celular: o canhoto embaixo.
- Porquê: o bilhete responde "quanto custa" em 4 linhas, sem parágrafo.

## Costura 5 → 6
Pergunta-ponte: "Ficou com alguma dúvida? Normal. A gente também teria."

## Capítulo 6: perguntas de quem desconfia (a página de observações)
- **Função:** desarmar a objeção. **Pergunta:** "E se for furada? Quem é você?"
- Uma página de passaporte (pautada, página 32) sobre a mesa, centrada (820px), com as 4 perguntas em
  conversa e a ficha do Fernando com a moldura de foto 3×4 (o símbolo, até chegar a foto dele).

## Capítulo 7: a contracapa (chamada final e rodapé)
- Painel marinho com o fio de ondas: "Garante o carimbo nº 1." (Baloo 52px), o formulário compacto, o
  canhoto (Instagram, cidade, link pras hamburguerias, privacidade) e a faixa de leitura do passaporte
  em papel a 62% no pé.

## Cabeçalho
Estático, 56px no celular e 64px no desktop: a marca e um botão secundário ("Entrar na lista") que leva
pro formulário do topo. No celular, quando nenhum formulário está na tela, a barra do polegar traz o botão
principal (88px de altura com a área segura).

## Rodapé
É o capítulo 7: a contracapa do passaporte, com a última chamada, o prático e o legal.

## Efeitos e movimento
- 3D: a capa aberta na lombada (perspectiva 1600px) e as plaquetas do painel (perspectiva 320px).
- Fio de segurança: `fio-rosa.svg` e `fio-ondas.svg` (gerados por `gera-fio.cjs`, ~20 KB cada comprimidos).
- Movimento com função: a capa abre (1,1 s) e os carimbos batem uma vez ao abrir a página (confirmam a
  ideia do carimbo); os vistos batem quando o livro aparece; as plaquetas viram ao trocar a aba. Nada
  infinito, e tudo some com `prefers-reduced-motion`.
- Sem foto de comida: a marca proíbe foto de banco e comida feita por IA; as fotos reais estão pedidas ao
  Fernando (`prompts.md`) e entram na página de dentro do passaporte quando chegarem.

## Versão 2.1: identidade 02 (2026-12-21)
A identidade 02 ("Check-in", `../../marca/identidade-02/`) troca o símbolo (o hambúrguer com o sinal de
check-in, também no H do nome), desenha a capa em SVG (`img/capa.svg` no desktop, `img/capa-pequena.svg`
na tela pequena), redesenha os carimbos e passa as fontes pra dentro do site (`css/fontes.css`, licença
OFL em `fontes/`). Capítulos, costuras e porquês continuam os de cima.
- **Celular (ajuste de 2026-12-21):** o formulário vem antes do passaporte (`.passaporte { order: 2 }`
  abaixo de 900px). Com o passaporte antes, o botão principal caía em 734 a 786px, fora da dobra de
  640px; agora fica em 506 a 558px (portão `cta-360`).
