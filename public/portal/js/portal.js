(() => {
  const {casa, cidade, viajante, viajantes, casas, fotos, mes} = exemplo;
  const tela = document.body.dataset.tela;
  const icones = {
    fome:'M12 21 3 12a5.7 5.7 0 0 1 9-7 5.7 5.7 0 0 1 9 7Z',
    salvar:'M6 3h12v18l-6-5-6 5Z',
    inicio:'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
    explorar:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM16 8l-2.5 5.5L8 16l2.5-5.5Z',
    carimbar:'M9 12c2-3-1-5-1-7a4 4 0 1 1 8 0c0 2-3 4-1 7h2a4 4 0 0 1 4 4v2H3v-2a4 4 0 0 1 4-4ZM5 21h14',
    ranking:'M3 20V10h6v10m0 0V4h6v16m0 0v-7h6v7H3Z',
    passaporte:'M6 3h12q2 0 2 2v14q0 2-2 2H6q-2 0-2-2V5q0-2 2-2ZM8 10a4 4 0 1 0 8 0 4 4 0 1 0-8 0ZM8 10h8m-4-4q-3 4 0 8 3-4 0-8Zm-3 11h6',
    pin:'M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
    relogio:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2',
    preco:'M3 5h18v14H3ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM6 12h.1M18 12h.1',
    confere:'m4 12 5 5L20 6',
    video:'M8.5 5.5v13l10.5-6.5Z',
    lupa:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l6 6'
  };
  const icon = nome => '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="'+icones[nome]+'"/></svg>';
  const abas = {inicio:'Início',explorar:'Explorar',carimbar:'Carimbar',ranking:'Ranking',passaporte:'Passaporte'};
  const destinos={...abas,clube:'Clube',comunidades:'Comunidades','para-hamburguerias':'Para hamburguerias'};
  // Telas que moram dentro de outra no menu: a casa fica em Explorar, a comunidade aberta e as receitas ficam em Comunidades.
  const dentroDe={hamburgueria:'explorar',comunidade:'comunidades',conteudo:'comunidades'};
  const url=id=>(id==='inicio'?'index':id)+'.html';
  const urlCasa=c=>c===casa?'hamburgueria.html':'hamburgueria.html?casa='+c.id;
  const parametros=new URLSearchParams(location.search);
  const selecionada=casas.find(c=>c.id===parametros.get('casa'))||casa;
  function link(id,rodape=false) {
    const marcada=id===tela && (!rodape||tela==='para-hamburguerias');
    const atual = marcada ? 'aria-current="page"' : !rodape && id===dentroDe[tela] ? 'aria-current="location"' : '';
    const visual=!rodape && abas[id]?icon(id):'';
    return '<a '+atual+' href="'+url(id)+'" '+(!rodape && id==='carimbar'?'class="chapa" data-cta="barra"':'')+'>'+visual+'<span>'+destinos[id]+'</span></a>';
  }
  function foto(id,alta=false,sizes='(min-width: 760px) 540px, 92vw') {
    const [base,alt,h=533]=fotos[id],src='img/fotos/'+base;
    return `<img class="foto" src="${src}-800.jpg" srcset="${src}-800.jpg 800w, ${src}-1600.jpg 1600w" sizes="${sizes}" width="800" height="${h}" alt="${alt}" ${alta?'fetchpriority="high"':'loading="lazy" decoding="async"'}>`;
  }
  function matriz(nome,cidade) {
    return carimboHamburguei({nome:nome.toUpperCase(),cidade:cidade.toUpperCase(),data:'PARCEIRA',semNumero:true,rot:-8,tam:320});
  }
  document.querySelector('.topo').innerHTML = `
    <a class="logo" href="index.html" aria-label="Hamburguei, início"><img src="img/logo-principal.svg" width="224" height="35" alt="Hamburguei"></a>
    <nav class="abas" aria-label="Principal">${Object.keys(abas).map(id=>link(id)).join('')}</nav>
    <nav class="atalhos" aria-label="Mais do guia">${link('clube')+link('comunidades')}</nav>`;
  const chamadas={
    inicio:['O seu primeiro carimbo pode ser hoje.','Quero o meu passaporte','criar'],
    explorar:['Explore outras cidades.','Escolher uma cidade','#topo'],
    carimbar:['Seus carimbos ficam no passaporte.','Abrir o passaporte','passaporte.html#vistos'],
    ranking:['Cada casa nova vale um ponto.','Carimbar uma visita','carimbar.html'],
    clube:['Clube Hamburguei','Quero entrar pro clube','assinar'],
    conteudo:['Essa cebola vai no Duplo do Trilho.','Ver a Chapa do Trilho','hamburgueria.html#pedidos'],
    comunidades:['A conversa de dezembro já começou.','Entrar na comunidade de Andradina','comunidade.html'],
    comunidade:['Próxima parada','Ver as casas de Andradina','explorar.html'],
    'para-hamburguerias':['Sua casa no Hamburguei','Assumir a página da minha casa','#cadastro']
  };
  const [chamada,acao,alvo]=chamadas[tela]||[];
  const rota=(titulo,ids)=>'<div class="trajeto"><b>'+titulo+'</b>'+ids.map(id=>link(id,true)).join('')+'</div>';
  document.querySelector('footer').innerHTML = `
    ${chamada ? `<p class="chamada">${chamada}</p>
    ${['criar','assinar'].includes(alvo)?`<button class="botao${tela==='inicio'?'':' chapa'}" data-abrir="${alvo}" data-cta="rodape">${acao}</button>`:`<a class="botao chapa" href="${alvo}" data-cta="rodape">${acao}</a>`}
    ` : ''}<div class="marca"><img src="img/logo-capa.svg" width="200" height="32" loading="lazy" alt="Hamburguei"><p>Quem acha é quem come.</p></div>
    <nav aria-label="Contracapa">${rota('O guia',['inicio','explorar','comunidades'])}${rota('Seu passaporte',['carimbar','passaporte','ranking','clube'])}${rota('Hamburguerias',['para-hamburguerias'])}</nav>
    <a class="texto-link voltar" href="https://www.instagram.com/guiahamburguei" target="_blank" rel="noopener">@guiahamburguei no Instagram</a>${tela==='explorar'?'<p class="credito-mapa">Mapa: © <a class="texto-link" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a></p>':''}<a class="texto-link voltar" href="#topo">Voltar ao topo</a>
    <span class="tarja" aria-hidden="true" data-linha="P&lt;BRAHAMBURGUEI&lt;&lt;PASSAPORTE&lt;DO&lt;HAMBURGUER&lt;&lt;&lt;" data-codigo="2026&lt;BRA&lt;ANDRADINA&lt;SP&lt;&lt;BURGUERPORTE&lt;&lt;&lt;&lt;&lt;&lt;&lt;"></span>`;
  function rotaMapa(c){
    return `<a class="rota-mapa" href="https://www.google.com/maps/dir/?api=1&amp;destination=${c.lat},${c.lng}" target="_blank" rel="noopener noreferrer">Como chegar ↗ <small>Google Maps · destino fictício</small></a>`;
  }
  function carimbo(visita, tam=230, rot=-9) {
    return carimboHamburguei({nome:visita.nome.toUpperCase(),cidade:visita.cidade.toUpperCase(),
      data:visita.dia+' DEZ 2026',num:visita.num,tam,rot,semente:visita.num+3});
  }
  // A marca do título: o carimbo pequeno num disco de papel, dentro da etiqueta dourada.
  function marcaTitulo(c) {
    if(!c.titulo) return '';
    const selo=carimboHamburguei({nome:c.nome.toUpperCase(),cidade:c.cidade.toUpperCase(),data:'TÍTULO',tam:28,rot:-8});
    return '<span class="etiqueta titulo"><span class="selo" aria-hidden="true">'+selo+'</span>'+c.titulo+'</span>';
  }
  // O carimbo grande do título, pra dona da cidade.
  function carimboTitulo(c,tam=230) {
    return carimboHamburguei({nome:'HAMBÚRGUER PERFEITO',cidade:c.cidade.toUpperCase(),data:'DEZ 2026',semNumero:true,tam,rot:-9,semente:8});
  }
  const votosTitulo=c=>c.votos+' votos de quem carimbou aqui, em '+mes.split(' ')[0];
  // A etiqueta de assunto que vai em cima de cada chamada: Do pessoal, Casa nova, Título de dezembro, Comunidade em alta, Receita, Novidade.
  const assunto=rotulo=>'<span class="etiqueta assunto">'+rotulo+'</span>';
  // Um post é uma avaliação com foto: a foto, quem postou, a casa, a prova do carimbo, a nota, o texto e as reações.
  // "nivel" é o nível do título com o nome de quem postou (h3 dentro de um capítulo com h2, h2 logo abaixo do h1).
  const perfil=nome=>nome===viajante.nome?'passaporte.html':'passaporte.html?de='+encodeURIComponent(nome);
  function post(a,{grande=false,alta=false,sizes,nivel=3}={}) {
    const c=a.casa,dia=String(a.dia).padStart(2,'0');
    return `<article class="postagem placa${grande?' grande':''}" id="post-${a.id}">
      <div class="retrato-post">${foto(a.foto,alta,sizes)}${assunto('Do pessoal')}</div>
      <div class="centro">
        <h${nivel} class="autor"><span class="inicial" aria-hidden="true" data-inicial="${a.nome[0]}"></span><a class="texto-link nome-post" href="${perfil(a.nome)}">${a.nome}</a></h${nivel}>
        <a class="texto-link" data-cta="parada" href="${urlCasa(c)}">${c.nome} · ${c.cidade}</a>
        <p class="comprovante"><span class="selo" aria-hidden="true">${carimbo({...c,dia:a.dia},44)}</span><span>Carimbou aqui em <time datetime="2026-12-${dia}">${dia}/12/2026</time></span> <span class="etiqueta">nota ${a.nota}</span></p>
        <blockquote>“${a.texto}”</blockquote>
        <div class="opcoes reacoes" role="group" aria-label="Reações ao post de ${a.nome}">
          <button type="button" data-reacao="fome" aria-pressed="false">Deu fome <b data-base="${a.fome}">${a.fome}</b></button>
          <button type="button" data-reacao="ir" aria-pressed="false">Quero ir</button>
        </div>
      </div>
    </article>`;
  }
  function relato(a,principal=false){
    const c=a.casa;
    return `<article class="relato postagem-feed" id="post-${a.id}">
      <header>
        <h3><a class="texto-link autor" href="${perfil(a.nome)}"><span class="inicial" aria-hidden="true" data-inicial="${a.nome[0]}"></span>${a.nome}</a> carimbou ${c.artigo} <a class="texto-link" data-cta="${principal?'principal':'parada'}" href="${urlCasa(c)}">${c.nome}</a></h3>
        <div class="comprovante"><time datetime="2026-12-${String(a.dia).padStart(2,'0')}">${c.cidade}, ${a.dia} de dezembro</time><b>nota ${a.nota}</b></div>
      </header>
      ${foto(a.foto,false,'(min-width: 760px) 680px, 100vw')}
      <blockquote>“${a.texto}”</blockquote>
      <div class="reacoes" role="group" aria-label="Reações ao post de ${a.nome}">
        <button data-reacao="fome" aria-pressed="false">${icon('fome')}Deu fome <b data-base="${a.fome}">${a.fome}</b></button>
        <button data-reacao="ir" aria-pressed="false">${icon('salvar')}Quero ir</button>
      </div>
    </article>`;
  }
  // Discos com a inicial de cada pessoa (enfeite: o nome, quando importa, vai escrito ao lado).
  const discos=nomes=>'<span class="discos" aria-hidden="true">'+nomes.map(n=>'<span class="inicial" data-inicial="'+n[0]+'"></span>').join('')+'</span>';
  // Uma fala (resposta num assunto ou recado no passaporte): quem falou e o texto.
  function fala(nome,texto) {
    const item=document.createElement('li');
    item.innerHTML='<strong class="autor"><span class="inicial" aria-hidden="true"></span></strong><blockquote></blockquote>';
    item.querySelector('.inicial').dataset.inicial=nome[0];
    item.querySelector('.autor').append(nome);
    item.querySelector('blockquote').textContent='“'+texto+'”';
    return item;
  }
  function tabela(titulo,colunas,linhas) {
    return `<table><caption>${titulo}</caption><thead><tr>${colunas.map(c=>'<th scope="col">'+c+'</th>').join('')}</tr></thead>
      <tbody>${linhas.map(l=>'<tr>'+l.map(c=>'<td><span>'+c+'</span></td>').join('')+'</tr>').join('')}</tbody></table><small>${mes}</small>`;
  }
  const quadroCidade = tabela('Viajantes de Andradina',['Posição','Viajante','Casas'],viajantes.map(([nome,n],i)=>[i+1+'º',nome,n]));
  document.querySelectorAll('[data-quadro]').forEach(el=>{
    el.innerHTML=el.dataset.quadro==='cidade' ? quadroCidade :
      tabela('Ranking de Viajantes',['Onde','Posição dela'],viajante.posicoes.map(([local,pos])=>[local,pos+'º']));
  });
  const dados=tela==='hamburgueria'?{...exemplo,casa:selecionada,cidade:selecionada.cidade}:exemplo;
  document.querySelectorAll('[data-valor]').forEach(el=>el.textContent=el.dataset.valor.split('.').reduce((obj,k)=>obj?.[k],dados)??'');
  document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
  document.querySelectorAll('[data-selo]').forEach(el=>el.innerHTML=carimbo(viajante.visitas.at(-1),+el.dataset.selo||230));
  document.querySelectorAll('.matriz .selo').forEach(el=>el.innerHTML=matriz(casa.nome,cidade));
  const avisos = {
    criar:['Ainda não dá pra criar o passaporte','Enquanto o cadastro não abre, espia o passaporte da Lia.','Espiar o passaporte da Lia','passaporte.html'],
    assinar:['O clube ainda não abriu','Por enquanto não dá pra assinar, e pode ficar tranquilo que nada foi cobrado. Quer ir vendo as casas parceiras?','Ver as parceiras','clube.html#parceiras'],
    assumir:['Ainda é só um ensaio','O que você escreveu não foi enviado nem guardado. Quer ver como fica a página de uma casa parceira?','Ver a página da casa','hamburgueria.html'],
    turma:['Essa comunidade ainda não abriu','Por enquanto dá pra visitar duas, a de Andradina e a Faço em casa. As outras estão aqui pra você ver como a lista vai ficar.','Entrar na de Andradina','comunidade.html'],
    mostrar:['Ainda não dá pra mostrar o passaporte','Quando o guia abrir, você vai poder mandar o link do seu passaporte pros amigos.','Ver o ranking de Viajantes','ranking.html'],
    video:['O vídeo ainda não foi gravado','Quando o vídeo estiver pronto, o chapeiro da casa mostra o passo a passo aqui. Por enquanto fica a receita escrita, logo abaixo.','Ver a receita','#receita']
  };
  const dialogo = document.createElement('dialog');
  dialogo.setAttribute('aria-labelledby','titulo-aviso');
  document.body.append(dialogo);
  function abrir(titulo, texto, extra='') {
    dialogo.innerHTML=`<div class="centro folha"><h2 id="titulo-aviso" tabindex="-1" autofocus>${titulo}</h2><p>${texto}</p>${extra}<button class="texto-link" data-fechar>Fechar</button></div>`;
    dialogo.showModal();
    dialogo.scrollTop=0;
  }
  // O botão do aviso leva pro destino padrão dele ou pro que o botão que abriu indicar (data-destino).
  function aviso(id,outroDestino) {
    const [titulo,texto,acao,destino]=avisos[id];
    abrir(titulo,texto,'<a class="botao chapa" href="'+(outroDestino||destino)+'">'+acao+'</a>');
  }
  document.addEventListener('click',e=>{
    if(e.target.closest('[data-cta=codigo]')){
      abrir(selecionada.nome,selecionada.beneficio,'<div class="codigo codigo-clube" role="img" aria-label="Código do clube"></div>');
    }
    const botao=e.target.closest('[data-abrir]');
    if(botao) aviso(botao.dataset.abrir,botao.dataset.destino);
    if(e.target===dialogo || e.target.closest('[data-fechar],dialog a')) dialogo.close();
    // Reações dos posts: "Deu fome" soma um (e o segundo toque desfaz), "Quero ir" marca e desmarca. Nada fica salvo.
    const reacao=e.target.closest('[data-reacao]');
    if(reacao) {
      const ligada=reacao.ariaPressed!=='true';
      reacao.ariaPressed=String(ligada);
      const conta=reacao.querySelector('b');
      if(conta) conta.textContent=Number(conta.dataset.base)+(ligada?1:0);
    }
    // Botões que trocam de rótulo e somam um na contagem: "Sou fã" e "Entrar na comunidade". O segundo toque desfaz.
    const troca=e.target.closest('[data-troca]');
    if(troca) {
      const ligado=troca.ariaPressed!=='true';
      troca.ariaPressed=String(ligado);
      const rotulo=troca.querySelector('[data-rotulo]');
      rotulo.dataset.rotulo||=rotulo.textContent;
      rotulo.textContent=ligado?troca.dataset.troca:rotulo.dataset.rotulo;
      troca.querySelector('[data-icon]')?.toggleAttribute('hidden',!ligado);
      const conta=document.querySelector(troca.dataset.conta);
      if(conta) conta.textContent=(Number(conta.dataset.base)+(ligado?1:0)).toLocaleString('pt-BR');
    }
  });
  // Campos de resposta e de recado: o que a pessoa escreve entra na lista, assinado "Você", e não é guardado.
  document.addEventListener('submit',e=>{
    const form=e.target.closest('[data-deixar]');
    if(!form) return;
    e.preventDefault();
    const campo=form.querySelector('input'),texto=campo.value.trim();
    if(texto) document.querySelector(form.dataset.deixar).append(fala('Você',texto));
    form.reset();
    campo.focus();
  });
  window.portal={rotaMapa,abrir,aviso,carimbo,matriz,icon,foto,urlCasa,selecionada,parametros,tabela,post,relato,marcaTitulo,carimboTitulo,votosTitulo,discos,fala,assunto};
})();
