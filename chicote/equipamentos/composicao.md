# Composição: vitrine de equipamentos (hamburguei.com.br/equipamentos/)

Tokens: os do `../../public/css/site.css` (corpo 17, escala 1,25: 13 · 14 · 17 · 21 · 27 · 33 · 42 · 52 · 65), que
cumprem o perfil `b2b` de `medidas/` (corpo mínimo 16, rótulo 13, alvo 44, contraste 4,5). Grade de 12 colunas,
base 8px, margem `clamp(20px, 5vw, 40px)`, conteúdo de 1200px. O estilo novo mora em
`../../public/css/equipamentos.css`.

**Metáfora:** a rota do hambúrguer na cozinha, seis paradas, e cada equipamento é uma etiqueta de bagagem
pendurada na parada dele (`ficha.md`). Mesma família de peças da página de lançamento: o passaporte, o carimbo,
a página pautada, a capa marinho.

## Capítulo 1: o mapa da rota (hero)
- **Estrutura dominante:** texto + objeto (o mapa de rotas numa página do passaporte), como o mapa da revista de bordo.
- **Eixo:** celular, centro (um só fluxo: título → apoio → botão → aviso → mapa). Desktop, 6/6: texto à esquerda,
  mapa à direita, porque o mapa também é o índice da página e o olho volta a ele depois de ler a promessa.
- **Celular (360px):** título de 33px em 3 linhas (medidas: até 41px cabem 3 linhas; 33 é o degrau do site),
  apoio de 17px em 2 linhas, botão de 52px com 100% até 360px, aviso de afiliado de 14px, e o mapa embaixo
  (600 × 760, carimbos de 30% = 96px, alvo bem acima de 44). O botão termina perto de 340px na dobra de 640.
- **Pesos da dobra:** 1 = o título (Baloo 800, marinho sobre papel, 12,1:1); 2 = o botão "Ver o que comprar"
  (o único bloco vermelho da dobra, 52px); 3 = o mapa. Rota do olhar: título → botão → mapa (Z no desktop).
- **CTA:** "Ver o que comprar" leva à parada 1 (`data-cta="principal"`). Embaixo, uma linha: "Link de afiliado: a
  gente ganha uma comissão e você paga o mesmo." É a identificação que o CONAR pede (ostensiva, antes de qualquer
  link de afiliado) e é a voz "sem letra miúda" da marca.
- **Movimento:** o pontilhado anda da parada 1 à 6 (1,6 s) e os carimbos batem um por um (0,7 s cada, 0,2 s entre
  eles), uma vez. Função: mostrar a ordem da rota (causa e efeito). Some com `prefers-reduced-motion`.
- **Imagem:** o mapa desenhado com as peças da marca (página pautada, carimbos do `carimbo.js`), sem foto.

## Costura 1 → 2
- **Tipo:** sobreposição. O mapa desce 56px (celular) e 88px (desktop) por cima do painel azul da declaração, como
  a página de dados sobe sobre a capa na página de lançamento. O painel de baixo ganha esse tanto de respiro em cima.

## Capítulo 2: e por que confiar numa lista com link?
- **Estrutura dominante:** declaração em duas cores sobre painel de cor forte, uma vez na página (nível de
  referência). Painel marinho, coluna de 820px, centro.
- **Pesos:** 1 = a pergunta em papel cheio, a resposta em papel a 58% (texto grande, 4,5:1); 2 = a frase da
  comissão (21px, papel a 86%); 3 = a assinatura do Fernando em dourado sobre marinho (6,3:1).
- **Por quê:** é a desconfiança número um de quem chega por um link de afiliado. Responder antes da lista vale mais
  que qualquer etiqueta.

## Costura 2 → 3
- **Tipo:** elemento que atravessa. O carimbo "lista conferida por quem usa, dez 2026" (150px no celular, 240px no
  desktop) atravessa a borda de baixo do painel azul e cai na primeira página da rota, girado. É de onde sai o
  pontilhado da rota.

## Capítulos 3 a 8: as seis paradas
- **Estrutura dominante:** linha com marcos. A rota desce pela esquerda (pontilhado de 13px de passo, o mesmo do
  mapa), cada parada é um carimbo em cima dela, e as etiquetas penduram num varal que sai da rota.
- **Eixo:** desktop, cabeçalho da parada com carimbo de 132px + título; o varal começa na coluna do texto
  (`132 + 32px`) e as etiquetas ocupam o resto em 1,5fr / 1fr / 1fr (três itens) ou 1,4fr / 1fr (dois). Celular,
  carimbo de 80px à esquerda do título, etiquetas empilhadas na largura toda, com a rota passando por trás delas.
- **Hierarquia (composição):** o item principal de cada parada (moedor, chapa, prensa, fritadeira, bisnaga, caixa)
  é a etiqueta maior: 1,5× a largura e o número de 52px contra 40px; com a altura, a área passa de 1,6× a das
  outras. As outras penduram em cordões de 40px e 30px e giram de −0,6° a 1,2°, como etiqueta de verdade num varal.
- **Etiqueta (o card):** papel da folha com pauta, os dois cantos de cima chanfrados (21px), furo com reforço e o
  cordão até o varal; sombra de papel em três camadas por filtro (segue o recorte). Ordem de leitura, centrada:
  o número que decide (Baloo 40 a 52px), o nome (21px), pra quê (17px), "Olha:" (16px), a faixa de preço (21px,
  algarismos tabulares, num campo tracejado) e o botão "Ver no Mercado Livre" (52px, vermelho).
- **Palavras:** até 110 por parada (perfil b2b), conferido pelo `gera-vitrine.cjs` antes de gravar e pela chicotada.
- **Por quê:** cada parada responde a uma pergunta só ("que moedor?", "que chapa?"…), e o número grande é a resposta
  mais curta que existe. O botão em cada etiqueta põe a ação a menos de uma tela de qualquer lugar da lista.

## Costuras entre as paradas
- **Tipo:** fio condutor. As seis paradas são uma folha só (canto arredondado em cima da 1 e embaixo da 6, sem
  vão), e o pontilhado da rota atravessa de uma pra outra. A luz dourada troca de lado a cada parada (8% e 94%),
  pra a folha não ficar com o mesmo ritmo.

## Costura 8 → 9
- **Tipo:** pergunta-ponte e troca de página. "Faz hambúrguer em casa?" abre a página azul do passaporte (outra
  pessoa lendo), com a rota em papel continuando dentro dela.

## Capítulo 9: em casa
- **Estrutura dominante:** a mesma rota, numa página marinho: três etiquetas (chapa de ferro, termômetro de espeto,
  moedor manual) e um link de volta pra parada 3, onde moram a prensa, a espátula e o abafador.
- **Por quê:** é o segundo público (quem chega pelo Instagram); a cor muda pra dizer "agora é com você, que faz em
  casa", sem precisar de mais texto.

## Costura 9 → 10
- **Tipo:** sobreposição. A página de observações (folha pautada, nº 33) fica sobre a mesa, como na página de
  lançamento.

## Capítulo 10: perguntas de quem já comprou errado
- **Estrutura dominante:** conversa (pergunta em pílula, resposta embaixo), coluna de 820px, centro.
- **Por quê:** desarma o resto da desconfiança (quem montou, preço que muda, problema na compra) e abre a porta pra
  comunidade indicar equipamento (Instagram).

## Cabeçalho
- **Comportamento:** estático, como na página de lançamento: a marca (volta pro início) e "Entra na lista"
  (contorno), que leva à lista de espera. O CTA principal da página é o botão do hero; o do cabeçalho é a porta
  pro Hamburguei, pra quem chegou pela vitrine e ainda não conhece o guia.

## Rodapé
- **Forma da metáfora:** a contracapa do passaporte (marinho com o fio de ondas e a faixa de leitura).
- **Camada 1, última chamada:** "E o hambúrguer que vale a viagem?" e o botão "Entra na lista de espera".
- **Camada 2, o prático:** Instagram, Andradina, SP, e "Tem uma hamburgueria? Cadastra aqui".
- **Camada 3, o legal:** o aviso de afiliado completo, que o preço, o estoque e a entrega são do anúncio, o que se
  conta no clique (o produto e de onde veio, nada da pessoa) e a data da conferência.

## Efeitos
- Pontilhado andando e carimbos batendo (hero), uma vez, com `prefers-reduced-motion` e sem rodar pra robô
  (`navigator.webdriver`), como na página de lançamento.
- Etiquetas giradas e penduradas por CSS; sombra por `filter: drop-shadow` (três camadas) porque o recorte da
  etiqueta corta `box-shadow`.
