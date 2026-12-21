(() => {
  const {turma}=exemplo;
  document.querySelector('.caderneta .discos').innerHTML=portal.discos(turma.gente);
  document.querySelector('#falas').append(...turma.falas.map(([nome,texto])=>portal.fala(nome,texto)));
  // As fotos que os membros postaram são os posts de Andradina: um maior, um par e mais um maior.
  const [primeiro,segundo,terceiro,ultimo]=turma.posts;
  const destaques=document.querySelectorAll('.mural .destaque');
  destaques[0].innerHTML=portal.post(primeiro,{grande:true,sizes:'(min-width: 760px) 560px, 92vw'});
  document.querySelector('.mural .posts').innerHTML=portal.post(segundo)+portal.post(terceiro);
  destaques[1].innerHTML=portal.post(ultimo,{grande:true,sizes:'(min-width: 760px) 560px, 92vw'});
})();
