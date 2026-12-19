# Prompts de imagem: página de lançamento do Hamburguei

Estilo do ensaio (um só para a página toda): fotografia editorial de interior de hamburgueria, luz
quente de ambiente, textura à vista, sem gente de frente pra câmera, sem marca de outra plataforma.
Tratamento de cor (CSS, igual pra todas): `filter: saturate(.9) contrast(1.04)` + véu `#1C2B4A` em
`soft-light` a 18%, pra puxar pro marinho da marca.

A página não depende de nenhuma foto pra ficar inteira: as peças visuais são do produto (os
carimbos, a página de passaporte, a placa do QR Code), geradas em código. As vagas abaixo são
melhorias quando a foto certa existir. **Comida nunca entra em foto de banco nem gerada por IA**
(regra da marca): foto de burger só de hamburgueria de verdade, com permissão.

## Vaga 1: capítulo 5, atrás da placa do QR Code (fundo do card, camada 1 de 2)
- **Onde:** painel marinho "Tem uma hamburgueria?", o card da direita (7/12). A foto ocupa o card
  inteiro com véu marinho a 55%; a placa do QR Code desenhada fica por cima, à direita, com sombra
  nível 3. Proporção 4:3 no desktop, 1:1 no celular.
- **Prompt (inglês):**
  ```
  editorial interior photography of a small Brazilian burger joint counter at night, warm practical
  lights (bulbs and a neon-free warm sign), dark wood counter with a few kraft paper napkins and a
  ketchup bottle, out-of-focus kitchen glow in the background, 35mm lens, eye level, shallow depth of
  field, deep navy and warm amber tones, calm atmosphere, large empty area on the right third of the
  frame for a small sign to be placed, subtle film grain, no text, no logos, no people
  ```
- **Proporção:** `--ar 4:3` (Midjourney) / "landscape 4:3" (ChatGPT, Gemini); peça também 1:1.
- **Reserva na página:** o card em marinho com luz radial dourada e a placa desenhada (já está assim).

## Vaga 2: capítulo 6, a ficha de quem faz (foto real, não gerada)
- **Onde:** a página de dados do passaporte, o quadrado de 3:4 à esquerda da ficha (120×160 no
  celular, 160×213 no desktop), canto 12px, borda de 1px marinho a 15%.
- **O que pedir ao Fernando (não é prompt de IA; pessoa real não se gera):** uma foto dele de
  frente, da cintura pra cima, no balcão ou na cozinha de uma hamburgueria, luz do lugar, sem
  uniforme nem logo de outra marca visível, olhando pra câmera, fundo levemente desfocado. Celular
  serve; mandar na maior resolução.
- **Tratamento:** o mesmo da página (saturação .9, véu marinho 18%).
- **Reserva na página:** o símbolo do Hamburguei num disco de papel, até a foto chegar (já está assim).

## Vaga 3: imagem do link (og:image, 1200×630)
- **Onde:** só nas prévias de WhatsApp e Instagram; não aparece na página.
- **Como é feita:** gerada em código a partir da marca (`og.html` → `public/img/og.jpg`): papel,
  o nome com o símbolo, a frase do hero e o carimbo de fundador. Não precisa de foto.
