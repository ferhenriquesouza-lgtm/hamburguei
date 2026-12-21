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
  // O tamanho de impressão da tinta pede vãos maiores no ícone de 56 px do admin.
  const SIMBOLO = `
    <path fill-rule="evenodd" d="M16 55C13 55 12 53 13 49C17 29 34 15 56 14C76 13 92 21 100 36Q102 40 98 41C73 49 42 54 16 55ZM32 39C29 36 39 27 42 31C45 34 35 43 32 39ZM55 19Q56 17 57 19Q59 25 64 26Q66 27 64 28Q59 29 57 35Q56 37 55 35Q53 29 48 28Q46 27 48 26Q53 25 55 19ZM67 37C64 34 73 25 77 29C80 32 71 41 67 37Z"/>
    <path d="M12 62C46 61 86 54 111 41C118 37 122 46 115 53C93 72 42 78 12 78C2 78 1 63 12 62Z"/>
    <path d="M21 84Q16 84 19 89C25 98 37 104 56 104C84 104 102 91 107 66Q108 62 104 64C84 75 50 83 21 84Z"/>`;
  const COMPACTO = `
    <path fill-rule="evenodd" d="M16 55C13 55 12 53 13 49C17 29 34 15 56 14C76 13 92 21 100 36Q102 40 98 41C73 49 42 54 16 55ZM56 21Q58 21 60 27Q62 30 68 31Q72 33 68 35Q62 36 60 40Q57 47 54 41Q52 37 45 36Q40 34 45 31Q52 29 54 23Z"/>
    <path d="M12 62C46 61 86 54 111 41C118 37 122 46 115 53C93 72 42 78 12 78C2 78 1 63 12 62Z"/>
    <path d="M21 84Q16 84 19 89C25 98 37 104 56 104C84 104 102 91 107 66Q108 62 104 64C84 75 50 83 21 84Z"/>`;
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
    const simbolo = tam <= 64 ? COMPACTO : SIMBOLO;
    const centro = o.semSimbolo ? '' : `<g transform="translate(108 78) scale(.7)" stroke="none">${simbolo}</g>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="${tam}" height="${tam}" role="img" aria-label="Carimbo: ${escapar(nome)}, ${escapar(cidade)}, ${escapar(data)}" style="transform:rotate(${rot}deg);overflow:visible;display:block">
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
    <text font-family='${FONTE}' font-weight="700" font-size="19" letter-spacing="2.2" stroke="none"><textPath href="#${id}-baixo" startOffset="50%" text-anchor="middle">${escapar(cidade)}</textPath></text>
    <g transform="translate(52 150)" stroke="none">${ESTRELA}</g>
    <g transform="translate(248 150)" stroke="none">${ESTRELA}</g>
    ${centro}
    <text x="150" y="184" text-anchor="middle" font-family='${FONTE}' font-weight="700" font-size="28" stroke="none">${escapar(data)}</text>
    ${o.semNumero ? '' : `<text x="150" y="206" text-anchor="middle" font-family='${FONTE}' font-weight="700" font-size="14" letter-spacing="1" stroke="none">Nº ${escapar(num)}</text>`}
  </g>
</svg>`;
  };
});
