// Gera as imagens da página a partir da marca: os carimbos (PNG com fundo transparente, depois WebP)
// e a imagem do link (og.jpg). Uso: node gera-imagens.cjs   (precisa do Playwright da Ratoeira e do ffmpeg)
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const RAIZ = __dirname;
const MARCA = path.resolve(RAIZ, '..', 'marca');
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
};

// página temporária em arquivo (página about:blank não carrega fonte nem script de file://)
const CARIMBO_JS = fs.readFileSync(path.join(MARCA, 'carimbo', 'carimbo.js'), 'utf8');
const TMP = path.join(RAIZ, '.render-tmp.html');
const pagina = (corpo, css = '') => `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8">
<style>
  @font-face { font-family: "Barlow Condensed"; src: url("file://${MARCA}/fontes/BarlowCondensed-Bold.ttf"); font-weight: 700; }
  @font-face { font-family: "Baloo 2"; src: url("file://${MARCA}/fontes/Baloo2.ttf"); font-weight: 400 800; }
  @font-face { font-family: "Nunito"; src: url("file://${MARCA}/fontes/Nunito.ttf"); font-weight: 200 1000; }
  html, body { margin: 0; background: transparent; }
  ${css}
</style></head><body><script>${CARIMBO_JS}</script>${corpo}</body></html>`;

(async () => {
  const b = await chromium.launch();
  // carimbos
  for (const [nome, c] of Object.entries(CARIMBOS)) {
    const p = await b.newPage({ viewport: { width: c.tam + 20, height: c.tam + 20 }, deviceScaleFactor: c.escala });
    fs.writeFileSync(TMP, pagina(`<div id="alvo" style="width:${c.tam}px;height:${c.tam}px;margin:10px"></div>
      <script>document.getElementById('alvo').innerHTML = carimboHamburguei(${JSON.stringify({ ...c, rot: 0 })});</script>`));
    await p.goto('file://' + TMP, { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(300);
    const png = path.join(SAIDA, 'carimbos', `${nome}.png`);
    await (await p.$('#alvo')).screenshot({ path: png, omitBackground: true });
    const webp = png.replace(/\.png$/, '.webp');
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-c:v', 'libwebp', '-pix_fmt', 'yuva420p', '-quality', '84', '-lossless', '0', webp]);
    console.log('ok', nome, Math.round(fs.statSync(png).size / 1024) + 'KB png', Math.round(fs.statSync(webp).size / 1024) + 'KB webp');
    await p.close();
  }
  // og.jpg 1200×630
  const og = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await og.goto('file://' + path.join(RAIZ, 'og.html'), { waitUntil: 'load' });
  await og.evaluate(() => document.fonts.ready);
  await og.waitForTimeout(400);
  await og.screenshot({ path: path.join(SAIDA, 'og.jpg'), type: 'jpeg', quality: 88 });
  console.log('ok og.jpg');
  fs.rmSync(TMP, { force: true });
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
