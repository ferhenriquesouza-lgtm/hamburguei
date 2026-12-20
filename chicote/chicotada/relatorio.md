# Chicotada · 100/100

`http://127.0.0.1:8765/` · público `geral` · aparelho `medio`

## Portões medidos: 70.0/70

| Portão | Nota | Medida |
|---|---|---|
| ✓ `cta-360` | 8/8 | button.botao.principal "Entra na lista de espera" (data-cta=principal) · topo 550px, base 602px, dobra 640px |
| ✓ `cta-desktop` | 2/2 | button.botao.principal "Entra na lista de espera" · base 797px, dobra 900px |
| ✓ `sem-rolagem-lateral` | 3/3 | nenhuma |
| ✓ `contraste` | 7/7 | 267/267 textos passam em 4.5:1 (texto grande: 3:1) · sobre imagem (conferir no print): 8 |
| ✓ `alvos` | 4/4 | 44/44 alvos no celular com ≥ 44px |
| ✓ `fonte` | 4/4 | 48/48 blocos de leitura com ≥ 16px · 0 textos abaixo de 13px |
| ✓ `lcp` | 5/5 | LCP 2.02 s no perfil lento (360px, CPU 4×, 4G ruim) · elemento: div.hero-capa |
| ✓ `cls` | 2/2 | CLS 0.045 |
| ✓ `peso` | 3/3 | 573 KB transferidos (orçamento 1200 KB) · JS 12 KB (orçamento 250 KB) |
| ✓ `seo` | 4/4 | ✓ lang="pt-BR" · ✓ title com 64 caracteres · ✓ description com 147 caracteres · ✓ 1 h1 · ✓ og:image ok, viewport ok |
| ✓ `movimento` | 2/2 | nada infinito com prefers-reduced-motion |
| ✓ `atmosfera` | 6/6 | 7/7 capítulos com camada visual (gradiente, luz, textura, foto) |
| ✓ `visual` | 5/5 | 1 fotos/vídeos + 22 efeitos (canvas, 3D, SVG) · tem visual na primeira tela · mínimo: 3 peças visuais, 1 na dobra |
| ✓ `tipografia` | 3/3 | h1 em "Baloo 2" (carregada) · 74px a 1440 (mín. 56) · letter-spacing -0.02em (≤ −0,01) · entrelinha 1 (≤ 1,12) |
| ✓ `profundidade` | 5/5 | 74 elementos com sombra em camadas (mín. 3) · CTA com relevo |
| ✓ `eixo` | 4/4 | 7/7 cards e botões centralizados (ou à direita com texto à esquerda) · 1 cards · conteúdo dos cards centralizado |
| ✓ `enxuto` | 3/3 | 6/6 capítulos dentro do orçamento (hero ≤ 35, seção ≤ 90 palavras) · jargão: nenhum |

## Rubrica: 30/30

| Item | Nota | Evidência |
|---|---|---|
| `nivel` | 6/6 | 1440-dobra.png e 1440-inteira.png (versão 2): (1) h1 em Baloo 2 800 a 74px, aperto −0,02em, entrelinha 1 (portão tipografia); (2) hero com peça forte: o passaporte em 3D, capa marinho com o fio de segurança dourado aberta 16° na lombada, sobre a página de dentro com 3 carimbos que batem (div.passaporte, perspectiva 1600px); (3) sem foto de comida por regra da marca, todas as peças são do mesmo ensaio de papel, tinta e dourado (fio-rosa.svg, fio-ondas.svg, carimbos do carimbo.js); (4) cada bloco mostra algo: o carimbo ao vivo, as plaquetas do painel, o bilhete do cartão de embarque; (5) moldura em painéis de 28px sobre a mesa, respiro de 80 a 128px entre capítulos, detalhes de documento (pauta, números de página, faixa de leitura em Barlow, picote com furos). |
| `hero-frase` | 4/4 | h1: 'Cada hamburgueria visitada vira um carimbo.' Específica (só o Hamburguei dá carimbo por visita); curta (6 palavras, 3 linhas a 360px em 33px, 4 linhas a 74px no desktop ao lado do passaporte); concreta; do cliente; sem jargão. Mantida da versão 1 (ficha.md, 'Frase do hero'). |
| `roteiro` | 3/3 | ficha.md e composicao.md (versão 2): 7 capítulos, cada um com função e pergunta do visitante: fisgar e colher (capa e página de dados) / por que confiar (a história) / explicar e provar por demonstração (o passaporte aberto) / o depois (o painel de embarque) / ofertar pro segundo público (o cartão de embarque) / desarmar (observações) / última chamada (contracapa). Nenhum capítulo repete função; portão enxuto 6/6. |
| `metafora` | 4/4 | composicao.md: o passaporte inteiro, e cada componente sai dele: card = página de passaporte pautada com número (.pagina-dentro, .folha, .observacoes); formulário = página de dados com a faixa de leitura (.dados .tarja); passo a passo = vistos numa página (.vistos); ranking = painel de embarque com plaquetas (.painel-partidas .plaqueta); oferta da hamburgueria = cartão de embarque com picote e canhoto (.embarque, .bilhete); rodapé = contracapa (.rodape .tarja.clara); número = o Nº do carimbo e a posição em plaqueta dourada (.ouro). |
| `composicao` | 3/3 | composicao.md: todo capítulo com eixo, colunas (6/6, 4/8, livro 6+6, cartão 1fr+330px), pesos numerados e porquê com número (h1 33/74px, CTA 52px com base em 602px na dobra de 640, declaração 62px com contraste 4,5:1 no tom apagado, plaquetas de 22×32 que cabem em 320px). Um peso 1 por dobra. |
| `costuras` | 3/3 | composicao.md e CSS: 1→2 o fio de segurança da capa continua no painel da história (var(--fio-capa) → var(--fio-ondas)); 2→3 o carimbo de fundador atravessa a borda (.selo-costura bottom −110px, .painel.historia overflow visible); 3→4 pergunta-ponte ('E como eu ganho o de verdade?'); 4→5 o cartão de embarque sobe 96px por cima do painel azul (.embarque margin-top −96px, furo de cima em marinho); 5→6 pergunta-ponte ('Ficou com alguma dúvida? Normal.'); no celular, a página de dados sai de baixo da capa (−40px). |
| `copy` | 2/2 | Portão enxuto: 6/6 capítulos no orçamento, jargão nenhum; texto de enfeite (capa, faixa, números de página, letras das plaquetas) fica no CSS, fora da contagem. Botões dizem o que acontece: 'Entra na lista de espera', 'Carimbar', 'Cadastra a sua hamburgueria'. Nada inventado: o ranking traz 'Ranking de exemplo.', sem número de usuários; a voz segue ../../marca/tom-de-voz.md (você, imperativo falado, sem exclamação). |
| `publico` | 2/2 | Perfil geral (05-publico.md): corpo 17px, nenhum texto abaixo de 13px (portão fonte 54/54), alvo 44px e CTA 52px (portão alvos 44/44), contraste 4,5:1 (portão contraste, todos passam), CTA na dobra a 360px (602 de 640), LCP 2,15 s no perfil lento, CLS 0,044, 0 rolagem lateral. |
| `imagem` | 3/3 | Cada peça prova algo: o passaporte do hero (o produto), os 3 carimbos da página de dentro (a coleção), o carimbo de fundador na costura (a isca), os 3 vistos (os passos), o carimbo ao vivo com a cidade da pessoa (o produto funcionando), o painel de embarque (o jogo), o carimbo de parceira no canhoto (a oferta pra casa). Sem foto de comida por regra da marca; as fotos reais estão pedidas (prompts.md) e a página fica inteira sem elas. Portão visual 5/5 (1 foto + 22 efeitos, com visual na primeira tela). |

## Prints

- 360px: `360-dobra.png`, `360-inteira.png`
- 390px: `390-dobra.png`, `390-inteira.png`
- 1440px: `1440-dobra.png`, `1440-inteira.png`

**100. Pode entregar.**
