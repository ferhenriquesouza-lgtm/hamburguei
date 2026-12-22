const procura=document.querySelector('.procura');
procura.querySelector('datalist').replaceChildren(...exemplo.locais.map(l=>new Option(l,l)));
procura.cidade.value=exemplo.cidade;
const onde=procura.querySelector('[data-cta=onde]');
onde.onclick=()=>{
  const ir=achou=>location.href='explorar.html?perto=1&onde='+(achou?'eu':'centro');
  if(!navigator.geolocation) return ir(false);
  onde.disabled=true;
  navigator.geolocation.getCurrentPosition(p=>{
    try {sessionStorage.setItem('hamburguei-onde',JSON.stringify({lat:p.coords.latitude,lng:p.coords.longitude}))} catch(erro) {return ir(false)}
    ir(true);
  },()=>ir(false),{timeout:8000,maximumAge:60000});
};
addEventListener('pageshow',()=>onde.disabled=false);

const {casaNova,frases,turma}=exemplo.semana;
const [nome,quantas]=exemplo.viajantes[0];
const {foto,assunto,urlCasa}=portal;
document.querySelector('.mosaico').innerHTML=`
  <figure class="peca disputa">
    <span class="costura" aria-hidden="true"></span>
    ${assunto('Título de dezembro')}
    <p><strong>${frases[0]}</strong></p>
    <p>Só vota quem tem o carimbo da casa.</p>
    <a class="texto-link" data-cta="disputa" href="ranking.html?tipo=casas">Ver a disputa</a>
  </figure>
  <figure class="peca nova">
    ${foto(casaNova.foto,false,'260px')}${assunto('Casa nova')}
    <h3><a class="texto-link" data-cta="casa-nova" href="${urlCasa(casaNova)}">${casaNova.nome}</a></h3>
    <p>Abriu na feira de Campo Grande, MS, e o pedido sai pela janela.</p>
  </figure>
  <figure class="peca alta">
    ${assunto('Comunidade em alta')}
    <h3><a class="texto-link" data-cta="turma" href="comunidades.html#${turma.id}">${turma.nome}</a></h3>
    <p>${turma.frase}</p>
    <strong>${turma.membrosTexto} pessoas</strong>
  </figure>
  <figure class="peca lider">
    ${assunto('Ranking de dezembro')}
    <p>${nome} é quem mais carimbou em Andradina: ${quantas} casas no mês.</p>
    <a class="texto-link" data-cta="ranking" href="ranking.html">Ver o ranking</a>
  </figure>`;

const perto=document.getElementById('perto'), clube=document.getElementById('clube');
perto.querySelector('.arredores').innerHTML=exemplo.casas.filter(c=>c.cidade===exemplo.cidade).map(c=>`
  <a class="vizinha" href="${urlCasa(c)}">
    ${foto(c.foto,false,'260px')}
    <h3>${c.nome}</h3>
    <span>${c.bairro}, a ${c.distancia}</span>
    <span>${c.estado}</span>
    <strong>nota ${c.nota} de ${c.votos} pessoas</strong>
  </a>`).join('');

const [lia,dani,iara]=exemplo.posts;
perto.insertAdjacentHTML('beforebegin',portal.relato(lia));
clube.insertAdjacentHTML('beforebegin',portal.relato(dani));
clube.insertAdjacentHTML('afterend',portal.relato(iara));

// Manter o foco, as reações e os campos ao passar de uma coluna para duas.
const larga=matchMedia('(min-width: 1000px)'), lateral=document.querySelector('.rede aside');
lateral.querySelector('p').textContent=frases.join(' ');
function organizar(){
  const foco=document.activeElement;
  lateral.hidden=!larga.matches;
  if(larga.matches){
    lateral.prepend(perto);
    lateral.append(clube);
  } else {
    document.getElementById('post-'+lia.id).after(perto);
    document.getElementById('post-'+dani.id).after(clube);
  }
  if(perto.contains(foco)||clube.contains(foco))foco.focus({preventScroll:true});
}
larga.addEventListener('change',organizar);
organizar();

// No celular só a peça encaixada abre o texto. As outras viram prévias clicáveis.
// Clique ou seta encaixa a peça. Tab também alcança cada uma, inclusive a última.
for(const fila of document.querySelectorAll('.fileira')){
  const itens=[...fila.children], estreita=matchMedia('(max-width:759px)');
  const inicio=item=>item.offsetLeft-itens[0].offsetLeft;
  function atualizar(){
    const atual=itens.reduce((a,b)=>Math.abs(inicio(a)-fila.scrollLeft)<=Math.abs(inicio(b)-fila.scrollLeft)?a:b);
    for(const item of itens){
      const previa=estreita.matches && item!==atual;
      item.classList.toggle('previa',previa);
      if(item.tagName==='FIGURE'){
        if(previa)item.tabIndex=0;else item.removeAttribute('tabindex');
      }
    }
  }
  fila.addEventListener('keydown',e=>{
    if(!['ArrowRight','ArrowLeft'].includes(e.key))return;
    e.preventDefault();
    const i=itens.findIndex(x=>x.contains(e.target));
    const atual=i<0?itens.findIndex(x=>inicio(x)>=fila.scrollLeft-1):i;
    const destino=itens[atual+(e.key==='ArrowRight'?1:-1)];
    if(!destino)return;
    fila.scrollLeft=inicio(destino);
    atualizar();
    (destino.querySelector('a')||destino).focus({preventScroll:true});
  });
  itens.forEach(item=>{
    if(item.tagName==='FIGURE')item.setAttribute('aria-label',item.querySelector('.assunto').textContent);
    else item.setAttribute('aria-label',item.innerText.replace(/\s+/g,' '));
    function encaixar(){fila.scrollLeft=inicio(item);atualizar()}
    item.addEventListener('click',e=>{
      if(item.classList.contains('previa')){e.preventDefault();encaixar()}
    });
    item.addEventListener('focus',()=>{
      if(!item.classList.contains('previa')||!item.matches(':focus-visible'))return;
      encaixar();
      item.querySelector('a')?.focus({preventScroll:true});
    });
  });
  fila.addEventListener('scroll',atualizar,{passive:true});
  new ResizeObserver(atualizar).observe(fila);
  atualizar();
}
