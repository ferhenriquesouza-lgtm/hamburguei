# Ficha: vitrine de equipamentos do Hamburguei (hamburguei.com.br/equipamentos/)

Escrita em 2026-12-21 a partir do pedido do Fernando ("monetizar o Hamburguei com produtos pra hamburgueria
no Mercado Livre, com links de produtos recomendados"), da `../../../ideia.md` e do tom de voz aprovado
(`../../../marca/tom-de-voz.md`). A marca manda em logo, cores, fontes e tom (`../../../marca/design-guide.md`);
o chicote decide história, composição e medidas. Mesmo sistema da página de lançamento (`../../public/css/site.css`).

## A história
- **O que é, numa frase:** a lista do equipamento que vale o dinheiro pra fazer hambúrguer, da carne moída até
  a bag de entrega, com o que olhar antes de comprar e o link do anúncio no Mercado Livre. Cada compra pelo
  link paga uma comissão de afiliado pro Hamburguei.
- **Para quem:** primeiro, dono de hamburgueria ou quem vai abrir uma (25 a 50 anos), montando ou trocando a
  cozinha; celular Android intermediário; chega pelos grupos de donos de hamburgueria no WhatsApp, pelo
  Instagram @guiahamburguei e pelo Google ("chapa pra hamburgueria", "prensa de smash"). Pressa média.
  Desconfiança alta: já comprou equipamento que não aguentou e sabe que lista de afiliado indica qualquer
  coisa. Segundo público: quem faz hambúrguer em casa (18 a 40), que chega pelo Instagram.
- **O que a pessoa ganha (resultado):** compra uma vez só, porque sabe o número que decide cada compra
  (espessura da chapa, boca do moedor, inox da prensa) e o que costuma dar errado, antes de pagar.
- **Ação que conta como venda:** o clique em "Ver no Mercado Livre" de um item (`data-cta="produto"`), que
  passa por `/ir/<produto>`, conta o clique e leva ao anúncio pelo link de afiliado. No hero, o CTA principal
  leva até a lista ("Ver o que comprar", `data-cta="principal"`).
- **Prova real que existe:** nenhuma métrica. A prova é o critério à vista (o número que decide e o "olha"
  de cada item, tirados dos anúncios conferidos em 2026-12-21), a faixa de preço com a data e quem escolhe:
  o Fernando, dono de hamburgueria em Andradina, SP. **Antes de ir ao ar, o Fernando confere a lista e tira o
  que ele não colocaria na cozinha dele** (é o que sustenta "quem indica é quem usa").
- **Maior objeção:** "é propaganda disfarçada: indicam o que paga mais". Respostas: o link de afiliado está
  dito no topo, antes de qualquer link; marca nenhuma paga pra entrar; a comissão é do Mercado Livre e o preço
  é o mesmo; cada item diz o que olhar, e isso vale até se a pessoa comprar em outro lugar.
- **Referências (gosta / odeia):** a página de lançamento do próprio site (100/100, a marca aplicada) e o
  jeito de escrever aprovado no protótipo (`../../../prototipo/chicote/copy/revisao-de-copy.md`: conversa,
  "a gente", título que parece fala). Odeia o que a lista de vícios da marca proíbe e "cara de IA".
- **Stack e onde roda:** HTML + CSS + o mínimo de JS em `../../public/equipamentos/`, gerado de
  `../../vitrine/produtos.json` por `../../gera-vitrine.cjs`. Clique em Pages Functions (`../../functions/ir/`)
  com o D1 (tabela `cliques`). Cloudflare Pages, como o resto do site. Vai ao ar só com 100 e o ok do Fernando.
- **Skills combinadas:** /brandbook (a marca pronta), copy-that-sells e humanizer (revisão do texto, regra do
  Fernando), buscar-web-ratoeira (o Mercado Livre barra a VPS: os anúncios vieram da busca na web).

## Frase do hero
1. **(escolhida) "Equipa a cozinha sem comprar duas vezes."** 7 palavras, 40 caracteres.
2. "O que vale comprar pra fazer hambúrguer." (41 caracteres)
3. "Da carne moída à bag de entrega, o que vale comprar." (52 caracteres)

Por que a 1: específica (loja quer que você compre de novo; quem promete "sem comprar duas vezes" é quem
indica, não quem vende); curta (7 palavras, 3 linhas a 360px em 33px, `medidas/medidas.md`); concreta
(cozinha); do cliente (o dinheiro dele, a dor de comprar errado); sem jargão. A 2 vira o `title` da página
(é o que se busca no Google); a 3 virou a linha de apoio, com quem escolhe.

Linha de apoio: "É a lista de quem tem hamburgueria, da carne moída até a bag de entrega." Embaixo do botão, o
aviso de afiliado (CONAR, guia de 2026: identificação ostensiva e antes do link): "Link de afiliado: a gente
ganha uma comissão e você paga o mesmo."

## Parâmetros
- Perfil de público: `b2b` (quem compra é o dono, pro negócio: lê ficha técnica, compara número; o texto de
  cada parada precisa de até 110 palavras pra caber três etiquetas com o "olha" de cada uma)
- Aparelho: `medio`
- Tipo de página: `venda-direta` (a compra acontece no Mercado Livre, um clique depois)
- Nicho regulado? Não. Publicidade de afiliado segue o Guia de Marketing por Influenciadores do CONAR
  (edição de 13/05/2026, em vigor desde 01/06/2026: link de afiliado é publicidade e se identifica de forma
  ostensiva) e as regras do programa de afiliados do Mercado Livre.

## Roteiro
| # | Capítulo | Função | Pergunta do visitante | Termo da equação de valor | Ação |
|---|---|---|---|---|---|
| 1 | Hero com o mapa da rota | fisgar e mostrar o caminho | "Isso é pra mim? O que tem aqui?" | resultado (comprar uma vez) e esforço ↓ (o mapa leva direto à parada) | "Ver o que comprar" (principal) |
| 2 | E por que confiar numa lista com link? | desarmar a desconfiança | "É propaganda? Quem escolheu?" | chance ↑ (regra à vista, comissão dita) | — |
| 3 a 8 | As seis paradas (carne, chapa, smash, batata, montagem, entrega) | ofertar, uma pergunta por parada | "Que moedor? Que chapa? Que prensa?…" | chance ↑ (o número que decide e o "olha") e tempo ↓ (o link vai direto ao anúncio) | "Ver no Mercado Livre" em cada etiqueta |
| 9 | Faz hambúrguer em casa? | ofertar pro segundo público | "E quem não tem hamburgueria?" | esforço ↓ (três itens, o resto é o mesmo) | "Ver no Mercado Livre" |
| 10 | Perguntas de quem já comprou errado | desarmar o resto | "O preço muda? E se der problema?" | chance ↑ | link pro Instagram |
| 11 | A contracapa (rodapé) | levar pro Hamburguei | "E o guia?" | resultado (o carimbo nº 1) | "Entra na lista de espera" |

As seis paradas são um capítulo só (a rota), dividido em seis `article` porque cada uma responde a uma
pergunta diferente e tem o seu próprio orçamento de palavras.

## Metáfora
- 10 coisas reais do nicho (equipamento de hamburgueria, dentro do mundo do passaporte): etiqueta de bagagem
  com furo e cordão, a mala, o mapa de rota com as cidades ligadas por pontinhos, o carimbo de cada parada, a
  esteira de bagagem, a chapa, a prensa, a espátula, a bisnaga, a bag de entrega.
- **Metáfora escolhida: a rota do hambúrguer na cozinha**, uma viagem com seis paradas (da carne moída à
  bag de entrega), e cada equipamento é **uma etiqueta de bagagem** pendurada na parada dele. É o mundo do
  passaporte da página de lançamento (mesma marca, mesma família de peças) e um dono de hamburgueria lê em
  1 segundo: é a ordem em que o hambúrguer anda na cozinha dele.
- **Card → etiqueta de bagagem:** papel da folha, cantos de cima chanfrados, furo com reforço e o cordão
  subindo até o varal da parada. O número grande é o que decide a compra ("boca 10", "5 mm", "inox 304"),
  como o peso escrito na etiqueta da mala.
- **Divisor → a rota:** o pontilhado do mapa continua de uma parada pra outra (fio condutor), e o carimbo de
  cada parada é o marco no caminho.
- **Número → o número da etiqueta** (a medida que decide) e o número da parada dentro do carimbo.
- **Passo a passo → a rota no mapa do hero**: seis carimbos ligados por um pontilhado curvo, como o mapa de
  rotas da revista de bordo; cada carimbo é um link pra parada.
- **Botão → o botão da marca** (Vermelho-carimbo, relevo de tinta), "Ver no Mercado Livre": diz pra onde vai.
