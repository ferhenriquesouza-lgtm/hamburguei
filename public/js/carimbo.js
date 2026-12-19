// CÓPIA de projetos/hamburguei/marca/carimbo/carimbo.js (a fonte de verdade). Mudou lá, copia de novo.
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
  // simbolo/simbolo-carimbo.svg: a versão com vãos largos, porque a tinta falhada come vão fino
  const SIMBOLO = '<path d="M3.71 8.5A9 9 0 0 1 20.29 8.5z"/><path d="M3.06 11A9 9 0 0 0 3.06 13H20.94A9 9 0 0 0 20.94 11z"/><path d="M3.71 15.5A9 9 0 0 0 20.29 15.5z"/>';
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
    const centro = o.semSimbolo ? '' : `<g transform="translate(114 90)"><g transform="scale(3)">${SIMBOLO}</g></g>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="${tam}" height="${tam}" role="img" aria-label="Carimbo: ${escapar(nome)}, ${escapar(cidade)}, ${escapar(data)}" style="transform:rotate(${rot}deg);overflow:visible;display:block">
  <defs>
    <path id="${id}-cima" d="M 46,150 A 104,104 0 0,1 254,150"/>
    <path id="${id}-baixo" d="M 46,150 A 104,104 0 0,0 254,150"/>
    <filter id="${id}-tinta" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="2" seed="${semente}" result="grao"/>
      <feDisplacementMap in="SourceGraphic" in2="grao" scale="2.2" xChannelSelector="R" yChannelSelector="G" result="borda"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="${semente + 11}" result="mancha"/>
      <feColorMatrix in="mancha" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.4 1.45" result="mascara"/>
      <feComposite in="borda" in2="mascara" operator="in"/>
    </filter>
  </defs>
  <g filter="url(#${id}-tinta)" fill="${cor}" stroke="${cor}" style="mix-blend-mode:multiply">
    <circle cx="150" cy="150" r="141" fill="none" stroke-width="7"/>
    <circle cx="150" cy="150" r="129" fill="none" stroke-width="2.5"/>
    <text font-family='${FONTE}' font-weight="700" font-size="21" letter-spacing="2.2" stroke="none"><textPath href="#${id}-cima" startOffset="50%" text-anchor="middle">${escapar(nome)}</textPath></text>
    <text font-family='${FONTE}' font-weight="700" font-size="19" letter-spacing="2.2" stroke="none"><textPath href="#${id}-baixo" startOffset="50%" text-anchor="middle">${escapar(cidade)}</textPath></text>
    <text x="52" y="157" font-size="20" stroke="none" text-anchor="middle">★</text>
    <text x="248" y="157" font-size="20" stroke="none" text-anchor="middle">★</text>
    ${centro}
    <text x="150" y="184" text-anchor="middle" font-family='${FONTE}' font-weight="700" font-size="28" stroke="none">${escapar(data)}</text>
    ${o.semNumero ? '' : `<text x="150" y="206" text-anchor="middle" font-family='${FONTE}' font-weight="700" font-size="14" letter-spacing="1" stroke="none">Nº ${escapar(num)}</text>`}
  </g>
</svg>`;
  };
});
