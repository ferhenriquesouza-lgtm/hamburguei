import { explorar } from '../../servidor/catalogo.js';
import { indice } from '../../servidor/indice.js';
import { resposta, mesmaOrigem } from '../../servidor/sessao.js';

export async function onRequest({ request, env, waitUntil }) {
  const p = new URL(request.url).searchParams;
  const busca = p.get('q') || '';
  const inicio = Number(p.get('inicio') || 0);
  const invalido = () => resposta({ erro: 'Confira a busca.' }, 400);
  if (!Number.isSafeInteger(inicio) || inicio < 0 || busca.length > 200) return invalido();
  let rota = null;
  if (request.method === 'POST') {
    if (!mesmaOrigem(request)) return resposta({ erro: 'Origem inválida.' }, 403);
    rota = await request.json().catch(() => null);
    if (
      !Array.isArray(rota) ||
      rota.length > 500 ||
      rota.some((s) => typeof s !== 'string' || s.length > 250)
    )
      return invalido();
  } else if (request.method !== 'GET') return resposta({ erro: 'Método inválido.' }, 405);
  const resultado = explorar(await indice(env.DB, waitUntil), { busca, inicio, pedir: p.has('pedir'), rota });
  return resposta(resultado);
}
