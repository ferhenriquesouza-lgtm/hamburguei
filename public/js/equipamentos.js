// Hamburguei · vitrine de equipamentos: o mapa da rota anima uma vez ao abrir e o clique no produto leva junto
// de onde a pessoa veio (?de=insta no link da bio vira ?de=insta no /ir/ do produto).
(() => {
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // robô e print de página inteira veem o mapa pronto; gente vê o pontilhado andar e os carimbos baterem
  if (!reduz && !navigator.webdriver) document.documentElement.classList.add('rota-anima');

  const de = new URLSearchParams(location.search).get('de');
  if (de && /^[a-z0-9-]{1,24}$/i.test(de)) {
    for (const a of document.querySelectorAll('a[data-cta="produto"]')) {
      const u = new URL(a.getAttribute('href'), location.href);
      if (u.origin !== location.origin || !u.pathname.startsWith('/ir/')) continue; // na prévia, o botão vai direto pro anúncio
      u.searchParams.set('de', de.toLowerCase());
      a.setAttribute('href', u.pathname + u.search);
    }
  }
})();
