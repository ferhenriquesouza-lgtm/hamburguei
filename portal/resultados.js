export function cartao(casa) {
  const link = document.createElement('a');
  link.href = 'guia?casa=' + encodeURIComponent(casa.slug);
  if (casa.slug === 'original-andradina') {
    const imagem = new Image();
    imagem.src = 'img/casas/original-1000.webp';
    imagem.alt = 'Burguer Original';
    imagem.loading = 'lazy';
    imagem.decoding = 'async';
    link.append(imagem);
  }
  const nome = document.createElement('b');
  nome.textContent = casa.nome;
  link.append(casa.cidade + ' • ' + casa.uf, nome);
  const canais = [casa.menu && 'Cardápio digital', casa.ifood && 'iFood'].filter(Boolean);
  if (canais.length) link.append(document.createElement('br'), canais.join(' • '));
  else link.append('Dados a confirmar');
  return link;
}

export function cadastro(casa) {
  const p = document.createElement('p');
  p.textContent = casa.nome + ' • ' + casa.endereco + ', ' + casa.cidade + ' ' + casa.estado;
  return p;
}
