# Ficha: página de lançamento do Hamburguei (hamburguei.com.br)

Escrita em 2026-12-19 a partir de `../../ideia.md`, `../../contexto.md` e das respostas do Fernando
nesta data. A marca manda em logo, cores, fontes e tom (`../../marca/design-guide.md`); o chicote
decide história, composição e medidas.

## A história
- **O que é, numa frase:** o passaporte do hambúrguer: você visita uma hamburgueria, faz o check-in
  e ganha o carimbo dela; junta carimbos, sobe no ranking da sua cidade e usa os benefícios do clube.
  Ainda não lançou: esta página junta a lista de espera (quem visita e hamburguerias).
- **Para quem:** quem ama hambúrguer e gosta de conhecer lugar novo, 18 a 40 anos, celular Android
  intermediário, chega pelo Instagram (@guiahamburguei) e por indicação, pressa média, desconfiança
  alta (marca nova, produto que ainda não existe). Segundo público: dono de hamburgueria, que chega
  pela mesma página.
- **O que a pessoa ganha (resultado):** um passaporte com os carimbos das hamburguerias que visitou,
  posição no ranking da cidade e, quem assinar o clube, benefícios nas parceiras. Quem entra na lista
  agora ganha o carimbo nº 1, o de fundador. Criar o passaporte e colecionar é grátis.
- **Ação que conta como venda (CTA principal):** entrar na lista de espera com WhatsApp e cidade
  (botão "Entra na lista de espera"). Secundário: "Cadastra a sua hamburgueria" (mesmo formulário,
  com o nome da casa; entrar é grátis).
- **Prova real que existe:** nenhuma métrica ainda (nada de número de usuários ou de hamburguerias).
  A prova é demonstração: o carimbo funcionando na própria página (a pessoa escreve a cidade e vê o
  carimbo nº 1 dela), a tela do app e a página de passaporte. E o rosto: o Fernando, dono de
  hamburgueria em Andradina, SP, sem citar o Original.
- **Maior objeção:** "é mais um app que vai me encher de mensagem e não vai existir". Respostas:
  grátis pra quem visita; só uma mensagem quando lançar, nada de spam; quem faz é dono de
  hamburgueria de verdade; o carimbo já funciona na página.
- **Referências (gosta / odeia):** kit "Montar uma landing page" do VIP do Magdiel (promessa
  concreta, prova perto do botão, ação com nome claro; CTAs do acervo pra rótulo e posição);
  Land-book pra ordem promessa → prova → ação. Odeia o que a lista de vícios da marca proíbe.
- **Stack e onde roda:** HTML + CSS + o mínimo de JS, em `../public/`. Lista num Worker da
  Cloudflare (Pages Functions, D1) em `../functions/`. Domínio hamburguei.com.br na Cloudflare. Vai ao
  ar só com o ok do Fernando.
- **Skills combinadas:** /brandbook (a marca, já pronta); icon-design (o símbolo); nenhuma de
  animação (o movimento é o carimbo batendo, da própria marca).

## Frase do hero
1. **(escolhida) "Cada hamburgueria visitada vira um carimbo."** 6 palavras, 42 caracteres.
2. "Junte carimbos das hamburguerias do Brasil." (43 caracteres)
3. "O passaporte do hambúrguer está chegando." (41 caracteres)

Por que a 1: específica (troca o nome e deixa de ser verdade: só o Hamburguei dá carimbo por
visita); curta (6 palavras, 2 linhas a 360px em 33px); concreta (carimbo, hamburgueria); do cliente
(a visita dele vira o carimbo dele); sem jargão (uma pessoa de 70 anos entende). A 3 é a frase da
marca, mas fala do produto, não do resultado; fica na linha de apoio. A primeira versão ("Cada
hamburgueria que você visita vira um carimbo no seu passaporte", 68 caracteres) não cabia com peso
de título a 360px (`medidas.md`): encurtou.

Linha de apoio: "O Hamburguei é o passaporte do hambúrguer. Entra na lista de espera e ganha o
carimbo nº 1, o de fundador. Grátis." (20 palavras.)

## Parâmetros
- Perfil de público: `geral`
- Aparelho: `medio`
- Tipo de página: `cadastro` (lista de espera)
- Nicho regulado? Não.

## Roteiro
| # | Capítulo | Função | Pergunta do visitante | Termo da equação de valor | Ação |
|---|---|---|---|---|---|
| 1 | Hero com o formulário | fisgar e já colher | "Isso é pra mim? Como entro?" | resultado (carimbo nº 1) e esforço ↓ (2 campos) | CTA principal (o botão do formulário) |
| 2 | O seu carimbo, agora | provar por demonstração | "Funciona mesmo?" | chance ↑ (vê funcionando) | "Fazer o meu carimbo" (na página) |
| 3 | Como funciona | reduzir o esforço percebido | "É difícil?" | esforço ↓, tempo ↓ | link pro formulário |
| 4 | O jogo | mostrar o depois | "E depois do carimbo?" | resultado ↑ (ranking, clube) | CTA principal (repete) |
| 5 | Tem uma hamburgueria? | ofertar pro segundo público | "E a minha casa?" | resultado ↑, esforço ↓ (grátis) | CTA secundário |
| 6 | Perguntas e quem faz | desarmar a objeção | "E se for furada? Quem é você?" | chance ↑ | — |
| 7 | Chamada final e rodapé | decidir | "E agora?" | resultado | CTA principal |

Formulário: 2 campos obrigatórios (WhatsApp e cidade), e-mail opcional; "sou de hamburgueria"
acrescenta o nome da casa. Uma tela, zero passos depois. Justificativa: WhatsApp é por onde o
lançamento avisa; cidade dá o ranking e diz onde buscar parceiras.

## Metáfora
- 10 coisas reais do nicho: passaporte (capa marinho, página pautada, página de dados), carimbo de
  tinta, almofada de carimbo, balcão da hamburgueria, pão tostado, papel de bandeja, comanda, QR Code
  na mesa, placa de rua da cidade, mapa com pinos.
- Metáfora escolhida e por quê: **o passaporte**, porque é a mecânica do produto (visita vira carimbo)
  e já é a marca (gaveta 02: capa e carimbo). Um cliente reconhece em 1 segundo.
- Card → página de passaporte (papel com pautas finas, canto de 20 px, carimbo em cima).
- Divisor → a borda da página de passaporte que invade a seção seguinte (costura), ou a capa marinho
  subindo por cima (sobreposição).
- Número → o número do carimbo ("Nº 1") dentro do carimbo; posição do ranking no disco dourado.
- Passo a passo → três carimbos em escada numa página de passaporte (visita, check-in, carimbo), cada
  um descendo uma coluna, nunca 1-2-3 em fila de ícones.
- Botão → o botão da marca (Vermelho-carimbo, canto 10 px) com relevo de tinta: brilho fino no topo,
  borda inferior mais escura, sombra quente curta.
- Formulário → a página de dados do passaporte: campos com rótulo em cima, numa página pautada.

## Versão 2 (2026-12-20): "está muito simples"
O Fernando pediu pra melhorar tudo ("está muito simples") e aprovou a direção da prancha
(`../../marca/proposta-visual/`, "está melhorando"). Pedidos dele, um por um, e onde estão:
- **Visual menos simples, em tudo:** o passaporte inteiro em vez de só o carimbo (capa em 3D com o fio
  de segurança, página de dados, páginas de visto, painel de embarque, cartão de embarque, contracapa);
  capítulos e porquês em `composicao.md`. O admin também mudou (`../DESIGN.md`).
- **A história "Quem acha é quem come"** (pedida em 2026-12-19, aprovada no tom de voz): o capítulo 2,
  a declaração da marca.
- **Fotos reais:** pedidas ao Fernando (8 a 12 de hambúrguer de hamburguerias, com permissão, e uma
  dele pra ficha "Quem faz isso?"); sem elas, a página fica inteira com as peças do produto.
O que não muda: a frase do hero, os formulários (os 3, com os mesmos campos) e a regra de só publicar
com 100 e com o ok do Fernando. Mudança de marca que veio junto, a confirmar com ele: a letra do
carimbo (Barlow Condensed) também na faixa do passaporte e no painel de embarque.
