(() => {
  const {cidade,casas,locais,centro}=exemplo;
  const campo=document.querySelector('#cidade');
  const nome=document.querySelector('#nome');
  const fichas=document.querySelector('.cidades .opcoes');
  // A primeira casa do resultado (a do botão principal) fica num capítulo e as outras no seguinte.
  const [primeira,demais]=document.querySelectorAll('.resultados ol');
  const filtros=[...document.querySelectorAll('[data-filtro]')];
  const principal=document.querySelector('[data-cta="principal"]');
  const moldura=document.querySelector('.mapa');
  const onde=document.querySelector('[data-cta=onde]');
  const legenda=document.querySelector('.resultados p');
  const ativo=chave=>filtros.some(b=>b.dataset.filtro===chave && b.ariaPressed==='true');
  const normaliza=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
  // O mapa de rua (Leaflet com os quadros do OpenStreetMap) só aparece quando carrega de verdade.
  // Até lá, e sempre que ele falhar, fica o mapa desenhado.
  let rua=null,camada=null,voce=null,naTela=false,noMapa=[],total=0;
  document.querySelector('datalist').replaceChildren(...locais.map(l=>new Option(l,l)));
  campo.value=cidade;
  // Quem vem da busca do Início chega com o nome, a cidade e, pelo "Onde eu tô?", a lista por distância.
  const chegou=portal.parametros;
  if(chegou.has('cidade')) campo.value=chegou.get('cidade');
  if(chegou.has('nome')) nome.value=chegou.get('nome');
  if(chegou.has('perto')) filtros.find(b=>b.dataset.filtro==='metros').ariaPressed='true';
  function escrever(){
    legenda.textContent=total>5?'Mapa das cinco primeiras casas. Distâncias a partir de Andradina.':
      naTela?'Dourado indica a campeã. Cinza indica casa fechada.':'Mapa ilustrativo';
  }
  const lado=()=>matchMedia('(min-width:760px)').matches?56:44;
  function enquadrar(){
    const pontos=noMapa.map(c=>[c.lat,c.lng]);
    if(voce) pontos.push(voce.getLatLng());
    if(!pontos.length) return rua.setView([centro.lat,centro.lng],14,{animate:false});
    // A folga é meio pino mais um respiro, pra nenhum disco encostar na borda.
    // Com um ponto só, ele fica um pouco à esquerda do meio, longe do botão "Onde eu tô?".
    const f=lado()/2+6;
    rua.fitBounds(L.latLngBounds(pontos),{paddingTopLeft:[f,f],paddingBottomRight:[pontos.length>1?f:f+24,f+4],maxZoom:15,animate:false});
  }
  function selo(c){
    return `<img class="selo-mapa${c.titulo?' ouro':''}${c.aberta?'':' fechada'}" src="img/simbolo.svg" alt="${c.titulo?'Campeã. ':''}${c.aberta?'Aberta':'Fechada'}">`;
  }
  function fincar(){
    camada.clearLayers();
    const l=lado();
    noMapa.forEach((c,i)=>L.marker([c.lat,c.lng],{keyboard:false,zIndexOffset:500-i*10,icon:L.divIcon({
      className:'pino'+(i?'':' primeiro'),iconSize:[l,l],iconAnchor:[l/2,l/2],
      html:'<a draggable="false" href="'+portal.urlCasa(c)+'" aria-label="Abrir '+c.nome+'">'+selo(c)+'</a>'})}).addTo(camada));
    enquadrar();
  }
  function atualizar(){
    const termo=normaliza(campo.value),quem=normaliza(nome.value);
    const itens=casas.filter(c=>normaliza(c.cidade).includes(termo) && normaliza(c.nome).includes(quem) && (!ativo('aberta')||c.aberta) && (!ativo('parceira')||c.parceira));
    if(ativo('metros')) itens.sort((a,b)=>a.metros-b.metros);
    else if(ativo('votos')) itens.sort((a,b)=>b.votos-a.votos);
    else itens.sort((a,b)=>Number(b===exemplo.casa)-Number(a===exemplo.casa)||a.metros-b.metros);
    const n=total=itens.length;
    document.querySelector('.resultados h2').textContent=n?n+(n===1?' casa por aqui':' casas por aqui'):quem?'Não achei nenhuma casa com esse nome por aqui.':'Nenhuma casa passou nesses filtros.';
    principal.textContent=n?'Abrir '+itens[0].nome:'Voltar a Andradina';
    principal.href=n?portal.urlCasa(itens[0]):'explorar.html';
    const linhas=itens.map((c,i)=>`<li><a class="resultado placa" href="${portal.urlCasa(c)}">
      ${portal.foto(c.foto,false,'360px')}<div class="resumo"><h3>${c.nome}</h3>
        ${portal.marcaTitulo(c)}
        <p>${c.cidade}<br>${c.distancia} de você</p><p>${c.estado}</p>
        <small>Nota ${c.nota} de 5 em ${c.votos} votos<br>${c.carimbos} carimbos</small>
        ${c.parceira?'<span class="etiqueta">Parceira do clube</span>':''}</div></a>${portal.rotaMapa(c)}</li>`);
    primeira.innerHTML=linhas.slice(0,1).join('');
    demais.innerHTML=linhas.slice(1).join('');
    const cidadeInicial=itens.every(c=>c.cidade===cidade);
    const pinos={trilho:[23,61],porteira:[49,28],patio:[77,57]};
    const pontos=cidadeInicial?itens.map(c=>pinos[c.id]):n<=3?[[49,28],[23,61],[77,57]]:[[10,25],[29,67],[49,25],[69,67],[89,25]];
    noMapa=itens.slice(0,pontos.length);
    document.querySelector('.pinos').innerHTML=noMapa.map((c,i)=>`<a style="left:${pontos[i][0]}%;top:${pontos[i][1]}%" href="${portal.urlCasa(c)}" aria-label="Abrir ${c.nome}">${selo(c)}</a>`).join('');
    // Outras cidades: todas as que existem nos dados, menos a que já está na busca.
    fichas.innerHTML=locais.filter(l=>normaliza(l)!==termo).map(l=>'<button type="button" data-cidade="'+l+'">'+l+'</button>').join('');
    escrever();
    if(rua) fincar();
  }
  campo.addEventListener('input',atualizar);
  nome.addEventListener('input',atualizar);
  // Tocar numa cidade troca a busca, a lista e o mapa pra ela, e a tela volta pro alto pra mostrar o resultado.
  fichas.addEventListener('click',e=>{
    const ficha=e.target.closest('[data-cidade]');
    if(!ficha) return;
    campo.value=ficha.dataset.cidade;nome.value='';
    atualizar();scrollTo(0,0);principal.focus({preventScroll:true});
  });
  campo.addEventListener('focus',()=>campo.select());
  document.querySelector('form').onsubmit=e=>{e.preventDefault();atualizar();principal.focus()};
  filtros.forEach(b=>b.onclick=()=>{
    const chave=b.dataset.filtro;
    if(['metros','votos'].includes(chave)) filtros.filter(x=>x!==b&&['metros','votos'].includes(x.dataset.filtro)).forEach(x=>x.ariaPressed='false');
    b.ariaPressed=String(b.ariaPressed!=='true');atualizar();
  });
  document.querySelector('[data-cta=limpar]').onclick=()=>{campo.value=cidade;nome.value='';filtros.forEach(b=>b.ariaPressed='false');atualizar();campo.focus();scrollTo(0,0)};
  atualizar();
  // A lista já está montada: sai a altura reservada no CSS pra página não pular na chegada.
  document.querySelector('[data-espera]').removeAttribute('data-espera');

  // "Onde eu tô?": só no clique o aparelho é consultado. Se não der, o ponto vai pro centro de Andradina.
  function marcar(ponto){
    if(voce) voce.remove();
    voce=L.marker([ponto.lat,ponto.lng],{interactive:false,keyboard:false,zIndexOffset:900,
      icon:L.divIcon({className:'voce',iconSize:[0,0],html:'<i></i><b>Você está aqui</b>'})}).addTo(rua);
    onde.classList.add('achou');
    enquadrar();
  }
  function semLocal(){
    if(rua) marcar(centro);
    portal.abrir('Onde eu tô?','Não deu pra pegar a sua localização, então a gente te pôs no centro de Andradina.');
  }
  onde.onclick=()=>{
    if(!navigator.geolocation) return semLocal();
    navigator.geolocation.getCurrentPosition(p=>marcar({lat:p.coords.latitude,lng:p.coords.longitude}),semLocal,{timeout:8000,maximumAge:60000});
  };
  // Quem tocou em "Onde eu tô?" no Início já respondeu lá ao pedido de localização. Aqui a página não pede de novo:
  // só marca o ponto guardado na aba ou, se não deu, avisa que o ponto foi pro centro. Vale uma vez por chegada.
  let veio=chegou.get('onde');
  function receber(){
    if(!veio) return;
    const como=veio;
    veio=null;
    let ponto=null;
    try {ponto=JSON.parse(sessionStorage.getItem('hamburguei-onde'));sessionStorage.removeItem('hamburguei-onde')} catch(erro) {}
    try {chegou.delete('onde');const resto=chegou.toString();history.replaceState(null,'',location.pathname+(resto?'?'+resto:''))} catch(erro) {}
    if(como==='centro') semLocal();
    else if(rua&&ponto&&isFinite(ponto.lat)&&isFinite(ponto.lng)) marcar(ponto);
  }

  const QUADROS='https://tile.openstreetmap.org/{z}/{x}/{y}.png';
  const pedir=(tag,campos)=>new Promise((ok,falha)=>document.head.append(Object.assign(document.createElement(tag),campos,{onload:ok,onerror:falha})));
  async function ligarMapaDeRua(){
    // Aberto direto do arquivo, o navegador não manda a página de origem, e o OpenStreetMap recusa os quadros sem ela.
    if(!/^https?:$/.test(location.protocol)||!navigator.onLine) return;
    // Um pedido só de cabeçalho confere se o servidor de mapas responde e se não está recusando esta página.
    const prova=await fetch(QUADROS.replace('{z}',13).replace('{x}',2926).replace('{y}',4582),{method:'HEAD',referrerPolicy:'strict-origin-when-cross-origin'});
    if(!prova.ok||/no-cache/.test(prova.headers.get('cache-control')||'')) return;
    await Promise.all([pedir('link',{rel:'stylesheet',href:'js/vendor/leaflet/leaflet.css'}),pedir('script',{src:'js/vendor/leaflet/leaflet.js'})]);
    const palco=document.createElement('div');
    palco.className='mapa-de-rua';
    palco.setAttribute('role','region');
    palco.setAttribute('aria-label','Mapa de rua com as casas da busca. A lista logo abaixo traz as mesmas casas.');
    moldura.append(palco);
    // No celular a página rola com um dedo e o mapa se mexe com dois; a roda do mouse nunca dá zoom no mapa.
    const toque=matchMedia('(pointer:coarse)').matches;
    rua=L.map(palco,{zoomControl:false,attributionControl:false,scrollWheelZoom:false,dragging:!toque,minZoom:4,maxZoom:18});
    L.control.attribution({prefix:false,position:'bottomleft'}).addTo(rua);
    if(!toque) L.control.zoom({position:'bottomleft',zoomInTitle:'Aproximar o mapa',zoomOutTitle:'Afastar o mapa'}).addTo(rua);
    // Soltar o mapa em cima de um pino depois de arrastar não pode abrir a casa.
    let arrasto=0;
    rua.on('dragend',()=>arrasto=Date.now());
    palco.addEventListener('click',e=>{if(Date.now()-arrasto<300) e.preventDefault()},true);
    camada=L.layerGroup().addTo(rua);
    fincar();
    const quadros=L.tileLayer(QUADROS,{attribution:'© OpenStreetMap',maxZoom:19,referrerPolicy:'strict-origin-when-cross-origin'});
    // O desenho só dá lugar ao mapa quando o primeiro quadro chega. Se der erro antes disso, o desenho fica.
    quadros.once('tileload',()=>{
      naTela=true;
      moldura.classList.add('de-rua');
      moldura.setAttribute('aria-label','Mapa de rua das casas por aqui');
      onde.hidden=false;
      escrever();
      receber();
    });
    quadros.once('tileerror',()=>{
      if(naTela) return;
      rua.remove();palco.remove();rua=null;
      receber();
    });
    quadros.addTo(rua);
  }
  // Sem mapa de rua (arquivo aberto direto, sem rede ou servidor de mapas recusando), o aviso da chegada sai assim mesmo.
  ligarMapaDeRua().catch(()=>{}).then(()=>{if(!rua) receber()});
})();

// Casas reais, separadas dos exemplos visuais usados no restante da página.
(async()=>{
  const lista=document.querySelector('#casas-reais-lista');
  const estado=document.querySelector('#casas-reais-estado');
  try {
    const r=await fetch('/api/casas');
    const dados=await r.json();
    if(!dados.ok)throw new Error('consulta');
    estado.textContent=dados.casas.length?'':'Ainda não há casas aprovadas. Você pode enviar a primeira.';
    lista.replaceChildren(...dados.casas.map(c=>{
      const li=document.createElement('li');
      const h=document.createElement('h3');h.textContent=c.nome;
      const p=document.createElement('p');p.textContent=`${c.endereco} · ${c.cidade}, ${c.estado}`;
      li.append(h,p);return li;
    }));
  } catch { estado.textContent='Não foi possível carregar as casas cadastradas agora.'; }
})();
