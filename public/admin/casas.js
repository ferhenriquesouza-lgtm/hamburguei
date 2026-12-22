const area=document.querySelector('#casas'),estado=document.querySelector('#estado');
async function carregar(){
  const r=await fetch('/api/admin/casas',{credentials:'same-origin'});
  if(r.status===401){location.href='/admin/';return}
  const dados=await r.json();
  if(!dados.ok){estado.textContent='Não foi possível abrir a revisão.';return}
  const pendentes=dados.casas.filter(c=>c.estado_cadastro==='pendente');
  estado.textContent=pendentes.length+' casa(s) aguardando revisão';
  area.replaceChildren(...pendentes.map(c=>{
    const artigo=document.createElement('article');
    const titulo=document.createElement('h2');titulo.textContent=c.nome;
    const detalhes=document.createElement('p');detalhes.textContent=`${c.endereco} · ${c.cidade}, ${c.estado} · CNPJ ${c.cnpj||'não informado'} · WhatsApp ${c.whatsapp}`;
    const pessoa=document.createElement('p');pessoa.textContent=`Enviada por ${c.responsavel} (${c.email}) em ${c.criado_em}`;
    artigo.append(titulo,detalhes,pessoa);
    for(const [rotulo,novoEstado] of [['Aprovar','aprovada'],['Recusar','recusada']]){
      const botao=document.createElement('button');botao.type='button';botao.textContent=rotulo;
      botao.addEventListener('click',async()=>{
        botao.disabled=true;
        const resposta=await fetch('/api/admin/casas/revisar',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:c.id,estado:novoEstado})}).then(r=>r.json()).catch(()=>({ok:false}));
        if(resposta.ok)carregar();else{estado.textContent='Não foi possível revisar esta casa.';botao.disabled=false}
      });artigo.append(botao)
    }
    return artigo
  }))
}
carregar().catch(()=>estado.textContent='Não foi possível carregar as casas.');
async function vinculos(){
 const area=document.querySelector('#vinculos');
 const r=await fetch('/api/admin/vinculos');
 if(!r.ok){area.textContent='Entre novamente no painel.';return}
 const pedidos=await r.json();
 area.textContent=pedidos.length?'':'Nenhum pedido pendente.';
 for(const p of pedidos){
  const card=document.createElement('article');
  card.textContent=[p.nome,p.cidade,p.cnpj,p.pessoa,p.email,p.contato].join(' · ');
  for(const s of ['aprovado','recusado']){
   const b=document.createElement('button');
   b.textContent=s==='aprovado'?'Confirmar responsável':'Recusar';
   b.onclick=async()=>{
    if(!confirm('Marcar o pedido de '+p.pessoa+' como '+s+'?'))return;
    const a=await fetch('/api/admin/vinculos',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:p.id,situacao:s})}).then(x=>x.json());
    if(!a.ok)alert('Confira a sessão e atualize a lista.');
    await vinculos()
   };
   card.append(b)
  }
  area.append(card)
 }
}
vinculos();
