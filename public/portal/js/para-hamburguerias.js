(() => {
  const modelo=document.querySelector('#modelo');
  const nome=document.querySelector('#nome');
  const cidade=document.querySelector('#local');
  modelo.value=exemplo.casa.nome;
  nome.value="";
  cidade.value="";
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
  const formulario=document.querySelector('#cadastro-casa');
  const estado=document.querySelector('#cadastro-estado');
  formulario.addEventListener('submit',async e=>{
    e.preventDefault();
    estado.textContent='Enviando…';
    const dados={nome:nome.value,cidade:cidade.value,estado:document.querySelector('#estado').value,
      endereco:document.querySelector('#endereco').value,whatsapp:document.querySelector('#contato').value,
      cnpj:document.querySelector('#cnpj').value};
    try {
      const r=await fetch('/api/casas',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(dados)});
      const resposta=await r.json();
      if(resposta.ok){estado.textContent='Recebemos a casa. Ela aparece no guia depois da revisão.';formulario.reset();return;}
      if(resposta.erro==='entrar'){estado.innerHTML='Entre na sua conta para enviar. <a href="conta.html?voltar=para-hamburguerias.html%23cadastro">Criar conta ou entrar</a>';return;}
      estado.textContent=({duplicata:'Essa casa já foi enviada. Escreva para a equipe se precisar corrigir os dados.',dados:'Confira nome, cidade, UF, endereço, WhatsApp e CNPJ.',origem:'Recarregue esta página e tente de novo.'})[resposta.erro]||'Não conseguimos enviar agora. Tente novamente.';
    } catch { estado.textContent='Sem conexão. Tente novamente.'; }
  });
})();
