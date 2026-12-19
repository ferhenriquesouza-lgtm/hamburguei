# Medidas · público `geral` · aparelho `medio`

Gerado por `scripts/medidas.mjs`. Use os tokens de `tokens.css`; número fora deles precisa de porquê escrito.

## Por que este perfil
- Público: público amplo: 17px lê bem sem zoom e 1,25 dá hierarquia clara sem saltos bruscos.
- Aparelho: intermediário: aguenta pouco JS e imagens bem comprimidas.

## Tipografia
| Token | Valor | Porquê |
|---|---|---|
| corpo | 17px | mínimo de leitura do perfil `geral` |
| mínimo absoluto | 13px | rótulos e metadados; nada abaixo disso |
| razão | 1.25 | t(n) = 17 × 1.25^n |
| escala | 11 · 14 · 17 · 21 · 27 · 33 · 42 · 52 · 65 · 81 | degraus −2 a 7 |
| entrelinha do corpo | 1.5 | 1,1 + 0,4 × (corpo ÷ tamanho) |
| entrelinha do título | 1.23 | letra grande pede entrelinha relativa menor |
| medida | 66ch | conforto de leitura entre 45 e 75 caracteres |

## Frase do hero
"Cada hamburgueria visitada vira um carimbo.": 43 caracteres, 6 palavras.

| Onde | Cálculo | Tamanho |
|---|---|---|
| celular 360px, até 3 linhas | (328 × 3) ÷ (43 × 0.6 × 1,15) = 33px, limitado ao degrau 5 (52px) | **33px** |
| desktop, coluna de 7/12, até 2 linhas | (760 × 2) ÷ (43 × 0.6 × 1,15) = 51px, limitado ao degrau 7 (81px) | **51px** |

## Espaço e grade
| Token | Valor | Porquê |
|---|---|---|
| base | 8px | todo espaçamento é múltiplo de 8 (cânone: tudo deriva de uma unidade) |
| degraus | 8 · 16 · 24 · 32 · 40 · 48 · 64 · 80 · 96 · 128 | 4px só dentro de componente pequeno |
| entre seções | 64 a 128px | 2 a 3× o espaço interno: capítulos lidos como faixas |
| grade | 12 colunas, goteira 16–24px | 12 divide em 2, 3, 4 e 6; arranjos com tensão: 7/5, 8/4 |

## Toque, contraste e escolhas
| Medida | Valor | Porquê |
|---|---|---|
| alvo de toque | 44px | Fitts: alvo maior = acerto mais rápido; folga de 8px entre alvos |
| altura do CTA | 48px | o maior alvo da tela é a ação principal |
| contraste mínimo | 4.5:1 | WCAG AA para texto de leitura |
| opções por tela | ≤ 5 | Hick: T = b × log₂(n + 1) |
| movimento | médio | ver `08-movimento.md` |

## Orçamento do aparelho `medio`
| Medida | Limite |
|---|---|
| peso da primeira carga | 1200 KB |
| JavaScript | 250 KB |
| 3D | só sob demanda, com imagem de reserva |
| vídeo de fundo | proibido no celular |
| LCP | ≤ 2,5 s no perfil lento da chicotada |
