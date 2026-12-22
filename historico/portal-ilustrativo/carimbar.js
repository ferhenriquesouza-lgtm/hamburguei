(() => {
  const {selecionada:casa,carimbo}=portal;
  const {viajante,simulacao}=exemplo;
  const anterior=viajante.visitas.find(v=>v.nome===casa.nome);
  const visita=anterior||{...casa,dia:simulacao.dia,num:viajante.visitas.length+1};
  const $=s=>document.querySelector(s);
  const painel=$('.leitor'), titulo=$('h1'), visor=$('.visor'), instrucao=$('#instrucao');
  const acao=$('[data-cta=principal]'), alternativa=$('[data-cta=fiscal]');
  // Padrão ilustrativo sem URL ou dados codificados.
  function placa(){
    let modulos='';
    for(let x=0;x<25;x++)for(let y=0;y<25;y++){
      if((x<8&&y<8)||(x>16&&y<8)||(x<8&&y>16)||(x>7&&x<17&&y>7&&y<17))continue;
      if((x*x+3*y*y+5*x*y+7*y)%13<6)modulos+='<rect x="'+x+'" y="'+y+'" width="1" height="1"/>';
    }
    const cantos=[[0,0],[18,0],[0,18]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path fill-rule="evenodd" d="M0 0h7v7H0ZM1 1v5h5V1Z"/><rect x="2" y="2" width="3" height="3"/></g>`).join('');
    return `<svg viewBox="0 0 25 25" fill="currentColor" role="img" aria-label="Exemplo de QR Code do BurguerPorte">${modulos+cantos}<image href="img/simbolo.svg" x="8.5" y="8.5" width="8" height="8"/></svg>`;
  }
  function mudar(passo,frase,texto,arte,botao,segundo){
    painel.dataset.passo=passo;
    titulo.textContent=frase;instrucao.textContent=texto;visor.innerHTML=arte;
    acao.textContent=botao;alternativa.textContent=segundo;
    if(passo!==1) {titulo.focus({preventScroll:true});scrollTo(0,0)}
  }
  function inicio(){
    $('form').reset();
    limparFoto();
    for(const nota of notas.children)nota.ariaPressed='false';
    $('[role=status]').textContent='';
    mudar(1,'Carimbar visita',casa.parceira?'Simule a leitura sem ligar a câmera.':'Leia o código da nota fiscal antes de sair.',placa(),
      casa.parceira?'Ler o QR Code da casa':'Ler o QR Code da nota fiscal','Ler o QR Code da nota fiscal');
    alternativa.hidden=!casa.parceira;
    $('.manual').hidden=false;$('.retorno').hidden=true;
  }
  function conferir(nota){
    mudar(2,'Confirme o local', (nota?'Nota fiscal':'Código da casa')+' · '+casa.nome+', '+casa.cidade+'. Confira o nome antes de carimbar.',
      '<svg viewBox="0 0 160 160" role="img" aria-label="Pino no endereço da casa"><path d="M5 36L155 85M9 127L150 95M55 12L90 150M125 0L78 145" stroke="var(--cor-borda)" stroke-width="10"/><path d="M10 142Q115 151 80 119" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="5 5"/><path d="M80 119Q36 77 36 56a44 44 0 1 1 88 0q0 21-44 63" fill="var(--tinta)"/><path d="m58 56 15 15 28-31" stroke="var(--folha)" stroke-width="7" fill="none"/></svg>',
      'Tô na casa, pode carimbar','Ler o código de novo');
    alternativa.hidden=false;
  }
  function bater(){
    const posicao=visita.num===exemplo.ultima.num?' Com esse carimbo, você passou do '+simulacao.antes+'º pro '+simulacao.depois+'º lugar em Andradina.':' Você segue em '+simulacao.depois+'º em Andradina.';
    mudar(3,'Carimbo nº '+visita.num,''+casa.nome+', '+casa.cidade+', em '+visita.dia+' de dezembro de 2026.'+posicao,
      '<div class="selo carimba" style="--giro:0deg">'+carimbo(visita,320)+'</div>','Contar como foi','Ver de novo');
    $('.manual').hidden=true;$('.retorno').hidden=false;
  }
  acao.onclick=()=>{
    if(painel.dataset.passo==='1') conferir(!casa.parceira);
    else if(painel.dataset.passo==='2') bater();
    else {$('#prova h2').focus();$('#prova').scrollIntoView()}
  };
  alternativa.onclick=()=>{
    if(painel.dataset.passo==='1') conferir(true);
    else {inicio();titulo.focus();scrollTo(0,0)}
  };
  const pratos=casa.pedidos?.map(p=>p.nome)||simulacao.pratos;
  $('#pedido').replaceChildren(...pratos.map(nome=>new Option(nome,nome)));
  const notas=$('.retorno .opcoes');
  notas.innerHTML=[1,2,3,4,5].map(n=>'<button type="button" aria-pressed="false">'+n+'</button>').join('');
  notas.onclick=e=>{
    if(e.target.tagName!=='BUTTON')return;
    for(const b of notas.children)b.ariaPressed=String(b===e.target);
    $('[role=status]').textContent='';
  };
  function limparFoto(){
    const previa=$('#previa');
    if(!previa)return;
    URL.revokeObjectURL(previa.src);
    previa.remove();
  }
  $('#arquivo').onchange=e=>{
    limparFoto();
    const arquivo=e.target.files[0];
    if(!arquivo||!['image/jpeg','image/png','image/webp'].includes(arquivo.type))return;
    const previa=new Image(320,220);
    previa.id='previa';
    previa.alt='Prévia da foto escolhida';
    previa.src=URL.createObjectURL(arquivo);
    e.target.closest('label').after(previa);
  };
  $('#pedido').onchange=()=>{$('[role=status]').textContent=''};
  $('form').onsubmit=e=>{
    e.preventDefault();
    const nota=notas.querySelector('[aria-pressed=true]');
    $('[role=status]').textContent=nota?$('#pedido').value+' ficou com nota '+nota.textContent+' de 5. É só uma prévia, nada foi enviado.':'Faltou a nota. Escolhe de 1 a 5.';
  };
  inicio();
})();
