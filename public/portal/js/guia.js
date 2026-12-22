const $=s=>document.querySelector(s),msg=$('#status'),form=$('form'),btn=$('#acao'),params=new URLSearchParams(location.search),slug=params.get('casa');
const url='/api/guia'+(slug?'?casa='+encodeURIComponent(slug):'');
const normal=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
async function iniciar(){
 const r=await fetch(url),d=await r.json();
 if(!r.ok){msg.textContent=d.erro;return}
 if(slug){
  $('#buscar').hidden=$('#busca').hidden=true;btn.dataset.cta='principal';
  $('h1').textContent=d.nome;
  document.title=d.nome+' • '+d.cidade+' | Hamburguei';
  $('#local').textContent=d.cidade+' • '+d.uf;
  msg.textContent=d.minha?'Você é o responsável confirmado.':d.vinculada?'Responsável confirmado pela equipe.':d.pedido==='pendente'?'Seu pedido aguarda revisão.':d.pedido==='recusado'?'Pedido recusado. Confira o contato antes de reenviar.':'Esta página ainda não tem responsável confirmado.';
  fichaPublica(d,slug);
  if(d.vinculada||d.pedido==='pendente')return;
  btn.hidden=false;
  btn.href='conta?voltar='+encodeURIComponent('guia?casa='+slug);
  if(d.logado)btn.onclick=e=>{e.preventDefault();form.hidden=false;form.querySelector('input').focus()};
  form.onsubmit=async e=>{
   e.preventDefault();form.querySelector('button').disabled=true;
   try{
    const res=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({telefone:form.querySelector('input').value})});
    const a=await res.json();
    if(a.ok){form.hidden=btn.hidden=true;msg.textContent='Seu pedido aguarda revisão.'}
    else msg.textContent=a.erro;
   }catch{msg.textContent='Confira a conexão e tente novamente.'}
   finally{form.querySelector('button').disabled=false}
  };
  return;
 }
 d.sort((a,b)=>Number(!!(b.menu||b.ifood))-Number(!!(a.menu||a.ifood)));
 let aprovadas=[];
 const rota=params.has('rota');
 if(rota){$('h1').textContent='Minha rota';$('#nota').textContent='Casas salvas neste navegador.'}
 const input=$('#busca input'),more=$('#mais'),list=$('#lista');
 if(!input.value)input.value=[params.get('nome'),params.get('cidade')].filter(Boolean).join(' ');
 if(params.has('pedir'))$('h1').textContent='Onde pedir online?';
 let limit=6;
 if(!rota&&!params.has('pedir'))fetch('/api/casas').then(r=>r.json()).then(a=>{aprovadas=a.casas||[];render()}).catch(()=>{});
 
 function render(){
  const terms=normal(input.value).split(' ');
  const saved=rota?JSON.parse(localStorage.getItem("hg-rota")||"[]"):[];const hits=d.filter(c=>(!params.has("pedir")||c.menu||c.ifood)&&(!rota||saved.includes(c.slug))&&terms.every(t=>c.busca.includes(t)));
  const outras=aprovadas.filter(c=>terms.every(t=>normal(c.nome+' '+c.cidade+' '+c.estado).includes(t)));
  $('#aprovadas').replaceChildren(...outras.map(c=>{const p=document.createElement('p');p.textContent=c.nome+' • '+c.endereco+', '+c.cidade+' '+c.estado;return p}));
  const count=hits.length+outras.length;
  msg.textContent=count?count+' casas encontradas':rota?'Sua rota está vazia. Abra uma casa e toque em “Quero conhecer”.':'Nenhuma casa encontrada. Tente outro nome ou cidade.';
  list.replaceChildren(...hits.slice(0,limit).map(c=>{
   const a=document.createElement('a'),b=document.createElement('b');
   a.href='guia?casa='+c.slug;a.textContent=c.cidade+' • '+c.uf;b.textContent=c.nome;a.append(b);
   if(c.slug==='original-andradina'){const img=new Image();img.src='img/casas/original-1000.webp';img.alt='Burguer Original';a.prepend(img)}
   if(!c.menu&&!c.ifood)a.append('Dados a confirmar');else a.append(document.createElement('br'),[c.menu?'Cardápio digital':'',c.ifood?'iFood':''].filter(Boolean).join(' • '));
   return a
  }));
  more.hidden=limit>=hits.length;
 }
 $('#buscar').onclick=()=>{render();msg.scrollIntoView();};
 input.onkeydown=e=>{if(e.key==='Enter')$('#buscar').click()};input.oninput=()=>{limit=6;render()};more.onclick=()=>{limit+=9;render()};render();
}
iniciar().catch(()=>msg.textContent='Não conseguimos consultar o guia agora.');
