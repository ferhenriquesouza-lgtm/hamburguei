// O carimbo do Hamburguei: elemento assinatura da marca (design-guide.md, seção 2).
// Gera o SVG de um carimbo de passaporte só com texto, círculos e o símbolo: qualquer hamburgueria
// ganha o seu na hora. Funciona no navegador (window.carimboHamburguei) e no Node (require).
//
//   carimboHamburguei({ nome: 'HAMBURGUERIA DO ZÉ', cidade: 'ANDRADINA, SP', data: '18 DEZ 2026', num: 12 })
//   → string com um <svg viewBox="0 0 300 300">; põe num elemento com fundo de papel.
//
// Opções: tam (px, padrão 300), rot (graus, padrão -9; a marca usa de 4 a 13 em módulo),
// semente (muda a falha da tinta), cor (padrão Vermelho-carimbo), semSimbolo (true tira o centro),
// semNumero (true tira a linha "Nº"; pra carimbo de passo, de evento ou de parceira).
// A fonte do carimbo é a Barlow Condensed 700: carregue antes (Google Fonts ou fontes/).
(function (raiz, fabrica) {
  if (typeof module === 'object' && module.exports) module.exports = fabrica();
  else raiz.carimboHamburguei = fabrica();
})(typeof self !== 'undefined' ? self : this, function () {
  // A marca completa e a redução sem gergelim para carimbos de até 100 px.
  const SIMBOLO = `
    <path fill-rule="evenodd" d="M15 48Q10 48 11 43C15 23 35 10 60 10C78 10 94 16 104 30Q106 33 102 35Q78 44 53 63Q50 65 47 63L32 50Q30 48 26 48ZM32 36C28 32 38 24 41 27C45 31 35 40 32 36ZM56 20Q58 16 60 20Q62 26 67 27Q71 29 67 31Q62 32 60 38Q58 42 56 38Q54 32 49 31Q45 29 49 27Q54 26 56 20ZM74 27C77 24 87 32 83 36C80 39 70 31 74 27Z"/>
    <path d="M15 58H23Q26 58 29 61L45 75Q50 79 55 75Q82 54 103 45C118 38 124 59 109 65L76 80Q71 82 65 82H15C0 82 0 58 15 58Z"/>
    <path d="M15 91H68Q74 91 80 88L104 77Q109 75 108 80C105 100 92 110 68 110H43C26 110 15 104 12 96Q11 91 15 91Z"/>`;
  const COMPACTO = `
    <path fill-rule="evenodd" d="M15 48Q10 48 11 43C15 23 35 10 60 10C78 10 94 16 104 30Q106 33 102 35Q78 44 53 63Q50 65 47 63L32 50Q30 48 26 48ZM53 21Q55 17 57 21Q59 28 66 30Q70 32 66 34Q59 36 57 43Q55 47 53 43Q51 36 44 34Q40 32 44 30Q51 28 53 21Z"/>
    <path d="M15 58H23Q26 58 29 61L45 75Q50 79 55 75Q82 54 103 45C118 38 124 59 109 65L76 80Q71 82 65 82H15C0 82 0 58 15 58Z"/>
    <path d="M15 91H68Q74 91 80 88L104 77Q109 75 108 80C105 100 92 110 68 110H43C26 110 15 104 12 96Q11 91 15 91Z"/>`;
  const ESTRELA = '<path d="M0 -12Q2 -2 12 0Q2 2 0 12Q-2 2 -12 0Q-2 -2 0 -12Z"/>';
  const FONTE = '"Barlow Condensed", "Arial Narrow", sans-serif';
  let seq = 0;
  function escapar(t) {
    return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  return function carimbo(o) {
    const { nome, cidade, data, num } = o;
    const tam = o.tam || 300, rot = o.rot == null ? -9 : o.rot, semente = o.semente || 3;
    const cor = o.cor || '#C62F2B';
    seq += 1;
    const id = 'carimbo' + seq + '-' + Math.random().toString(36).slice(2, 7);
    const simbolo = tam <= 100 ? COMPACTO : SIMBOLO;
    const centro = o.semSimbolo ? '' : `<g transform="translate(108 70) scale(.7)" stroke="none">${simbolo}</g>`;
    const inicio = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="${tam}" height="${tam}" role="img" aria-label="Carimbo: ${escapar(nome)}, ${escapar(cidade)}, ${escapar(data)}" style="transform:rotate(${rot}deg);overflow:visible;display:block">`;
    // Na lista de espera, o nome e a data já aparecem ao lado do selo.
    if (tam <= 64 && !o.semSimbolo) {
      return `${inicio}
        <circle cx="150" cy="150" r="137" fill="none" stroke="${cor}" stroke-width="10"/>
        <g fill="${cor}" transform="translate(52 52) scale(1.63)">${COMPACTO}</g>
      </svg>`;
    }
    return `${inicio}
  <defs>
    <path id="${id}-cima" d="M 46,150 A 104,104 0 0,1 254,150"/>
    <path id="${id}-baixo" d="M 46,150 A 104,104 0 0,0 254,150"/>
    <filter id="${id}-tinta" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="2" seed="${semente}" result="grao"/>
      <feDisplacementMap in="SourceGraphic" in2="grao" scale="1.6" xChannelSelector="R" yChannelSelector="G" result="borda"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="${semente + 11}" result="mancha"/>
      <feColorMatrix in="mancha" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.1 1.38" result="mascara"/>
      <feComposite in="borda" in2="mascara" operator="in"/>
    </filter>
  </defs>
  <g filter="url(#${id}-tinta)" fill="${cor}" stroke="${cor}" style="mix-blend-mode:multiply">
    <circle cx="150" cy="150" r="141" fill="none" stroke-width="7"/>
    <circle cx="150" cy="150" r="129" fill="none" stroke-width="2.5"/>
    <text font-family='${FONTE}' font-weight="700" font-size="21" letter-spacing="2.2" stroke="none"><textPath href="#${id}-cima" startOffset="50%" text-anchor="middle">${escapar(nome)}</textPath></text>
    <text font-family='${FONTE}' font-weight="700" font-size="20" letter-spacing="2.2" stroke="none"><textPath href="#${id}-baixo" startOffset="50%" text-anchor="middle">${escapar(cidade)}</textPath></text>
    <g transform="translate(52 150)" stroke="none">${ESTRELA}</g>
    <g transform="translate(248 150)" stroke="none">${ESTRELA}</g>
    ${centro}
    ${o.semNumero ? '' : '<path fill="none" stroke-width="2" d="M92 200H118 M182 200H208"/>'}
    <text x="150" y="181" text-anchor="middle" font-family='${FONTE}' font-weight="700" font-size="28" stroke="none">${escapar(data)}</text>
    ${o.semNumero ? '' : `<text x="150" y="206" text-anchor="middle" font-family='${FONTE}' font-weight="700" font-size="17" letter-spacing="1.3" stroke="none">Nº ${escapar(num)}</text>`}
  </g>
</svg>`;
  };
});
