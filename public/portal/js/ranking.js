(() => {
  const {viajante,placares,casas:todas,cidade:minhaCidade,locais,viajantesDe,avaliacoes,turma,maisCarimbadas,torcida}=exemplo;
  const quadro=document.querySelector('.quadro');
  const botoes=document.querySelectorAll('[data-tipo],[data-regiao]');
  const fichas=document.querySelector('.cidades .opcoes');
  const costura=document.querySelector('.placar .costura'),frases=document.querySelector('.torcida'),gente=document.querySelector('.gente');
  // "local" é a cidade do painel. Começa na da Lia e troca pelas fichas de "Outras cidades".
  let casas=portal.parametros.get('tipo')==='casas',regiao=0,local=minhaCidade;
  const nomeDe=c=>c.split(',')[0],ufDe=c=>c.slice(-2);
  const noRecorte=c=>[c===local,ufDe(c)===ufDe(local),true][regiao];
  // Os Viajantes do recorte. Na cidade e no estado da Lia vale o retrato com a posição dela.
  // Nos outros, entra quem mora lá, do que tem mais casas no mês pro que tem menos.
  function viajantes() {
    if(regiao===2||(regiao===1?ufDe(local)===ufDe(minhaCidade):local===minhaCidade)) return placares[regiao];
    return locais.filter(noRecorte).flatMap(l=>viajantesDe[l]).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([nome,n],i)=>[i+1,nome,n]);
  }
  function atualizar() {
    botoes.forEach(b=>b.ariaPressed=String(b.dataset.tipo?(b.dataset.tipo==='casas')===casas:Number(b.dataset.regiao)===regiao));
    const [onde,posicao]=viajante.posicoes[regiao];
    const falta=placares[regiao].find(([p])=>p===posicao-1)[2]+1-viajante.visitas.length;
    document.querySelector('.minha-posicao strong').textContent=posicao+'º';
    document.querySelector('.minha-posicao p').textContent='Você está em '+['Andradina','todo o estado de SP','todo o Brasil'][regiao]+'. '+(falta===1?'Mais 1 casa nova':'Mais '+falta+' casas novas')+' e você sobe uma posição.';
    // Na aba do título, a primeira linha é a dona: leva o carimbo pequeno ao lado do nome.
    const marca='<i class="selo" aria-hidden="true">'+carimboHamburguei({nome:'',cidade:'',data:'',tam:28,rot:-8})+'</i>';
    const votadas=todas.filter(c=>noRecorte(c.cidade)).sort((a,b)=>b.votos-a.votos).slice(0,5);
    const linhas=casas?votadas.map((c,i)=>[i+1,`<a href="${portal.urlCasa(c)}">${i?'':marca}${c.nome}<small>${c.cidade}</small></a>`,c.votos]):viajantes();
    const titulo=casas?'O hambúrguer perfeito '+['de '+nomeDe(local),'do estado de '+ufDe(local),'do Brasil'][regiao]:'Viajantes em '+[nomeDe(local),'todo o estado de '+ufDe(local),'todo o Brasil'][regiao];
    quadro.innerHTML=portal.tabela(titulo,['Posição',casas?'Casa':'Viajante',casas?'Votos':'Casas'],linhas.map(([n,nome,q])=>[n+'º',nome,q]))+
      (casas&&linhas.length>1?'<p>A primeira é a dona do título, e as outras estão na disputa.</p>':'');
    [...quadro.querySelectorAll('tbody tr')].forEach((tr,i)=>{
      if(!casas&&linhas[i][1]===viajante.nome)tr.classList.add('lia');
      if(casas&&!i)tr.classList.add('dona');
      if(i&&linhas[i][0]>linhas[i-1][0]+1)tr.classList.add('salto');
    });
    document.querySelectorAll('[data-regra]').forEach(el=>el.hidden=(el.dataset.regra==='casas')!==casas);
    // A costura de padrão e a torcida são da aba do título. A torcida fala da disputa de uma cidade.
    costura.hidden=!casas;
    frases.hidden=!casas||regiao>0;
    if(!frases.hidden) [frases.querySelector('strong').textContent,frases.querySelector('p').textContent]=torcida(votadas);
    // Os Viajantes de dezembro são os quatro primeiros da cidade da Lia.
    gente.hidden=casas||regiao>0||local!==minhaCidade;
    fichas.innerHTML=locais.filter(l=>l!==local).map(l=>'<button type="button" data-cidade="'+l+'">'+l+'</button>').join('');
  }
  botoes.forEach(b=>b.onclick=()=>{
    if(b.dataset.tipo)casas=b.dataset.tipo==='casas';
    else regiao=Number(b.dataset.regiao);
    atualizar();
  });
  // Tocar numa cidade troca a cidade do painel, que volta pro recorte da cidade e aparece na tela.
  fichas.addEventListener('click',e=>{
    const ficha=e.target.closest('[data-cidade]');
    if(!ficha) return;
    local=ficha.dataset.cidade;regiao=0;
    atualizar();
    document.querySelector('[data-regiao="0"]').focus({preventScroll:true});
    quadro.scrollIntoView({block:'start'});
  });
  // Viajantes de dezembro: o disco de cada um e, ao lado, a foto do último post. Quem não postou fica só com o disco.
  gente.querySelector('ul').innerHTML=exemplo.viajantes.map(([nome])=>{
    const post=avaliacoes.filter(a=>a.nome===nome).sort((a,b)=>b.dia-a.dia)[0];
    const destino=post&&(turma.posts.includes(post)?'comunidade.html#post-'+post.id:portal.urlCasa(post.casa)+'#avaliacoes');
    return '<li><span class="inicial" aria-hidden="true" data-inicial="'+nome[0]+'"></span>'+
      (post?'<a href="'+destino+'" aria-label="Ver o último post de '+nome+'">'+portal.foto(post.foto,false,'72px')+'</a>':'')+
      '<span>'+nome.split(' ')[0]+'</span></li>';
  }).join('');
  // Listas de dezembro: o numeral grande, a casa e os carimbos. A segunda lista diz também a cidade.
  document.querySelectorAll('.lista').forEach((lista,i)=>{
    const itens=maisCarimbadas[i];
    lista.querySelector('h3').textContent=i?itens.length+' casas pra pegar estrada':'As '+itens.length+' casas mais carimbadas de '+nomeDe(minhaCidade);
    lista.querySelector('ol').innerHTML=itens.map((c,n)=>`<li><a href="${portal.urlCasa(c)}"><span class="numero" aria-hidden="true">0${n+1}</span><b>${c.nome}</b><small>${i?c.cidade+' · ':''}${c.carimbos} carimbos</small></a></li>`).join('');
  });
  atualizar();
  // O painel está montado: sai a marca que guardava o lugar da aba do título.
  delete document.documentElement.dataset.aba;
})();
