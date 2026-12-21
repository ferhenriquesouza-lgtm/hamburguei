// O clique da vitrine: GET /ir/<produto>?de=<origem> conta o clique no D1 (tabela `cliques`) e manda pro Mercado Livre
// pelo link de afiliado do produto (vitrine/produtos.json). Sem link de afiliado ainda, manda pro anúncio, sem comissão.
// Só vai pra endereço do Mercado Livre que está no catálogo: ninguém usa o /ir/ pra mandar gente pra outro site.
// Guarda só o produto, a origem e a hora; nada da pessoa (nem IP). Robô de prévia de link (WhatsApp, Instagram) não conta.
import catalogo from '../../vitrine/produtos.json';

const DOMINIO_ML = /^(?:[a-z0-9-]+\.)*(?:mercadolivre\.com\.br|mercadolivre\.com|mercadolibre\.com|meli\.la)$/i;
const ORIGEM = /^[a-z0-9-]{1,24}$/;
const ROBO = /bot|crawl|spider|slurp|preview|facebookexternalhit|meta-externalagent|whatsapp|telegram|discord|slack|skype|embedly|vkshare|pinterest|lighthouse|headless|curl|wget|python|httpclient|node-fetch|axios/i;
const PRODUTOS = new Map(catalogo.produtos.map((p) => [p.slug, p]));

function destinoSeguro(p) {
  for (const u of [p.afiliado, p.anuncio]) {
    if (!u) continue;
    try {
      const x = new URL(u);
      if (x.protocol === 'https:' && DOMINIO_ML.test(x.hostname)) return x.toString();
    } catch { /* endereço quebrado: tenta o próximo */ }
  }
  return null;
}

export async function onRequest({ request, params, env, waitUntil }) {
  const url = new URL(request.url);
  const vitrine = new URL('/equipamentos/', url);
  if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });

  const slug = String(params.produto || '').toLowerCase();
  const p = PRODUTOS.get(slug);
  const destino = p && destinoSeguro(p);
  if (!destino) return Response.redirect(vitrine.toString(), 302);

  const de = String(url.searchParams.get('de') || 'direto').toLowerCase();
  const origem = ORIGEM.test(de) ? de : 'outro';
  const agente = request.headers.get('user-agent') || '';
  if (request.method === 'GET' && env.DB && agente && !ROBO.test(agente)) {
    // conta sem atrasar a ida: a resposta sai já e a gravação termina depois
    waitUntil(env.DB.prepare('INSERT INTO cliques (produto, origem) VALUES (?1, ?2)').bind(slug, origem).run().catch(() => {}));
  }
  return new Response(null, {
    status: 302,
    headers: { Location: destino, 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' },
  });
}
