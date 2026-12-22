import { build, transform } from 'esbuild';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

const ler = (path) => readFile(path, 'utf8');
let pagina = await ler('portal/pagina.html');
async function salvar(chave, arquivo, texto) {
  const versao = createHash('sha256').update(texto).digest('hex').slice(0, 12);
  pagina = pagina.replaceAll('{{' + chave + '}}', versao);
  await writeFile('public/portal/' + arquivo, texto);
}
const comuns = ['fontes', 'escala', 'tokens', 'base'];
async function juntarCSS(folhas) {
  const estilos = await Promise.all(
    folhas.map((nome) => ler((nome === 'guia' ? 'portal/' : 'public/portal/css/') + nome + '.css')),
  );
  const css = await transform(estilos.join('\n'), { loader: 'css', minify: true });
  return css.code;
}
await salvar('css', 'css/portal.css', await juntarCSS([...comuns, 'guia', 'ficha', 'inicio-real']));
await writeFile('public/portal/css/acesso.css', await juntarCSS([...comuns, 'componentes', 'conta']));
await writeFile('public/portal/css/cadastro.css', await juntarCSS([...comuns, 'conta']));
for (const tela of ['inicio', 'detalhe']) {
  const compilado = await build({
    entryPoints: ['portal/' + tela + '.js'],
    bundle: true,
    format: 'esm',
    target: 'es2020',
    minify: true,
    write: false,
  });
  await salvar(tela, 'js/' + tela + '.js', compilado.outputFiles[0].text);
}
for (const destino of ['public/index.html', 'public/portal/guia.html']) {
  await writeFile(
    destino,
    pagina.replace('<head>', '<head><!-- Gerado de portal/pagina.html via npm run build -->'),
  );
}
