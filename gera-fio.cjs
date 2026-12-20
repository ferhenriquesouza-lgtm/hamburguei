// Gera o fio de segurança (guilhoché) da capa do passaporte em SVG leve: node gera-fio.cjs
// fio-rosa.svg: a roseta da capa (3 anéis de curvas) com ondas no pé. fio-ondas.svg: ondas pros painéis azuis.
const fs = require('fs');
const f = (n) => (Math.round(n * 10) / 10).toString();
function caminho(pontos) {
  let d = 'M' + f(pontos[0][0]) + ' ' + f(pontos[0][1]);
  for (let i = 1; i < pontos.length; i++) d += 'L' + f(pontos[i][0]) + ' ' + f(pontos[i][1]);
  return d;
}
function rosa() {
  const w = 600, h = 820, cx = w / 2, cy = h * 0.37;
  let d = '';
  for (let anel = 0; anel < 3; anel++) {
    const R = w * (0.17 + anel * 0.095), curvas = 11;
    for (let k = 0; k < curvas; k++) {
      const fase = (k / curvas) * Math.PI * 2, pts = [];
      for (let i = 0; i <= 96; i++) {
        const t = (i / 96) * Math.PI * 2;
        const r = R + Math.sin(t * (7 + anel * 2) + fase) * R * 0.09 + Math.cos(t * 3 - fase) * R * 0.05;
        pts.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]);
      }
      d += caminho(pts) + 'Z';
    }
  }
  for (let k = 0; k < 22; k++) {
    const pts = [], y0 = h * 0.74 + k * 5.2;
    for (let x = 0; x <= w; x += 8) pts.push([x, y0 + Math.sin(x / 30 + k * 0.45) * 8]);
    d += caminho(pts);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice"><path d="${d}" fill="none" stroke="#D9A441" stroke-opacity=".32" stroke-width=".9"/></svg>`;
}
function ondas() {
  const w = 1440, h = 900;
  let d = '';
  for (let k = 0; k < 46; k++) {
    const pts = [], y0 = (k / 46) * h;
    for (let x = 0; x <= w; x += 12) pts.push([x, y0 + Math.sin(x / 80 + k * 0.33) * 20 + Math.sin(x / 26 - k) * 3]);
    d += caminho(pts);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice"><path d="${d}" fill="none" stroke="#D9A441" stroke-opacity=".14" stroke-width="1"/></svg>`;
}
fs.writeFileSync('public/img/fio-rosa.svg', rosa());
fs.writeFileSync('public/img/fio-ondas.svg', ondas());
for (const a of ['public/img/fio-rosa.svg', 'public/img/fio-ondas.svg']) {
  const b = fs.readFileSync(a);
  console.log(a, Math.round(b.length / 1024) + ' KB', '(comprimido ~' + Math.round(require('zlib').gzipSync(b).length / 1024) + ' KB)');
}
