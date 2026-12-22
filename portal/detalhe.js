import { fichaPublica } from './ficha.js';
import './viagem.js';
const $ = (s) => document.querySelector(s),
  msg = $('#status'),
  form = $('form'),
  btn = $('#acao'),
  params = new URLSearchParams(location.search),
  slug = params.get('casa');
const url = '/api/guia' + (slug ? '?casa=' + encodeURIComponent(slug) : '');
async function iniciar() {
  const r = await fetch(url),
    d = await r.json();
  if (!r.ok) {
    msg.textContent = d.erro;
    return;
  }
  $('#buscar').hidden = $('#busca').hidden = true;
  btn.dataset.cta = 'principal';
  $('h1').textContent = d.nome;
  document.title = d.nome + ' • ' + d.cidade + ' | Hamburguei';
  $('#local').textContent = d.cidade + ' • ' + d.uf;
  msg.textContent = d.minha
    ? 'Você é o responsável confirmado.'
    : d.vinculada
      ? 'Responsável confirmado pela equipe.'
      : d.pedido === 'pendente'
        ? 'Seu pedido aguarda revisão.'
        : d.pedido === 'recusado'
          ? 'Pedido recusado. Confira o contato antes de reenviar.'
          : 'Esta página ainda não tem responsável confirmado.';
  fichaPublica(d, slug);
  if (d.vinculada || d.pedido === 'pendente') return;
  btn.hidden = false;
  btn.href = 'conta?voltar=' + encodeURIComponent('guia?casa=' + slug);
  if (d.logado)
    btn.onclick = (e) => {
      e.preventDefault();
      form.hidden = false;
      form.querySelector('input').focus();
    };
  form.onsubmit = async (e) => {
    e.preventDefault();
    form.querySelector('button').disabled = true;
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ telefone: form.querySelector('input').value }),
      });
      const a = await res.json();
      if (a.ok) {
        form.hidden = btn.hidden = true;
        msg.textContent = 'Seu pedido aguarda revisão.';
      } else msg.textContent = a.erro;
    } catch {
      msg.textContent = 'Confira a conexão e tente novamente.';
    } finally {
      form.querySelector('button').disabled = false;
    }
  };
}
iniciar().catch(() => (msg.textContent = 'Não conseguimos consultar a casa agora.'));
