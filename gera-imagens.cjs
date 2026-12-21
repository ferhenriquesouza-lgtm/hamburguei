// Gera as imagens da página a partir da marca: os carimbos (PNG com fundo transparente, depois WebP)
// e as imagens do link (og.jpg e og-equipamentos.jpg). Uso: node gera-imagens.cjs   (precisa do Playwright
// com Chromium e do ffmpeg). Só alguns: node gera-imagens.cjs parada-1 conferida og-equipamentos
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const RAIZ = __dirname;
const SAIDA = path.join(RAIZ, 'public', 'img');
fs.mkdirSync(path.join(SAIDA, 'carimbos'), { recursive: true });

// nome do arquivo → o carimbo (sem giro: a página gira com CSS) e a escala de render
const CARIMBOS = {
  'hero-ze': { nome: 'HAMBURGUERIA DO ZÉ', cidade: 'ANDRADINA, SP', data: '18 DEZ 2026', num: 12, tam: 260, escala: 2 },
  'hero-smash': { nome: 'CASA DO SMASH', cidade: 'ARAÇATUBA, SP', data: '02 NOV 2026', num: 9, tam: 220, escala: 2, semente: 5 },
  'hero-bendito': { nome: 'BENDITO BURGER', cidade: 'TRÊS LAGOAS, MS', data: '19 OUT 2026', num: 8, tam: 200, escala: 2, semente: 8 },
  'hero-ponto': { nome: 'PONTO DO BURGER', cidade: 'CURITIBA, PR', data: '14 JUL 2026', num: 4, tam: 210, escala: 2, semente: 9 },
  'passo-1': { nome: 'PASSO 1', cidade: 'NA HAMBURGUERIA', data: 'VISITA', semNumero: true, tam: 180, escala: 2, semente: 2 },
  'passo-2': { nome: 'PASSO 2', cidade: 'PELO APP', data: 'CHECK-IN', semNumero: true, tam: 200, escala: 2, semente: 4 },
  'passo-3': { nome: 'PASSO 3', cidade: 'NO PASSAPORTE', data: 'CARIMBO', semNumero: true, tam: 220, escala: 2, semente: 6 },
  'fundador': { nome: 'HAMBURGUEI', cidade: 'SUA CIDADE', data: 'FUNDADOR', num: 1, tam: 240, escala: 2, semente: 7 },
  'parceira': { nome: 'SUA HAMBURGUERIA', cidade: 'SUA CIDADE', data: 'PARCEIRA', semNumero: true, tam: 180, escala: 2, semente: 3 },
  // vitrine de equipamentos: a lista conferida (atravessa a borda da declaração) e as paradas, que vêm do catálogo
  'conferida': { nome: 'LISTA CONFERIDA', cidade: 'POR QUEM USA', data: 'DEZ 2026', semNumero: true, tam: 240, escala: 2, semente: 26 },
};
const VITRINE = JSON.parse(fs.readFileSync(path.join(RAIZ, 'vitrine', 'produtos.json'), 'utf8'));
for (const c of [...VITRINE.paradas.map((p) => p.carimbo), VITRINE.casa.carimbo]) {
  CARIMBOS[c.arquivo] = { nome: c.nome, cidade: c.cidade, data: c.data, semNumero: true, tam: 200, escala: 2, semente: c.semente };
}
// imagens do link (1200×630): o arquivo da imagem → a página que a desenha
const COMPARTILHAR = { 'og': 'og.html', 'og-equipamentos': 'og-equipamentos.html' };
const SO = process.argv.slice(2);
const quero = (nome) => !SO.length || SO.includes(nome);

// O Playwright serve os arquivos da marca em memória, sem servidor ou arquivo temporário.
async function renderizar(p, html) {
  await p.route('**/*', route => {
    const { origin, pathname } = new URL(route.request().url());
    if (origin !== 'http://hamburguei.test') return route.abort();
    if (pathname === '/') return route.fulfill({ contentType: 'text/html; charset=utf-8', body: html });
    if (!pathname.startsWith('/public/')) return route.abort();
    return route.fulfill({ path: path.join(RAIZ, pathname) });
  });
  await p.goto('http://hamburguei.test/');
  await p.evaluate(() => document.fonts.ready);
  if (!await p.locator('svg').count()) throw new Error('Carimbo ausente');
}

const pagina = corpo => `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8">
<link rel="stylesheet" href="public/css/fontes.css">
<style>html, body { margin: 0; background: transparent; }</style></head>
<body><script src="public/js/carimbo.js"></script>${corpo}</body></html>`;

(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    // carimbos
    for (const [nome, c] of Object.entries(CARIMBOS)) {
      if (!quero(nome)) continue;
      const p = await b.newPage({ viewport: { width: c.tam + 20, height: c.tam + 20 }, deviceScaleFactor: c.escala });
      await renderizar(p, pagina(`<div id="alvo" style="width:${c.tam}px;height:${c.tam}px;margin:10px"></div>
        <script>document.getElementById('alvo').innerHTML = carimboHamburguei(${JSON.stringify({ ...c, rot: 0 })});</script>`));
      const png = path.join(SAIDA, 'carimbos', `${nome}.png`);
      await (await p.$('#alvo')).screenshot({ path: png, omitBackground: true });
      const webp = png.replace(/\.png$/, '.webp');
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-c:v', 'libwebp', '-pix_fmt', 'yuva420p', '-quality', '84', '-lossless', '0', webp]);
      console.log('ok', nome, Math.round(fs.statSync(png).size / 1024) + 'KB png', Math.round(fs.statSync(webp).size / 1024) + 'KB webp');
      await p.close();
    }
    // imagens do link, 1200×630
    for (const [nome, html] of Object.entries(COMPARTILHAR)) {
      if (!quero(nome)) continue;
      const og = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
      await renderizar(og, fs.readFileSync(path.join(RAIZ, html), 'utf8'));
      await og.screenshot({ path: path.join(SAIDA, `${nome}.jpg`), type: 'jpeg', quality: 88 });
      console.log(`ok ${nome}.jpg`);
      await og.close();
    }
  } finally {
    await b.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });
