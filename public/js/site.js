// Hamburguei · página de lançamento: formulários da lista, o carimbo de demonstração, os vistos que batem,
// o painel de embarque do ranking e a barra do polegar.
(() => {
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // os vistos só esperam pra bater com gente rolando a página; robô e print de página inteira veem tudo carimbado
  const vistosBatem = !reduz && !navigator.webdriver;
  if (vistosBatem) document.documentElement.classList.add('js-movimento');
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

  // 3 · os vistos batem quando o passaporte aberto aparece
  const livro = document.querySelector('.livro');
  if (livro && vistosBatem) {
    if ('IntersectionObserver' in window) {
      const olho = new IntersectionObserver((es) => {
        if (es.some((x) => x.isIntersecting)) { livro.classList.add('visivel'); olho.disconnect(); }
      }, { threshold: 0.2 });
      olho.observe(livro);
    } else livro.classList.add('visivel');
  }

  // 4 · o painel de embarque: as abas trocam o ranking e as plaquetas viram (exemplo, sem dado real)
  const quadros = {
    cidade: { titulo: 'Ranking de Andradina', linhas: [['01', 'VOCÊ', '12', '04'], ['02', 'ANA', '09', '03'], ['03', 'LÉO', '08', '05'], ['04', 'BIA', '07', '02'], ['05', 'RAFA', '05', '02']] },
    estado: { titulo: 'Ranking de São Paulo', linhas: [['01', 'CAMILA', '34', '11'], ['02', 'JOÃO', '29', '09'], ['03', 'PEDRO', '27', '08'], ['04', 'LUA', '22', '06'], ['05', 'VOCÊ', '12', '04']] },
    brasil: { titulo: 'Ranking do Brasil', linhas: [['01', 'RENATA', '58', '19'], ['02', 'IGOR', '51', '16'], ['03', 'TATI', '47', '14'], ['04', 'BETO', '44', '12'], ['05', 'NINA', '40', '13']] },
  };
  const tbody = document.getElementById('pp-linhas');
  const abas = [...document.querySelectorAll('.aba')];
  const nomeBonito = (t) => t.charAt(0) + t.slice(1).toLowerCase();
  function trocar(qual) {
    const q = quadros[qual];
    if (!q || !tbody) return;
    document.getElementById('pp-titulo').textContent = q.titulo;
    [...tbody.rows].forEach((tr, i) => {
      const d = q.linhas[i];
      const falado = [String(+d[0]), nomeBonito(d[1]), String(+d[2]), String(+d[3])]; // com o cabeçalho da tabela, o leitor diz o resto
      [...tr.cells].forEach((td, j) => {
        td.querySelector('.sr').textContent = falado[j];
        [...td.querySelectorAll('.plaqueta')].forEach((p, k) => {
          const novo = d[j][k] || '';
          if (p.dataset.c === novo) return;
          if (reduz) { p.dataset.c = novo; return; }
          setTimeout(() => {
            p.classList.remove('vira');
            void p.offsetWidth;
            p.classList.add('vira');
            setTimeout(() => { p.dataset.c = novo; }, 170); // troca a letra com a plaqueta de lado
          }, (i * 6 + k) * 22);
        });
      });
    });
  }
  abas.forEach((a) => a.addEventListener('click', () => {
    abas.forEach((b) => b.setAttribute('aria-pressed', String(b === a)));
    trocar(a.dataset.quadro);
  }));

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
