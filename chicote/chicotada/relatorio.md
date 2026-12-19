# Chicotada · 100/100

`http://127.0.0.1:8765/` · público `geral` · aparelho `medio`

## Portões medidos: 70.0/70

| Portão | Nota | Medida |
|---|---|---|
| ✓ `cta-360` | 8/8 | button.botao.principal "Entra na lista de espera" (data-cta=principal) · topo 571px, base 623px, dobra 640px |
| ✓ `cta-desktop` | 2/2 | button.botao.principal "Entra na lista de espera" · base 689px, dobra 900px |
| ✓ `sem-rolagem-lateral` | 3/3 | nenhuma |
| ✓ `contraste` | 7/7 | 204/204 textos passam em 4.5:1 (texto grande: 3:1) · sobre imagem (conferir no print): 8 |
| ✓ `alvos` | 4/4 | 40/40 alvos no celular com ≥ 44px |
| ✓ `fonte` | 4/4 | 45/45 blocos de leitura com ≥ 16px · 0 textos abaixo de 13px |
| ✓ `lcp` | 5/5 | LCP 0.89 s no perfil lento (360px, CPU 4×, 4G ruim) · elemento: h1#titulo |
| ✓ `cls` | 2/2 | CLS 0.042 |
| ✓ `peso` | 3/3 | 489 KB transferidos (orçamento 1200 KB) · JS 9 KB (orçamento 250 KB) |
| ✓ `seo` | 4/4 | ✓ lang="pt-BR" · ✓ title com 64 caracteres · ✓ description com 147 caracteres · ✓ 1 h1 · ✓ og:image ok, viewport ok |
| ✓ `movimento` | 2/2 | nada infinito com prefers-reduced-motion |
| ✓ `atmosfera` | 6/6 | 7/7 capítulos com camada visual (gradiente, luz, textura, foto) |
| ✓ `visual` | 5/5 | 5 fotos/vídeos + 1 efeitos (canvas, 3D, SVG) · tem visual na primeira tela · mínimo: 3 peças visuais, 1 na dobra |
| ✓ `tipografia` | 3/3 | h1 em "Baloo 2" (carregada) · 57px a 1440 (mín. 56) · letter-spacing -0.015em (≤ −0,01) · entrelinha 1.05 (≤ 1,12) |
| ✓ `profundidade` | 5/5 | 13 elementos com sombra em camadas (mín. 3) · CTA com relevo |
| ✓ `eixo` | 4/4 | 9/9 cards e botões centralizados (ou à direita com texto à esquerda) · 2 cards · conteúdo dos cards centralizado |
| ✓ `enxuto` | 3/3 | 6/6 capítulos dentro do orçamento (hero ≤ 35, seção ≤ 90 palavras) · jargão: nenhum |

## Rubrica: 30/30

| Item | Nota | Evidência |
|---|---|---|
| `nivel` | 6/6 | 1440-inteira.png e 1440-dobra.png: (1) h1 em Baloo 2 800 a 57px, aperto -0,015em, entrelinha 1,05 (portão tipografia); (2) hero com peça forte: a página de passaporte com 4 carimbos sangrando à direita, girada -2°, sombra nível 3 (.hero-visual); (3) sem fotos: todas as peças são carimbos do mesmo gerador, uma tinta só (carimbo.js); (4) cards que mostram: .ranking mostra o ranking com o disco dourado, .fundador mostra o carimbo nº 1, .clube mostra a etiqueta e o carimbo de parceira, .placa mostra a placa do balcão; (5) moldura em painéis de 28px sobre a mesa, pautas de passaporte, pílulas nas perguntas (.par dt), linha picotada no canhoto, respiro de 64 a 128px. |
| `hero-frase` | 4/4 | h1: 'Cada hamburgueria visitada vira um carimbo.' Específica (só o Hamburguei dá carimbo por visita; troca o nome e deixa de ser verdade); curta (6 palavras, 3 linhas a 360px em 33px, 360-dobra.png); concreta (carimbo, hamburgueria); do cliente (a visita dele vira o carimbo dele); sem jargão (portão enxuto: nenhum). |
| `roteiro` | 3/3 | ficha.md: 7 capítulos, cada um com função e pergunta do visitante (fisgar e colher / provar por demonstração / reduzir esforço / mostrar o depois / ofertar pro segundo público / desarmar objeção / decidir), nenhuma repetida. CTA em 1 (form), 2 (link #lista), 3 (a.botao data-cta=como), 4 (a.botao data-cta=jogo), 5 (form da casa), 7 (form) e a barra do polegar (#barra) quando nenhum formulário está na tela: no celular o CTA volta antes de 1,5 tela (360-inteira.png). |
| `metafora` | 4/4 | composicao.md: o passaporte. Card = página pautada (.passaporte, .pagina-papel, .pagina-longa, .card em papel); número = o 'Nº' dentro do carimbo e a posição no disco dourado (.pos.ouro); passo a passo = escada de 3 carimbos em diagonal (.escada, translateY 48/96 no desktop), nenhum 1-2-3 em fila de ícones; botão = Vermelho-carimbo com relevo de tinta; formulário = página de dados (label.campo). Composição mostra importância: bento 7/5 com o ranking maior (.bento, .ranking grid-row 1/3). |
| `composicao` | 3/3 | composicao.md: todo capítulo com eixo, colunas, pesos numerados e porquê com número (h1 33/60px, CTA 52px, contraste 12,1 e 4,7, 7/5 e 5/7, 48px de degrau na escada). Um peso 1 por dobra (hero: a frase; dobra do CTA: o botão). Tokens de medidas/tokens.css no site.css (--t0 17, escala 1,25, --e* base 8, --alvo 44, --alvo-cta 52); o h1 a 60px no desktop sai do cálculo de 51px e o porquê está escrito (portão tipografia pede ≥ 56). |
| `costuras` | 3/3 | composicao.md e CSS: 1→2 elemento que atravessa (.hero-visual margin-bottom -64px por cima do painel marinho, .painel.hero overflow visible); 2→3 pergunta-ponte ('E como eu ganho o de verdade?' → 'Em três carimbos.'); 3→4 fio condutor (as pautas continuam: .painel.como e .painel.jogo com o mesmo fundo e cantos cortados na junção); 4→5 sobreposição (.painel.casas margin-top -32px, sombra nível 3); 5→6 pergunta-ponte ('Ficou com alguma dúvida? Normal...'); 6→7 sobreposição (.painel.rodape margin-top -32px). Nenhuma linha de 1px entre seções. Cabeçalho estático de 56/64px com marca e um botão, sem menu, e barra do polegar no celular (justificado em composicao.md). Rodapé como canhoto: chamada + formulário → prático (Instagram, cidade, link das casas) → legal, com linha picotada. |
| `copy` | 2/2 | Portão enxuto: jargão nenhum. Botões dizem o que acontece: 'Entra na lista de espera', 'Carimbar', 'Cadastra a sua hamburgueria'. Nenhuma prova inventada: sem número de usuários ou de hamburguerias; a prova é demonstração (o carimbo ao vivo) e o rosto (Fernando, dono de hamburgueria em Andradina). Os carimbos e o ranking são exemplo do produto ('Você' em 1º), não depoimento. |
| `publico` | 2/2 | 05-publico.md, perfil geral: corpo 17px (body), mínimo 13px (nenhum abaixo, portão fonte), escala 1,25, entrelinha 1,5, alvo 44px e CTA 52px (portão alvos 56/56), contraste 4,5:1 (portão contraste 204/204), ≤ 5 opções por tela (hero: 2 campos + 1 botão), movimento médio (só o carimbo batendo e nada infinito), sem menu escondido, contato visível (Instagram no rodapé e o formulário em 3 lugares). |
| `imagem` | 3/3 | Cada peça prova algo: os 4 carimbos do hero (a coleção), o carimbo ao vivo (o produto funcionando com a cidade da pessoa), os 3 carimbos da escada (os passos), o carimbo de fundador (a isca), a placa do balcão (o que a parceira ganha). alt com significado em todos os img (ex.: 'Carimbo da Hamburgueria do Zé, Andradina, 18 de dezembro de 2026, carimbo nº 12'). Sem foto de banco e sem comida de IA (regra da marca); prompts.md entrega as 3 vagas (foto do balcão, foto real do Fernando, og.jpg gerado). Efeitos dentro das travas: só transform/opacity no carimbo batendo, com prefers-reduced-motion; nada de canvas ou 3D. |

## Prints

- 360px: `360-dobra.png`, `360-inteira.png`
- 390px: `390-dobra.png`, `390-inteira.png`
- 1440px: `1440-dobra.png`, `1440-inteira.png`

**100. Pode entregar.**
