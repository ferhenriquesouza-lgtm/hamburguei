# Composição: página de lançamento do Hamburguei

Tokens: `medidas/tokens.css` (público geral, aparelho médio) + os da marca (`../../marca/tokens.css`) ·
Grade: 12 colunas (desktop) / 4 (celular) · Base: 8px · Moldura: painéis de canto 28px sobre a
"mesa" (papel a 92%: `#E7E1D5`, neutro derivado do Papel do Passaporte, só atrás dos painéis).

Metáfora: **o passaporte** (ficha). Clima: papel claro com luz quente vindo de cima à esquerda (a
luminária do balcão: radial dourado a 10%), páginas pautadas, a capa marinho nas viradas.
Ritmo de clima: 1 claro → 2 escuro → 3 claro → 4 claro (pautado) → 5 escuro → 6 claro → 7 escuro.

## Capítulo 1: Hero com o formulário
- **Estrutura dominante:** frase-pôster + o formulário na coluna do texto; o visual (página de
  passaporte com carimbos) sangrando à direita e invadindo o capítulo 2 (variação "produto
  emergindo" do nível de referência).
- **Eixo:** assimétrico 7/5 no desktop (texto e formulário à esquerda, visual à direita: a exceção
  do portão `eixo`); centro no celular. Porquê: o formulário é a ação e precisa de largura de leitura
  (≤ 66ch); o visual prova sem competir.
- **Colunas (desktop):** texto + formulário 7/12; página de passaporte 5/12, deslocada 48px pra baixo
  e girada −2° (sai do plano).
- **Celular (360px):** cabeçalho 56 → h1 → apoio → formulário (WhatsApp, cidade, botão) → micro
  ("Só avisamos do lançamento.") → página de passaporte (328 px, 3 carimbos), começando dentro da
  dobra (topo < 640).
- **Pesos da dobra:**
  1. a frase do hero: Baloo 2 800, 33px no celular (degrau 3) e 60px a 1440 (acima do mínimo de 56
     do portão), entrelinha 1,05, aperto −0,015em; marinho sobre papel 12,1:1.
  2. o botão do formulário (CTA principal): Vermelho-carimbo, 52px de altura, largura da coluna no
     celular, papel sobre vermelho 4,7:1, único bloco vermelho da dobra.
  3. a página de passaporte com os carimbos (vermelho em área, mas abaixo do botão).
  4. a linha de apoio (17px, marinho a 80%).
- **Rota do olhar:** entra na frase (maior contraste e tamanho) → desce pela apoio → cai nos dois
  campos → termina no botão vermelho; no desktop, o olho volta pra direita e vê os carimbos
  (prova), que apontam de volta pro formulário pela inclinação (−2°).
- **CTA:** o botão do formulário, `data-cta="principal"`, 52px, no celular a 20px da margem e
  inteiro dentro de 640px; texto "Entra na lista de espera". Redutor de risco embaixo, 14px.
- **Movimento:** nenhum na entrada (o texto aparece no primeiro quadro). Ao enviar, o carimbo de
  fundador bate (animação `carimbar` da marca, 0,7 s, uma vez).
- **Imagem:** a página de passaporte com 4 carimbos (3 no celular), PNG gerados do `carimbo.js` da
  marca (não é foto; é o produto). Proporção 5:4. O que prova: que a coleção existe e tem cara.

## Costura 1 → 2
- **Tipo:** elemento que atravessa + sobreposição.
- **Como:** a página de passaporte do hero desce 64px por cima da borda do painel marinho do
  capítulo 2 (`margin-bottom: -64px` no visual; o painel 2 tem `padding-top` de 64 + 48).
- **Por quê:** o carimbo é a resposta da pergunta que o hero deixa ("como é esse carimbo?") e o olho
  segue o objeto pra dentro da seção escura.

## Capítulo 2: O seu carimbo, agora (demonstração)
- **Estrutura dominante:** produto sangrando: o carimbo gerado ao vivo, numa página de papel sobre
  a capa marinho; texto 5/12 à esquerda, a página de papel 7/12 à direita.
- **Eixo:** texto à esquerda + visual à direita (exceção); no celular, centro.
- **Colunas:** 5/12 texto (título "Faz o seu carimbo agora", um campo "Sua cidade" e o botão
  "Carimbar"), 7/12 a página de papel com o carimbo de 300px (240 no celular).
- **Pesos:** 1. o carimbo batendo (vermelho sobre papel, 300px); 2. o botão "Carimbar" (contorno,
  não disputa com o principal); 3. o título.
- **Rota:** título → campo → botão → o carimbo bate na página à direita (causa e efeito).
- **CTA:** secundário "Carimbar" (`data-cta`); abaixo do carimbo, a ponte "Quer o de verdade?
  Entra na lista" (link pro formulário, 44px de alvo).
- **Movimento:** `carimbar` (0,7 s, `cubic-bezier(.2,.7,.2,1)`), uma vez a cada clique; com
  `prefers-reduced-motion` o carimbo aparece sem animação.
- **Imagem:** SVG inline do carimbo (300×300), gerado por `carimbo.js`; a página de papel com
  pautas (CSS). Prova por demonstração: a pessoa vê o produto funcionando com a cidade dela.

## Costura 2 → 3
- **Tipo:** pergunta-ponte + forma da metáfora.
- **Como:** a última linha do capítulo 2 é "E como eu ganho o de verdade?"; o título do 3 responde:
  "Em três carimbos". A borda de baixo do painel marinho tem o canto de 28px e sombra nível 3, como
  a capa do passaporte fechando sobre a página seguinte.
- **Por quê:** a demonstração cria a vontade; o capítulo 3 tira o esforço do caminho.

## Capítulo 3: Como funciona (em três carimbos)
- **Estrutura dominante:** escada: três carimbos descendo em diagonal numa página de passaporte
  longa (cada um uma coluna à direita e 48px abaixo do anterior), com uma linha de texto ao lado
  de cada um. Nunca três ícones em fila.
- **Eixo:** diagonal no desktop; no celular, lista com o trilho (a pauta) à esquerda e o carimbo de
  120px em cada passo.
- **Colunas:** passos em 4/12 cada, começando nas colunas 1, 5 e 9; a página de passaporte ocupa
  12/12 (painel de papel pautado).
- **Pesos:** 1. o terceiro carimbo ("CARIMBO", o resultado, 220px; os outros 180 e 200); 2. o título;
  3. as três linhas de texto (≤ 12 palavras cada).
- **Rota:** título → passo 1 → desce em Z até o 3 → link "Entra na lista" embaixo do 3.
- **CTA:** link-botão secundário pro formulário.
- **Movimento:** os três carimbos entram com 100ms de diferença (stagger de 300ms no total), uma
  vez, só `transform`/`opacity`; com reduce, aparecem prontos.
- **Imagem:** 3 PNG do `carimbo.js` (PASSO 1 VISITA, PASSO 2 CHECK-IN, PASSO 3 CARIMBO).

## Costura 3 → 4
- **Tipo:** fio condutor + pergunta-ponte.
- **Como:** as pautas da página do capítulo 3 continuam pela página do capítulo 4 (mesmo fundo
  pautado, sem troca de cor); a última linha do 3 pergunta "E depois do carimbo?" e o título do 4
  responde "Depois vem o jogo".
- **Por quê:** são a mesma página do passaporte; o jogo é a continuação natural da coleção.

## Capítulo 4: O jogo (ranking e clube)
- **Estrutura dominante:** bento com hierarquia: 1 card grande (o ranking da cidade, 7/12) + 2
  cards menores empilhados (o carimbo de fundador, 5/12 em cima; o clube com a etiqueta dourada,
  5/12 embaixo). O maior é o mais importante: o ranking é o jogo.
- **Eixo:** centro (grupo de cards centrado; conteúdo de cada card centralizado).
- **Colunas:** 7/12 + 5/12 (em duas linhas na direita). Celular: coluna única na ordem ranking →
  fundador → clube.
- **Pesos:** 1. o card do ranking (papel, sombra nível 2, posição 1 no disco dourado); 2. o carimbo
  de fundador (vermelho); 3. a etiqueta "Clube" dourada; 4. o CTA principal repetido embaixo dos
  cards (vermelho, centrado).
- **Rota:** título → ranking (o nome "Você" na 1ª posição) → fundador → clube → botão.
- **CTA:** principal repetido ("Entra na lista de espera", `data-cta`), 52px, centrado. Com isso o
  CTA volta a cada ~1,5 tela no celular (hero, 2, 3, 4, 5, 7).
- **Movimento:** nenhum.
- **Imagem:** card do ranking (HTML), PNG do carimbo de fundador (240px), etiqueta dourada.

## Costura 4 → 5
- **Tipo:** sobreposição com a forma da metáfora (a capa).
- **Como:** o painel marinho do capítulo 5 sobe 32px por cima da página do 4, com canto de 28px e
  sombra nível 3: a capa do passaporte fechando. Respiro 3× (é a virada: outro público).
- **Por quê:** muda de leitor (quem visita → quem tem hamburgueria) e o clima muda com ele.

## Capítulo 5: Tem uma hamburgueria?
- **Estrutura dominante:** texto à esquerda (5/12) + card à direita (7/12): a placa do QR Code do
  balcão (a mesma do manual da marca) como peça visual, com o carimbo "PARCEIRA" da casa.
- **Eixo:** texto à esquerda + visual à direita (exceção); no celular, centro.
- **Colunas:** 5/12 texto (título "Tem uma hamburgueria? Entrar é grátis.", três linhas do que a
  casa ganha: o carimbo dela, a placa do QR Code, a página no guia) + o formulário da casa (nome da
  hamburgueria, WhatsApp, cidade) com o botão secundário "Cadastra a sua hamburgueria"; 7/12 a placa.
- **Pesos:** 1. a placa com o carimbo (papel sobre marinho); 2. o botão (contorno em papel, não
  compete com o principal); 3. o título em papel.
- **Rota:** título → as três linhas → o formulário → a placa confirma ("é isso que você ganha").
- **CTA:** secundário `data-cta` ("Cadastra a sua hamburgueria"), 52px.
- **Movimento:** nenhum.
- **Imagem:** a placa do QR Code desenhada em HTML (A6), com o carimbo PARCEIRA em PNG. Vaga de
  foto real do balcão com a placa: prompt em `prompts.md`, reserva = a placa desenhada.

## Costura 5 → 6
- **Tipo:** pergunta-ponte + continuação de cor.
- **Como:** o painel marinho termina com "Ficou com alguma dúvida? Normal. A gente também teria."
  e o capítulo 6 abre em papel com as perguntas como conversa; o gradiente do painel 5 escurece pra
  baixo (marinho → marinho a 92%) antes de soltar o papel.
- **Por quê:** a objeção vem logo depois da oferta; a pergunta prepara a resposta.

## Capítulo 6: Perguntas e quem faz
- **Estrutura dominante:** conversa: perguntas e respostas como balões (pergunta à direita em
  papel mais escuro, resposta à esquerda em papel), 4 pares; embaixo, a ficha de quem faz (o
  Fernando, uma frase) como a página de dados do passaporte.
- **Eixo:** centro (a coluna da conversa com 8/12, centrada); a ficha centrada.
- **Colunas:** conversa 8/12 centrada; ficha 6/12 centrada.
- **Pesos:** 1. a primeira resposta ("É grátis…"); 2. a ficha do Fernando; 3. as outras respostas.
- **Rota:** pergunta → resposta, quatro vezes → a ficha (confiança) → rodapé com o formulário.
- **CTA:** nenhum aqui (o rodapé tem o principal); a distância do CTA anterior (cap. 4/5) ao do
  rodapé fica abaixo de 1,5 tela no celular porque a conversa é curta (≤ 90 palavras).
- **Movimento:** nenhum.
- **Imagem:** a ficha do passaporte (HTML) com o espaço marcado pra foto real do Fernando (reserva:
  o símbolo em disco); `prompts.md` diz o que pedir pra foto (é foto real, não gerada).

## Costura 6 → 7
- **Tipo:** sobreposição (a capa de trás do passaporte).
- **Como:** o rodapé marinho sobe 32px por cima da página do 6, canto 28px, sombra nível 3; dentro
  dele a última chamada é o formulário compacto.
- **Por quê:** quem chegou aqui leu tudo: a decisão fica ao alcance do polegar sem subir.

## Capítulo 7: Chamada final e rodapé
- **Estrutura dominante:** frase-pôster curta ("Garante o carimbo nº 1.") + o formulário compacto +
  o canhoto (o prático e o legal).
- **Eixo:** centro.
- **Pesos:** 1. o botão (CTA principal, `data-cta`); 2. a frase; 3. o prático.
- **CTA:** principal, 52px, centrado, acima da dobra do rodapé no celular.

## Cabeçalho
- **Comportamento no celular:** estático e curto (56px), rola junto; depois que o formulário do
  hero sai da tela, uma **barra inferior fixa** de 64px com o botão "Entra na lista de espera" (área
  do polegar, Fitts), que some quando um formulário está visível. `padding-bottom` no body quando a
  barra está ativa. Porquê: página de cadastro de uma tela só; o CTA precisa voltar sem roubar
  leitura no topo.
- **Comportamento no desktop:** estático, 64px.
- **O que ele mostra:** a marca (símbolo + nome, 24px) e um botão secundário "Entrar na lista"
  (contorno, 44px) que rola até o formulário. Sem menu: cada link é uma saída do funil.

## Rodapé
- **Forma da metáfora:** o canhoto do bilhete / a última página do passaporte: capa marinho, a
  chamada e o formulário em cima, uma linha picotada (borda tracejada de 1px a 25%) separando o
  prático do legal.
- **Camada 1, última chamada:** "Garante o carimbo nº 1." + formulário (WhatsApp, cidade, botão).
- **Camada 2, o prático:** Instagram @guiahamburguei (link), "Andradina, SP", "Tem uma hamburgueria?
  Cadastra aqui" (link pro capítulo 5).
- **Camada 3, o legal:** "Seus dados só servem pra avisar do lançamento. Nada de spam." + link
  "Privacidade" (bloco curto no fim da página) + "Hamburguei, 2026" no menor peso.
- **Costura com o último capítulo:** sobreposição (acima).

## Efeitos
- **Carimbo batendo** (capítulo 2 e no envio do formulário): `transform` + `opacity`, 0,7 s, uma vez
  por clique; reduce → sem animação. É da marca (`tokens.css`).
- **Escada entrando** (capítulo 3): `transform`/`opacity` com stagger de 100ms via
  `IntersectionObserver`, uma vez; reduce → pronto.
- Sem canvas, sem 3D, sem parallax. Orçamento de JS: `carimbo.js` (3 KB) + `site.js` (≤ 6 KB).
- **Luz e matéria sem imagem:** radial dourado a 10% no topo esquerdo dos painéis claros; pautas
  (`repeating-linear-gradient` 1px a cada 9px, marinho a 4,5%) nas páginas; nos painéis marinho,
  radial dourado a 14% vindo de cima (a luz na capa). Sem grão (a marca não usa).
- **Profundidade:** sombras em 3 camadas, cinza-quente sem cor (`--sombra-1/2/3`), nos cards, na
  página do hero e nos painéis que sobem; o CTA com relevo de tinta (brilho interno fino no topo,
  borda inferior mais escura, sombra curta da própria cor a 35%). A marca proibia "sombra e degradê"
  como estilo (neon, roxo, vidro); a regra ganhou a precisão no guia em 2026-12-19: luz radial suave
  e sombra de papel sem cor podem, pra dar matéria.
