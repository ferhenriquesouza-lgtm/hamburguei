// Gera a vitrine de equipamentos (public/equipamentos/index.html) a partir de vitrine/produtos.json e do
// modelo vitrine/modelo.html. Uso: node gera-vitrine.cjs        (só confere, sem gravar: --conferir)
// Prévia pra ver num link só do time (Publicados da Ratoeira): node gera-vitrine.cjs --previa <pasta>
// Confere antes de gravar: slug único, parada que existe, link só do Mercado Livre e o orçamento de palavras
// de cada parada (o mesmo da chicotada: até 110 por capítulo, perfil b2b; ver chicote/equipamentos/).
const fs = require('fs');
const path = require('path');

const RAIZ_DO_SITE = __dirname;
const catalogo = JSON.parse(fs.readFileSync(path.join(RAIZ_DO_SITE, 'vitrine', 'produtos.json'), 'utf8'));
const modelo = fs.readFileSync(path.join(RAIZ_DO_SITE, 'vitrine', 'modelo.html'), 'utf8');
const SAIDA = path.join(RAIZ_DO_SITE, 'public', 'equipamentos', 'index.html');
const LIMITE_PARADA = 110;
const SITE = 'https://hamburguei.com.br';

// --previa <pasta>: a mesma página na raiz da pasta, com os arquivos que ela usa copiados junto; o botão vai direto pro
// anúncio (os Publicados não têm o /ir/ que conta o clique) e os links do site vão pro hamburguei.com.br no ar.
const iPrevia = process.argv.indexOf('--previa');
const PREVIA = iPrevia > -1 && process.argv[iPrevia + 1] ? path.resolve(process.argv[iPrevia + 1]) : null;
if (iPrevia > -1 && !PREVIA) { console.error('Uso: node gera-vitrine.cjs --previa <pasta>'); process.exit(1); }
const RAIZ = PREVIA ? '' : '../';          // de /equipamentos/ até a raiz do site
const INICIO = PREVIA ? `${SITE}/` : '../'; // a página de lançamento
const ARQUIVOS_DA_PAGINA = [
  'css/fontes.css', 'css/site.css', 'css/equipamentos.css', 'js/equipamentos.js',
  'fontes/baloo-2-latin-800-normal.woff2', 'fontes/nunito-latin-400-normal.woff2', 'fontes/nunito-latin-700-normal.woff2',
  'fontes/barlow-condensed-latin-700-normal.woff2', 'fontes/baloo-2-OFL.txt', 'fontes/nunito-OFL.txt', 'fontes/barlow-condensed-OFL.txt',
  'img/simbolo.svg', 'img/simbolo-ouro.svg', 'img/logo-principal.svg', 'img/logo-capa.svg', 'img/fio-ondas.svg', 'img/fio-rosa.svg',
  'img/carimbos/conferida.webp',
];

// o /ir/ só manda pra estes endereços (a mesma regra mora em functions/ir/[produto].js)
const DOMINIO_ML = /^(?:[a-z0-9-]+\.)*(?:mercadolivre\.com\.br|mercadolivre\.com|mercadolibre\.com|meli\.la)$/i;

const esc = (t) => String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const contar = (t) => (String(t).match(/[\p{L}\p{N}]+/gu) || []).length;
const problemas = [];
const avisos = [];

function urlDoMercadoLivre(u, campo, slug) {
  if (!u) return false;
  try {
    const x = new URL(u);
    if (x.protocol !== 'https:' || !DOMINIO_ML.test(x.hostname)) { problemas.push(`${slug}: ${campo} fora do Mercado Livre (${x.hostname})`); return false; }
    return true;
  } catch { problemas.push(`${slug}: ${campo} não é um endereço (${u})`); return false; }
}

// confere o catálogo
const paradas = new Map(catalogo.paradas.map((p) => [p.id, p]));
const slugs = new Set();
for (const p of catalogo.produtos) {
  if (!/^[a-z0-9-]{2,48}$/.test(p.slug || '')) problemas.push(`slug inválido: ${p.slug}`);
  if (slugs.has(p.slug)) problemas.push(`slug repetido: ${p.slug}`);
  slugs.add(p.slug);
  if (p.parada !== 'casa' && !paradas.has(p.parada)) problemas.push(`${p.slug}: parada "${p.parada}" não existe`);
  for (const c of ['nome', 'numero', 'pra_que', 'olha', 'preco', 'anuncio']) if (!p[c]) problemas.push(`${p.slug}: falta ${c}`);
  urlDoMercadoLivre(p.anuncio, 'anuncio', p.slug);
  if (p.afiliado) urlDoMercadoLivre(p.afiliado, 'afiliado', p.slug);
}
const semAfiliado = catalogo.produtos.filter((p) => !p.afiliado).map((p) => p.slug);

// no site, o botão passa pelo /ir/ (conta o clique); na prévia, vai direto pro anúncio
const linkDoProduto = (p) => (PREVIA ? (p.afiliado || p.anuncio) : `${RAIZ}ir/${p.slug}?de=site`);

// uma etiqueta de bagagem: o número que decide a compra, o nome, pra quê, o que olhar, a faixa de preço e o link
function etiqueta(p) {
  return `        <li class="etiqueta${p.principal ? ' principal' : ''}" id="${esc(p.slug)}">
          <div class="etq">
            <p class="etq-numero">${esc(p.numero)}</p>
            <h3 class="etq-nome">${esc(p.nome)}</h3>
            <p class="etq-pra">${esc(p.pra_que)}</p>
            <p class="etq-olha"><b>Olha:</b> ${esc(p.olha)}</p>
            <p class="etq-preco">${esc(p.preco)}</p>
            <a class="botao principal" href="${esc(linkDoProduto(p))}" rel="sponsored noopener" target="_blank" data-cta="produto">Ver no Mercado Livre</a>
          </div>
        </li>`;
}
const textoDaEtiqueta = (p) => [p.numero, p.nome, p.pra_que, 'Olha:', p.olha, p.preco, 'Ver no Mercado Livre'].join(' ');

function bloco({ tag, classe, id, idTitulo, carimbo, altCarimbo, titulo, linha, itens }) {
  const palavras = contar([titulo, linha.replace(/<[^>]+>/g, ''), ...itens.map(textoDaEtiqueta)].join(' '));
  if (palavras > LIMITE_PARADA) problemas.push(`${id}: ${palavras} palavras (limite ${LIMITE_PARADA})`);
  const html = `  <${tag} class="${classe}" id="${id}" aria-labelledby="${idTitulo}">
    <div class="miolo parada-grade">
      <div class="parada-cab">
        <img class="parada-carimbo" src="${RAIZ}img/carimbos/${esc(carimbo)}.webp" width="400" height="400" alt="${esc(altCarimbo)}" loading="lazy" decoding="async">
        <div class="parada-texto">
          <h2 id="${idTitulo}">${esc(titulo)}</h2>
          <p>${linha}</p>
        </div>
      </div>
      <ul class="varal" data-itens="${itens.length}">
${itens.map(etiqueta).join('\n')}
      </ul>
    </div>
  </${tag}>`;
  return { html, palavras };
}

const contagem = [];
const htmlParadas = catalogo.paradas.map((pa) => {
  const itens = catalogo.produtos.filter((p) => p.parada === pa.id).sort((a, b) => (b.principal ? 1 : 0) - (a.principal ? 1 : 0));
  if (!itens.length) problemas.push(`parada ${pa.id} sem produto`);
  const b = bloco({
    tag: 'article', classe: 'parada', id: `parada-${pa.num}`, idTitulo: `t-${pa.id}`, carimbo: pa.carimbo.arquivo,
    altCarimbo: `Carimbo da parada ${pa.num}: ${pa.rotulo.toLowerCase()}`, titulo: pa.titulo, linha: esc(pa.linha), itens,
  });
  contagem.push(`parada ${pa.num} (${pa.id}): ${b.palavras} palavras, ${itens.length} itens`);
  return b.html;
}).join('\n\n');

const casa = catalogo.casa;
const itensCasa = catalogo.produtos.filter((p) => p.parada === 'casa').sort((a, b) => (b.principal ? 1 : 0) - (a.principal ? 1 : 0));
// "da parada 3" vira link pra parada do smash, onde moram a prensa, a espátula e o abafador
const linhaCasa = esc(casa.linha).replace('da parada 3', '<a href="#parada-3">da parada 3</a>');
const bCasa = bloco({
  tag: 'section', classe: 'parada casa', id: casa.id, idTitulo: 't-casa', carimbo: casa.carimbo.arquivo,
  altCarimbo: 'Carimbo: em casa, no fogão', titulo: casa.titulo, linha: linhaCasa, itens: itensCasa,
});
contagem.push(`em casa: ${bCasa.palavras} palavras, ${itensCasa.length} itens`);

// os carimbos do mapa do hero: um link pra cada parada, com o nome escrito no papel (CSS) e no leitor de tela
const htmlMapa = catalogo.paradas.map((pa) =>
  `        <a class="mapa-parada p${pa.num}" href="#parada-${pa.num}" aria-label="Parada ${pa.num}: ${esc(pa.rotulo.toLowerCase())}" data-rotulo="${esc(pa.rotulo)}"><img src="${RAIZ}img/carimbos/${esc(pa.carimbo.arquivo)}.webp" width="400" height="400" alt="" decoding="async"></a>`
).join('\n');

// dados estruturados: a lista, item por item, com o endereço da etiqueta na página
const ld = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'O que vale comprar pra fazer hambúrguer',
  url: `${SITE}/equipamentos/`,
  numberOfItems: catalogo.produtos.length,
  itemListElement: catalogo.produtos.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.nome, url: `${SITE}/equipamentos/#${p.slug}` })),
};

const pagina = modelo
  .replace('<!-- MAPA -->', htmlMapa)
  .replace('<!-- PARADAS -->', htmlParadas)
  .replace('<!-- CASA -->', bCasa.html)
  .replace('<!-- LD -->', JSON.stringify(ld).replace(/</g, '\\u003c'))
  .replaceAll('{{CONFERIDO}}', esc(catalogo.conferido_texto))
  .replaceAll('{{RAIZ}}', RAIZ)
  .replaceAll('{{SITE}}', INICIO);

for (const marca of ['<!-- MAPA -->', '<!-- PARADAS -->', '<!-- CASA -->', '<!-- LD -->', '{{CONFERIDO}}', '{{RAIZ}}', '{{SITE}}']) if (pagina.includes(marca)) problemas.push(`modelo: sobrou ${marca}`);

console.log(contagem.join('\n'));
if (semAfiliado.length) avisos.push(`${semAfiliado.length} de ${catalogo.produtos.length} produtos sem link de afiliado (o /ir/ manda pro anúncio, sem comissão): ${semAfiliado.join(', ')}`);
for (const a of avisos) console.log('aviso:', a);
if (problemas.length) {
  for (const p of problemas) console.error('problema:', p);
  console.error('Nada gravado.');
  process.exit(1);
}
if (process.argv.includes('--conferir')) { console.log('ok: tudo confere (nada gravado)'); process.exit(0); }
if (PREVIA) {
  // só o que a página usa: nada de script, catálogo ou anotação vai pra pasta da prévia
  const carimbos = [...catalogo.paradas.map((p) => p.carimbo.arquivo), catalogo.casa.carimbo.arquivo].map((a) => `img/carimbos/${a}.webp`);
  for (const rel of [...ARQUIVOS_DA_PAGINA, ...carimbos]) {
    const destino = path.join(PREVIA, rel);
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    fs.copyFileSync(path.join(RAIZ_DO_SITE, 'public', rel), destino);
  }
  fs.writeFileSync(path.join(PREVIA, 'index.html'), pagina);
  console.log(`ok: prévia em ${PREVIA} (index.html e ${ARQUIVOS_DA_PAGINA.length + carimbos.length} arquivos da página)`);
} else {
  fs.mkdirSync(path.dirname(SAIDA), { recursive: true });
  fs.writeFileSync(SAIDA, pagina);
  console.log(`ok: ${path.relative(RAIZ_DO_SITE, SAIDA)} (${catalogo.produtos.length} produtos em ${catalogo.paradas.length} paradas + em casa)`);
}
