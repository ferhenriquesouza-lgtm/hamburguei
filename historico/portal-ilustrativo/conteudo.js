(() => {
  // Esta tela é o conteúdo da comunidade "Faço em casa": a receita em destaque, o caderno e as novidades.
  const {caderno,novidades}=exemplo;
  const data=dia=>'<time datetime="2026-12-'+dia+'">'+dia+' de dezembro de 2026</time>';
  const parada=c=>'<a class="texto-link" data-cta="parada" href="'+portal.urlCasa(c)+'">'+c.nome+' · '+c.cidade+'</a>';
  // Cada receita do caderno leva a etiqueta de assunto e a marca de vídeo. O vídeo ainda não existe:
  // o toque abre o aviso, e o botão dele desce até a receita escrita daquele cartão.
  document.querySelector('.recortes').innerHTML=caderno.map(([nome,foto,texto],i)=>
    `<article id="caderno-${i+1}"><figure>${portal.foto(foto)}${portal.assunto('Receita')}<button class="video" type="button" data-abrir="video" data-destino="#caderno-${i+1}">${portal.icon('video')}vídeo · 1 min</button></figure><div><h3>${nome}</h3><p>${texto}</p></div></article>`).join('');
  // O título do bloco conta as novidades que existem nos dados.
  const n=novidades.length;
  document.querySelector('.noticias h2').textContent=(n===1?'1 novidade de ':n+' novidades de ')+exemplo.mes.split(' ')[0];
  document.querySelector('.novidades').innerHTML=novidades.map(([dia,c,texto],i)=>
    `<article><figure>${portal.foto(c.foto)}${portal.assunto(i?'Novidade':'Casa nova')}</figure><div class="centro">${data(dia)}<h3>${i?'Lançamento em Andradina':'Inauguração em Campo Grande'}</h3><p>${texto}</p>${parada(c)}</div></article>`).join('');
})();
