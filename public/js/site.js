// Hamburguei · página de lançamento: formulários da lista, o carimbo de demonstração, a escada e a barra do polegar.
(() => {
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const soDigitos = (t) => String(t || '').replace(/\D/g, '');

  // o carimbo de fundador com a cidade da pessoa (usa o gerador da marca, carimbo.js)
  function seloFundador(cidade, tam) {
    if (typeof carimboHamburguei !== 'function') return '';
    const c = String(cidade || 'SUA CIDADE').trim().toUpperCase().slice(0, 24) || 'SUA CIDADE';
    return carimboHamburguei({ nome: 'HAMBURGUEI', cidade: c, data: 'FUNDADOR', num: 1, tam: tam || 240, rot: -8, semente: 7 });
  }
  function bater(el) {
    if (reduz) return;
    el.classList.remove('carimba');
    void el.offsetWidth;
    el.classList.add('carimba');
  }

  // 2 · demonstração
  const demoForm = document.querySelector('.demo-form');
  const demoSelo = document.getElementById('demo-selo');
  if (demoForm && demoSelo) {
    const desenhar = () => {
      const cidade = demoForm.querySelector('input').value;
      demoSelo.innerHTML = seloFundador(cidade, 300);
      demoSelo.style.setProperty('--giro', '-8deg');
      bater(demoSelo);
    };
    demoForm.addEventListener('submit', (e) => { e.preventDefault(); desenhar(); });
    // já aparece carimbado ao carregar, com "SUA CIDADE"
    if (typeof carimboHamburguei === 'function') demoSelo.innerHTML = seloFundador('', 300);
  }

  // 1, 5, 7 · a lista de espera
  for (const form of document.querySelectorAll('form.lista')) {
    const aviso = form.querySelector('.aviso');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      aviso.textContent = '';
      const tipo = form.dataset.tipo || 'visitante';
      const zap = form.querySelector('[name="whatsapp"]');
      const cidade = form.querySelector('[name="cidade"]');
      const casa = form.querySelector('[name="casa"]');
      let erro = null;
      for (const el of [zap, cidade, casa]) if (el) el.removeAttribute('aria-invalid');
      if (soDigitos(zap.value).length < 10 || soDigitos(zap.value).length > 13) { erro = 'Confere o WhatsApp: DDD e número, só os dígitos.'; zap.setAttribute('aria-invalid', 'true'); zap.focus(); }
      else if (!cidade.value.trim()) { erro = 'Falta a cidade.'; cidade.setAttribute('aria-invalid', 'true'); cidade.focus(); }
      else if (casa && !casa.value.trim()) { erro = 'Falta o nome da hamburgueria.'; casa.setAttribute('aria-invalid', 'true'); casa.focus(); }
      if (erro) { aviso.textContent = erro; return; }
      const botao = form.querySelector('button[type="submit"]');
      botao.disabled = true;
      const textoBotao = botao.textContent;
      botao.textContent = 'Guardando…';
      try {
        const r = await fetch(form.action, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ tipo, whatsapp: soDigitos(zap.value), cidade: cidade.value.trim(), casa: casa ? casa.value.trim() : undefined, site: form.querySelector('[name="site"]').value }) });
        const dados = await r.json().catch(() => ({}));
        if (!r.ok || !dados.ok) throw new Error(dados.erro || 'servidor');
        form.classList.add('enviada');
        const ok = document.createElement('div');
        ok.className = 'sucesso';
        ok.innerHTML = `<div class="selo" style="--giro:-8deg">${seloFundador(cidade.value, 200)}</div><p><strong>${tipo === 'hamburgueria' ? 'Pronto. A sua hamburgueria está na lista.' : 'Pronto. O carimbo nº 1 é seu.'}</strong><br>A gente te chama no WhatsApp quando lançar.</p>`;
        form.appendChild(ok);
        bater(ok.querySelector('.selo'));
        aviso.textContent = '';
      } catch (err) {
        aviso.textContent = 'Não deu pra guardar agora. Tenta de novo em um minuto.';
        botao.disabled = false;
        botao.textContent = textoBotao;
      }
    });
  }

  // barra do polegar: aparece quando nenhum formulário está na tela
  const barra = document.getElementById('barra');
  const forms = [...document.querySelectorAll('form.lista')];
  if (barra && forms.length && 'IntersectionObserver' in window) {
    const visiveis = new Set();
    const io = new IntersectionObserver((es) => {
      for (const x of es) x.isIntersecting ? visiveis.add(x.target) : visiveis.delete(x.target);
      const mostrar = visiveis.size === 0 && scrollY > 300;
      barra.hidden = !mostrar;
      document.body.classList.toggle('com-barra', mostrar);
    }, { threshold: 0.1 });
    forms.forEach((f) => io.observe(f));
  }
})();
