(() => {
  const {viajante,casa} = exemplo;
  const nome=portal.parametros.get('de');
  const posts=exemplo.avaliacoes.filter(a=>a.nome===nome);
  if(nome!==viajante.nome && posts.length){
    // O nome que aparece vem da lista de avaliações, nunca diretamente da URL.
    const autor=posts[0].nome;
    const local=Object.keys(exemplo.viajantesDe).find(l=>exemplo.viajantesDe[l].some(([n])=>n===autor));
    const qtd=local?exemplo.viajantesDe[local].find(([n])=>n===autor)[1]:
      exemplo.placares.flat().find(([,n])=>n===autor)?.[2];
    const favoritas=exemplo.casas.filter(c=>c.fasNomes.includes(autor));
    const titulo='Passaporte de '+autor;
    document.title=titulo+' | Hamburguei';
    const main=document.querySelector('main');
    main.classList.add('publico');
    main.innerHTML=`<header>
      <h1>${titulo}</h1>
      ${local?'<p>'+local+'</p>':''}
      ${qtd?'<p><strong>'+qtd+' casas em dezembro</strong></p>':''}
      ${favoritas.length?'<h2>Fã de</h2><div class="casas-fa">'+favoritas.map(c=>'<a class="texto-link" href="'+portal.urlCasa(c)+'">'+c.nome+'</a>').join('')+'</div>':''}
      </header><section><h2>Posts de ${autor}</h2>${posts.map((a,i)=>portal.relato(a,i===0)).join('')}</section>`;
    return;
  }
  const livro = document.querySelector('.livro');
  const visitas = viajante.visitas.slice().reverse();
  const giros = [-11,6,-5,10,-8,5];
  for(const visita of visitas){
      const selo = document.createElement('button');
      selo.className='selo';
      selo.setAttribute('aria-label','Ver carimbo nº '+visita.num+', '+visita.nome+', '+visita.cidade+', '+visita.dia+' de dezembro de 2026');
      selo.innerHTML=portal.carimbo(visita,230,giros[visita.num-1]);
      selo.addEventListener('click',()=>{
        const link = '<a href="'+portal.urlCasa(exemplo.casas.find(c=>c.nome===visita.nome))+'" class="botao">Ver a hamburgueria</a>';
        portal.abrir(visita.nome,visita.cidade+', '+visita.dia+' de dezembro de 2026.',
          '<span class="selo carimba" style="--giro:0deg">'+portal.carimbo(visita,248,giros[visita.num-1])+'</span>'+link);
      });
    livro.append(selo);
  }
  document.querySelector('.posicao dl').innerHTML=viajante.posicoes.map(([onde,n])=>
    '<div><dt>'+onde+'</dt><dd>'+n+'º</dd></div>').join('');
  // O perfil tem quatro abas: os carimbos, as fotos que ela postou e as notas que ela deu.
  const dela=exemplo.avaliacoes.filter(a=>a.nome===viajante.nome).sort((a,b)=>b.dia-a.dia);
  const dia=a=>String(a.dia).padStart(2,'0')+'/12/2026';
  document.getElementById('aba-fotos').querySelector('.galeria').innerHTML=dela.map(a=>
    '<button type="button" aria-label="Ampliar foto de '+a.casa.nome+', '+dia(a)+'">'+portal.foto(a.foto)+'</button>').join('');
  document.getElementById('aba-fotos').querySelectorAll('.galeria button').forEach((botao,i)=>botao.addEventListener('click',()=>{
    const a=dela[i],foto=botao.querySelector('img').cloneNode();
    foto.sizes='(min-width: 880px) 800px, 92vw';
    foto.loading='eager';
    portal.abrir(a.casa.nome,a.casa.cidade+', '+a.dia+' de dezembro de 2026.',
      foto.outerHTML+'<a href="'+portal.urlCasa(a.casa)+'" class="botao">Ver a hamburgueria</a>');
  }));
  document.getElementById('aba-notas').querySelector('.depoimentos').innerHTML=dela.map(a=>`
    <figure>
      <figcaption>
        <a class="texto-link" data-cta="parada" href="${portal.urlCasa(a.casa)}">${a.casa.nome}</a>
        <span class="comprovante"><span class="selo" aria-hidden="true">${portal.carimbo({...a.casa,dia:a.dia},44)}</span><span>${a.casa.cidade}, <time datetime="2026-12-${String(a.dia).padStart(2,'0')}">${dia(a)}</time></span><span class="etiqueta">nota ${a.nota}</span></span>
      </figcaption>
      <blockquote>“${a.texto}”</blockquote>
    </figure>`).join('');
  document.querySelector('#recados').append(...exemplo.recados.map(([nome,texto])=>portal.fala(nome,texto)));
  // Amigos, casas de que ela é fã e a sorte de hoje (a casa mais perto em que ela ainda não carimbou).
  document.querySelector('.amigos').innerHTML=viajante.amigosPerto.map(nome=>
    '<li><span class="inicial" aria-hidden="true" data-inicial="'+nome[0]+'"></span>'+nome.split(' ')[0]+'</li>').join('')+
    '<li class="mais">mais '+(viajante.amigos-viajante.amigosPerto.length)+'</li>';
  document.querySelector('.casas-fa').innerHTML=viajante.fa.map(c=>'<a class="texto-link" href="'+portal.urlCasa(c)+'">'+c.nome+'</a>').join('');
  const sorte=document.querySelector('.sorte');
  sorte.href=portal.urlCasa(viajante.sorte);
  sorte.textContent='Sorte de hoje: '+viajante.sorte.artigo+' '+viajante.sorte.nome+' fica a '+viajante.sorte.distancia+' e ainda não tem o seu carimbo.';
  const abas=[...document.querySelectorAll('[data-aba]')];
  function abrirAba(nome) {
    for(const b of abas) {
      const ativa=b.dataset.aba===nome;
      b.ariaPressed=String(ativa);
      document.getElementById('aba-'+b.dataset.aba).hidden=!ativa;
    }
  }
  abas.forEach(b=>b.addEventListener('click',()=>abrirAba(b.dataset.aba)));
  if(abas.some(b=>b.dataset.aba===portal.parametros.get('aba'))) abrirAba(portal.parametros.get('aba'));
  document.querySelector('.conquistas ol').innerHTML=viajante.conquistas.map(([titulo,indice])=>{
    const v=viajante.visitas[indice];
    return `<li><h3>${titulo}</h3><p>${v.nome}, em ${v.cidade}</p><time datetime="2026-12-${String(v.dia).padStart(2,'0')}">${v.dia} de dezembro</time></li>`;
  }).join('');
})();
