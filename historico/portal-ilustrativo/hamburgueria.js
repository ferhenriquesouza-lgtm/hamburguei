(() => {
  const casa=portal.selecionada;
  document.querySelector('[data-valor="casa.endereco"]').parentElement.insertAdjacentHTML('beforeend',portal.rotaMapa(casa));
  const $=s=>document.querySelector(s);
  const visita=exemplo.viajante.visitas.find(v=>v.nome===casa.nome);
  const carimbar='carimbar.html?casa='+casa.id;
  $('[data-cta=principal]').href=carimbar;
  $('[data-cta=mapa]').href='explorar.html?'+new URLSearchParams({nome:casa.nome,cidade:casa.cidade})+'#mapa';
  if(casa.titulo) $('.disco .selo').innerHTML=portal.carimboTitulo(casa);
  else $('.disco').hidden=true;
  if(visita) $('.visita').textContent='Você carimbou aqui em '+visita.dia+' de dezembro.';
  else $('.visita').hidden=true;
  if(casa!==exemplo.casa){
    document.title=casa.nome+' em '+casa.cidade+' | Hamburguei';
    $('.capa-casa img').outerHTML=portal.foto(casa.foto,true);
    $('.pedidos').hidden=$('.album').hidden=true;
    $('.beneficio').hidden=!casa.parceira;
  }
  $('#conta-fas').dataset.base=casa.fas;
  $('.fas-da-casa').innerHTML=portal.discos(casa.fasNomes);
  $('.avaliacoes').hidden=!casa.avaliacoes.length;
  $('.depoimentos').innerHTML=casa.avaliacoes.map(a=>`
    <figure>
      <figcaption>
        <span class="inicial" aria-hidden="true" data-inicial="${a.nome[0]}"></span>
        <strong>${a.nome}</strong>
        <span>carimbou em ${a.dia} de dezembro</span>
        <b>nota ${a.nota}</b>
      </figcaption>
      <blockquote>“${a.texto}”</blockquote>
    </figure>`).join('');
  // Quem já avaliou altera apenas o próprio texto, sem gerar um segundo voto.
  const meu=casa.avaliacoes.findIndex(a=>a.nome===exemplo.viajante.nome);
  const abrir=$('[data-cta=avaliar]'),form=$('#escrever'),campo=form.querySelector('input');
  abrir.onclick=()=>{
    if(meu<0){location.href=carimbar;return}
    form.hidden=!form.hidden;
    abrir.ariaExpanded=String(!form.hidden);
    if(!form.hidden){
      campo.value=$('.depoimentos').children[meu].querySelector('blockquote').textContent.slice(1,-1);
      campo.focus();
    }
  };
  form.onsubmit=e=>{
    e.preventDefault();
    if(!campo.value.trim()||meu<0)return;
    const texto=$('.depoimentos').children[meu].querySelector('blockquote');
    texto.textContent='“'+campo.value.trim()+'”';
    form.hidden=true;
    abrir.ariaExpanded='false';
    abrir.focus();
    texto.scrollIntoView({block:'center'});
  };
  document.querySelectorAll('.galeria button').forEach(botao=>{
    botao.addEventListener('click',()=>{
      const foto=botao.querySelector('img').cloneNode();
      foto.sizes='(min-width: 880px) 800px, 92vw';
      foto.loading='eager';
      portal.abrir(casa.nome,foto.alt,foto.outerHTML);
    });
  });
})();
