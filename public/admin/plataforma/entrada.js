const app = document.querySelector('#app');
const aviso = document.querySelector('#loading');
async function verificar() {
  const r = await fetch('/api/admin/resumo', { cache: 'no-store' });
  if (r.status === 401) {
    location.replace('/admin/?destino=plataforma');
    return false;
  }
  if (!r.ok) throw new Error('Sessão indisponível');
  const {total} = await r.json();
  document.querySelector('#count').textContent = '· ' + total + (total === 1 ? ' cadastro' : ' cadastros');
  return true;
}
async function iniciar(){
  try {
    if (!await verificar()) return;
    app.hidden = false;
    await import('/api/admin/plataforma.js');
    aviso.hidden = true;
    dispatchEvent(new Event('resize'));
  } catch {
    app.hidden = true;
    aviso.innerHTML = 'Não foi possível abrir o painel. <a href="/admin/">Voltar ao login</a>';
  }
}
document.querySelector('#exit').onclick = async () => {
  try {
    const r = await fetch('/api/admin/sair',{method:'POST'});
    if (!r.ok) throw new Error();
    location.replace('/admin/');
  } catch {alert('Não foi possível sair. Confira a conexão e tente novamente.')}
};
addEventListener('pageshow', e => {if(e.persisted) location.reload()});
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && !app.hidden) verificar().catch(()=>location.reload());
});
iniciar();
