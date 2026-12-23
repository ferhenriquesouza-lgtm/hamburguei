// A lista pública do guia fica pronta por 5 minutos, na memória e no cache da Cloudflare. Procurar não lê o banco:
// só a renovação lê. Uma aprovação no admin pode levar até 5 minutos pra aparecer na busca.
import { lerIndice } from './catalogo.js';

const VALIDADE = 300; // segundos
const CHAVE = 'https://indice.hamburguei.internal/v1';
let memoria = null;

const cacheDaBorda = () => globalThis.caches?.default;
const vale = (indice) => indice && Date.now() - indice.criado < VALIDADE * 1000;

export async function indice(db, depois = (tarefa) => tarefa) {
  if (vale(memoria)) return memoria;
  const guardado = await cacheDaBorda()
    ?.match(CHAVE)
    .then((r) => r?.json())
    .catch(() => null);
  if (vale(guardado)) return (memoria = guardado);
  const novo = { criado: Date.now(), ...(await lerIndice(db)) };
  memoria = novo;
  const gravacao = cacheDaBorda()?.put(
    CHAVE,
    new Response(JSON.stringify(novo), {
      headers: { 'Content-Type': 'application/json', 'Cache-Control': `max-age=${VALIDADE}` },
    }),
  );
  if (gravacao) depois(gravacao.catch(() => {}));
  return novo;
}

export async function esquecerIndice() {
  memoria = null;
  await cacheDaBorda()
    ?.delete(CHAVE)
    .catch(() => {});
}
