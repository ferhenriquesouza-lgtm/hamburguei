function abrirDestino() {
  const destino = document.getElementById(location.hash.slice(1));
  if (!destino?.matches('#viagem details')) return;
  for (const item of document.querySelectorAll('#viagem details')) {
    item.open = item === destino;
  }
  destino.querySelector('summary').focus({ preventScroll: true });
  destino.scrollIntoView({ block: 'center' });
}
window.addEventListener('hashchange', abrirDestino);
window.addEventListener('load', abrirDestino);
document.querySelectorAll('nav a').forEach((link) => {
  link.addEventListener('click', () => {
    if (link.hash && link.hash === location.hash) abrirDestino();
  });
});
if (document.readyState === 'complete') abrirDestino();
