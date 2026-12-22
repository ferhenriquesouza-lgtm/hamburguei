import './viagem.js';
import { iniciarBusca } from './busca.js';
iniciarBusca(new URLSearchParams(location.search));

// Na abertura, o campo já está na página. Não repita a navegação e a consulta.
if (!location.search) {
  for (const link of document.querySelectorAll('a[href="guia#busca"]')) {
    link.href = location.pathname + '#busca';
  }
}
