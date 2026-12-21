(() => {
  const {comunidades,turma}=exemplo;
  document.querySelector('.caderneta .discos').innerHTML=portal.discos(turma.gente);
  // A da cidade fica na capa. As outras seis vêm em dois grupos de três: uma maior e duas menores em cada um.
  // Só duas abrem uma tela (a de Andradina e a "Faço em casa"); as demais avisam que ainda não abriram.
  const cartao=(c,media)=>`<article class="turma placa${media?' media':''}" id="${c.id}">
    ${portal.foto(c.foto,false,media?'(min-width: 760px) 600px, 92vw':'(min-width: 760px) 200px, 35vw')}
    <div>
      <h2>${c.destino?`<a href="${c.destino}">${c.nome}</a>`:`<button type="button" data-abrir="turma">${c.nome}</button>`}</h2>
      <p>${c.frase}</p>
      <small>${c.membros.toLocaleString('pt-BR')} membros</small>
    </div>
  </article>`;
  const por=id=>comunidades.find(c=>c.id===id);
  const grupos=document.querySelectorAll('.grupo');
  grupos[0].innerHTML=cartao(por('fritas'),true)+cartao(por('picles'))+cartao(por('mesmo'));
  grupos[1].innerHTML=cartao(por('casa'),true)+cartao(por('cebola'))+cartao(por('estrada'));
})();
