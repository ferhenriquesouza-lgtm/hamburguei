# Chicotada · 100/100

`http://127.0.0.1:8766/equipamentos/` · público `b2b` · aparelho `medio`

## Portões medidos: 70.0/70

| Portão | Nota | Medida |
|---|---|---|
| ✓ `cta-360` | 8/8 | a.botao.principal "Ver o que comprar" (data-cta=principal) · topo 283px, base 335px, dobra 640px |
| ✓ `cta-desktop` | 2/2 | a.botao.principal "Ver o que comprar" · base 507px, dobra 900px |
| ✓ `sem-rolagem-lateral` | 3/3 | nenhuma |
| ✓ `contraste` | 7/7 | 525/525 textos passam em 4.5:1 (texto grande: 3:1) · sobre imagem (conferir no print): 8 |
| ✓ `alvos` | 4/4 | 66/66 alvos no celular com ≥ 44px |
| ✓ `fonte` | 4/4 | 102/102 blocos de leitura com ≥ 16px · 0 textos abaixo de 13px |
| ✓ `lcp` | 5/5 | LCP 1.04 s no perfil lento (360px, CPU 4×, 4G ruim) · elemento: h1#titulo |
| ✓ `cls` | 2/2 | CLS 0.000 |
| ✓ `peso` | 3/3 | 497 KB transferidos (orçamento 1200 KB) · JS 1 KB (orçamento 250 KB) |
| ✓ `seo` | 4/4 | ✓ lang="pt-BR" · ✓ title com 52 caracteres · ✓ description com 154 caracteres · ✓ 1 h1 · ✓ og:image ok, viewport ok |
| ✓ `movimento` | 2/2 | nada infinito com prefers-reduced-motion |
| ✓ `atmosfera` | 6/6 | 11/11 capítulos com camada visual (gradiente, luz, textura, foto) |
| ✓ `visual` | 5/5 | 1 fotos/vídeos + 8 efeitos (canvas, 3D, SVG) · tem visual na primeira tela · mínimo: 3 peças visuais, 1 na dobra |
| ✓ `tipografia` | 3/3 | h1 em "Baloo 2" (carregada) · 60px a 1440 (mín. 56) · letter-spacing -0.015em (≤ −0,01) · entrelinha 1.04 (≤ 1,12) |
| ✓ `profundidade` | 5/5 | 30 elementos com sombra em camadas (mín. 3) · CTA com relevo |
| ✓ `eixo` | 4/4 | 22/22 cards e botões centralizados (ou à direita com texto à esquerda) · 0 cards · conteúdo dos cards centralizado |
| ✓ `enxuto` | 3/3 | 10/10 capítulos dentro do orçamento (hero ≤ 35, seção ≤ 110 palavras) · jargão: nenhum |

## Rubrica: 30/30

| Item | Nota | Evidência |
|---|---|---|
| `nivel` | 6/6 | Teste do nível contra a página de lançamento do próprio site (100/100, site/chicote/chicotada/1440-dobra.png). 1) Tipografia: h1 em Baloo 2 800 carregada, 60px a 1440, -0,015em, entrelinha 1,04 (portão tipografia 3/3). 2) Peça visual do hero: o mapa de rotas numa página pautada do passaporte, girada 1,5°, com sombra de nível 3 e os seis carimbos da marca ligados pelo pontilhado, que são também os links das paradas (1440-dobra.png, 360-dobra.png). 3) Um só tratamento: toda imagem da página é carimbo da marca com a mesma tinta falhada do carimbo.js, sem foto de banco misturada. 4) Os cards mostram: cada etiqueta mostra o número que decide a compra em 40 a 52px (boca 10, 5 mm, inox 304), não um ícone (1440-inteira.png). 5) Moldura e detalhe: painéis de 28px sobre a mesa, pílula nos nomes do mapa, cordões de 2px até o varal, pauta a 4,5%, furo com reforço na etiqueta. |
| `hero-frase` | 4/4 | h1 'Equipa a cozinha sem comprar duas vezes.' (7 palavras, 3 linhas a 360px em 33px, 360-dobra.png). Específica: quem vende quer que você compre de novo, quem promete 'sem comprar duas vezes' é quem indica. Concreta: cozinha. Do cliente: o dinheiro dele e a dor de comprar errado. Curta e sem jargão. Os 5 testes em ficha.md. |
| `roteiro` | 3/3 | 11 capítulos com função única (ficha.md, Roteiro): hero, a desconfiança ('E por que confiar numa lista com link?'), seis paradas que respondem cada uma a uma pergunta diferente (que moedor, que chapa, que prensa, que fritadeira, que bisnaga, que caixa), em casa (segundo público), perguntas e contracapa. CTA: cada etiqueta tem 'Ver no Mercado Livre', então há botão em toda tela da lista no celular (360-inteira.png). O total de 874 palavras passa do aviso de ~770 porque a página é um catálogo de 19 itens; cada parada ficou dentro das 110 (gera-vitrine.cjs confere antes de gravar). |
| `metafora` | 4/4 | Metáfora escrita em ficha.md: a rota do hambúrguer na cozinha, seis paradas, e cada equipamento é uma etiqueta de bagagem. Card = etiqueta (cantos chanfrados, furo com reforço, cordão até o varal: .etq e .etiqueta::before); divisor = o pontilhado da rota (.parada-grade::before) que continua de uma parada pra outra; número = o número da etiqueta (.etq-numero); passo a passo = o mapa de rotas do hero; botão = o botão da marca. Composição com hierarquia (16-composicoes, linha com marcos): a etiqueta principal tem 1,5× a largura e número de 52px contra 40px; as outras penduram em cordões de 30 e 40px e giram até 7° no eixo do cordão. Nenhum passo 1-2-3 em fila de ícones. |
| `composicao` | 3/3 | composicao.md com eixo, colunas, pesos e porquê com número em cada capítulo: hero 6/6 com pesos título (12,1:1) > botão (52px, único vermelho da dobra) > mapa; varal em 1,5fr/1fr/1fr depois de 132 + 32px; carimbos de 30% e 25% com a conta da posição (x − 90) ÷ 600. Um peso 1 por dobra. Medidas dos tokens do site.css, que cumprem o perfil b2b de medidas/medidas.md. |
| `costuras` | 3/3 | Toda transição tem costura escrita em composicao.md: 1→2 sobreposição (o mapa desce 56/88px sobre o painel azul); 2→3 elemento que atravessa (o carimbo 'lista conferida' cai na primeira parada); entre as paradas, fio condutor (o pontilhado atravessa a folha única, sem vão); 8→9 pergunta-ponte e troca de página ('Faz hambúrguer em casa?', página marinho com a rota continuando); 9→10 sobreposição (a página de observações sobre a mesa); 10→11 a conversa continua (as perguntas terminam e a contracapa faz a última, 'E o hambúrguer que vale a viagem?'). Cabeçalho estático justificado; rodapé é a contracapa do passaporte, com chamada, prático e legal (1440-inteira.png). |
| `copy` | 2/2 | Revisada com copy-that-sells (diagnóstico) e humanizer: sem título-slogan, sem lista de três, sem 'segura o calor' repetido, sem termo técnico. Botões dizem o que acontece ('Ver o que comprar', 'Ver no Mercado Livre', 'Entra na lista de espera'). Nenhuma prova inventada: faixas de preço e números vêm dos anúncios conferidos em 2026-12-21 (produtos.json, campo visto). Condição escrita na ficha: a frase 'Entra só o que ele colocaria na cozinha dele' só vai ao ar depois de o Fernando conferir a lista. |
| `publico` | 2/2 | Checklist b2b (05-publico): corpo de 16px ou mais em todo texto de leitura (portão fonte 4/4, o aviso de afiliado subiu de 14 pra 16px); 525/525 textos em 4,5:1; 66/66 alvos com 44px; até 4 ações por tela na lista; preço com algarismos tabulares; o número que decide a compra em destaque, que é como o dono compara equipamento. |
| `imagem` | 3/3 | Cada imagem prova algo: o mapa é o índice da rota (cada carimbo leva à parada), os carimbos marcam as paradas, o carimbo 'lista conferida' diz quem conferiu e quando. Alt com significado ('Carimbo da parada 1: a carne', aria-label nos links do mapa). Prompts e pedidos de foto em prompts.md (a chapa do Fernando no serviço pro hero; uma foto por equipamento principal), com a reserva já na página. Efeito com as travas: uma vez, sem prefers-reduced-motion e sem rodar pra robô. |

## Avisos (não pontuam, mas pesam na rubrica)
- a página tem 874 palavras nos capítulos: corte até caber em ~770

## Prints

- 360px: `360-dobra.png`, `360-inteira.png`
- 390px: `390-dobra.png`, `390-inteira.png`
- 1440px: `1440-dobra.png`, `1440-inteira.png`

**100. Pode entregar.**
