(() => {
  const modelo=document.querySelector('#modelo');
  const nome=document.querySelector('#nome');
  const cidade=document.querySelector('#local');
  modelo.value=nome.value=exemplo.casa.nome;
  cidade.value=exemplo.cidade;
  function imprimir(e) {
    if(e.target===modelo) nome.value=modelo.value;
    else modelo.value=nome.value;
    document.querySelectorAll('.matriz .selo').forEach(el=>{
      el.innerHTML=portal.matriz(nome.value.trim()||'Sua casa',cidade.value.trim()||'Sua cidade');
      for(const arco of el.querySelectorAll('textPath')){
        if(arco.getComputedTextLength()>276){
          arco.setAttribute('textLength','276');
          arco.setAttribute('lengthAdjust','spacingAndGlyphs');
        }
      }
    });
  }
  for(const campo of [modelo,nome,cidade]) campo.addEventListener('input',imprimir);
  document.querySelector('form').onsubmit=e=>{
    e.preventDefault();
    portal.aviso('assumir');
  };
})();
