import { cartao, cadastro } from './resultados.js';
import { lerRota } from './rota.js';

export function iniciarBusca(params) {
  const input = document.querySelector('#busca input');
  const status = document.querySelector('#status');
  const lista = document.querySelector('#lista');
  const manuais = document.querySelector('#aprovadas');
  const mais = document.querySelector('#mais');
  const buscar = document.querySelector('#buscar');
  const rota = params.has('rota');
  const pedir = params.has('pedir');
  if (rota) {
    document.querySelector('h1').textContent = 'Minha rota';
    document.querySelector('#nota').textContent = 'Casas salvas neste navegador.';
  } else if (pedir) document.querySelector('h1').textContent = 'Onde pedir online?';
  if (!input.value) input.value = [params.get('nome'), params.get('cidade')].filter(Boolean).join(' ');

  let atual,
    espera,
    total = 0,
    ultimaBusca;
  async function consultar(inicio = 0) {
    clearTimeout(espera);
    atual?.abort();
    const { signal } = (atual = new AbortController());
    const termo = input.value.trim();
    const filtros = new URLSearchParams();
    if (termo) filtros.set('q', termo);
    if (pedir) filtros.set('pedir', '1');
    if (inicio) filtros.set('inicio', inicio);
    mais.disabled = true;
    lista.setAttribute('aria-busy', 'true');
    if (!inicio) {
      mais.hidden = true;
      status.textContent = 'Buscando hamburguerias…';
    }
    try {
      const opcoes = { signal };
      if (rota)
        Object.assign(opcoes, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(lerRota()),
        });
      const res = await fetch('/api/explorar' + (filtros.size ? '?' + filtros : ''), opcoes);
      if (!res.ok) throw Error();
      const dados = await res.json();
      if (signal.aborted) return;
      if (!inicio) {
        total = dados.total;
        lista.replaceChildren();
        manuais.replaceChildren(...dados.aprovadas.map(cadastro));
      }
      lista.append(...dados.casas.map(cartao));
      const n = total + manuais.childElementCount;
      status.textContent = n
        ? n === 1
          ? '1 casa encontrada'
          : n + ' casas encontradas'
        : rota && !termo
          ? 'Sua rota está vazia. Abra uma casa e toque em “Quero conhecer”.'
          : 'Nenhuma casa encontrada. Tente outro nome ou cidade.';
      mais.hidden = !dados.casas.length || lista.childElementCount >= total;
      ultimaBusca = termo;
    } catch {
      if (signal.aborted) return;
      ultimaBusca = undefined;
      if (!inicio) {
        lista.replaceChildren();
        manuais.replaceChildren();
      }
      status.textContent = 'Não conseguimos consultar o guia agora. Tente novamente.';
    } finally {
      if (!signal.aborted) {
        mais.disabled = false;
        lista.removeAttribute('aria-busy');
      }
    }
  }
  input.oninput = () => {
    atual?.abort();
    clearTimeout(espera);
    mais.disabled = true;
    espera = setTimeout(consultar, 180);
  };
  buscar.onclick = () => {
    if (ultimaBusca !== input.value.trim() || mais.disabled) consultar();
    status.scrollIntoView();
  };
  input.onkeydown = (e) => {
    if (e.key === 'Enter') buscar.click();
  };
  mais.onclick = () => consultar(lista.childElementCount);
  window.addEventListener('pageshow', (e) => {
    if (e.persisted && (rota || input.value.trim() !== ultimaBusca)) consultar();
  });
  consultar();
}
