// Hamburguei · admin da lista de espera. Lê /api/admin/lista (com o cookie da sessão) e monta a tela.
// Tudo que veio do formulário do site entra como texto (textContent), nunca como HTML; o carimbinho de
// cada cadastro sai do carimbo.js, que escapa o texto antes de montar o SVG.
(() => {
  const $ = (id) => document.getElementById(id);
  const telas = ['abrindo', 'entrar', 'painel', 'falha'];
  let dados = null;
  let filtro = 'todos';

  function mostrar(qual) {
    for (const t of telas) $(t).hidden = t !== qual;
    document.body.dataset.tela = qual;
  }

  const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

  function telefone(digitos) {
    let d = String(digitos || '').replace(/\D/g, '');
    if ((d.length === 12 || d.length === 13) && d.startsWith('55')) d = d.slice(2);
    if (d.length === 11) return { texto: `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`, wa: `55${d}` };
    if (d.length === 10) return { texto: `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`, wa: `55${d}` };
    return { texto: d, wa: d };
  }

  const fuso = { timeZone: 'America/Sao_Paulo' };
  const partes = (data, opcoes) => Object.fromEntries(new Intl.DateTimeFormat('pt-BR', { ...fuso, ...opcoes }).formatToParts(data).map((x) => [x.type, x.value]));
  const deUtc = (utc) => new Date(String(utc).replace(' ', 'T') + 'Z');
  function quando(utc) {
    const p = partes(deUtc(utc), { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    return `${p.day}/${p.month} às ${p.hour}h${p.minute}`;
  }
  function horaAgora(iso) {
    const p = partes(new Date(iso), { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    return `${p.hour}h${p.minute}`;
  }
  const MESES = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
  function dataCarimbo(utc) {
    const p = partes(deUtc(utc), { day: '2-digit', month: 'numeric', year: 'numeric' });
    return `${p.day} ${MESES[+p.month - 1]} ${p.year}`;
  }
  // AAAA-MM-DD do dia em Brasília (igual ao "dia" que a API devolve)
  const diaDe = (data) => { const p = partes(data, { day: '2-digit', month: '2-digit', year: 'numeric' }); return `${p.year}-${p.month}-${p.day}`; };

  function el(tag, classe, texto) {
    const e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto != null) e.textContent = texto;
    return e;
  }

  // gráfico: os últimos 14 dias, com zero nos dias sem cadastro
  function desenharDias() {
    const conta = Object.fromEntries((dados.por_dia || []).map((d) => [d.dia, d.n]));
    const agora = new Date(dados.agora);
    const dias = [];
    for (let i = 13; i >= 0; i--) {
      const d = new Date(agora.getTime() - i * 86400000);
      const chave = diaDe(d);
      const [, mes, dia] = chave.split('-');
      dias.push({ chave, rotulo: `${dia}/${mes}`, n: conta[chave] || 0, hoje: i === 0 });
    }
    const maior = Math.max(1, ...dias.map((d) => d.n));
    const iMaior = dias.reduce((m, d, i) => (d.n > dias[m].n ? i : m), 0);
    const grafico = $('grafico');
    const rotulos = $('dias-rotulos');
    const tabela = $('tabela-dias').tBodies[0];
    grafico.replaceChildren(); rotulos.replaceChildren(); tabela.replaceChildren();
    dias.forEach((d, i) => {
      const nome = d.hoje ? 'hoje' : d.rotulo;
      const dica = `${nome}: ${plural(d.n, 'cadastro', 'cadastros')}`;
      const col = el('div', d.hoje ? 'dia hoje' : 'dia');
      col.tabIndex = 0;
      col.dataset.dica = dica;
      col.setAttribute('role', 'img');
      col.setAttribute('aria-label', dica);
      const barra = el('span', 'barra');
      barra.style.height = d.n ? `${(d.n / maior) * 100}%` : '2px';
      if (d.n && (d.hoje || i === iMaior)) { // número só em hoje e no maior dia (o resto fica no toque)
        const v = el('span', 'valor', String(d.n));
        v.style.bottom = `${(d.n / maior) * 100}%`;
        col.append(v);
      }
      col.append(barra);
      grafico.append(col);
      const marco = d.hoje || i === 0 || i === 7;
      rotulos.append(el('span', `${marco ? 'marco' : ''}${d.hoje ? ' hoje' : ''}`.trim() || null, nome));
      const tr = document.createElement('tr');
      tr.append(el('td', null, nome), el('td', null, String(d.n)));
      tabela.append(tr);
    });
  }

  function desenharLista() {
    const ol = $('registros');
    ol.replaceChildren();
    const itens = dados.itens.filter((r) => filtro === 'todos' || r.tipo === filtro);
    itens.forEach((r) => {
      const posicao = dados.total - dados.itens.indexOf(r); // ordem de chegada: o primeiro é o nº 1
      const tel = telefone(r.whatsapp);
      const ehCasa = r.tipo === 'hamburgueria';
      const cidade = String(r.cidade || '').trim();
      const li = el('li', 'registro');

      const mini = el('span', 'mini');
      mini.setAttribute('aria-hidden', 'true');
      if (typeof carimboHamburguei === 'function') {
        mini.innerHTML = carimboHamburguei({ nome: (cidade || 'SUA CIDADE').toUpperCase().slice(0, 22), cidade: ehCasa ? 'PARCEIRA' : 'FUNDADOR', data: dataCarimbo(r.criado_em), semNumero: true, tam: 56, rot: 0, semente: (r.id % 9) + 2 });
      }
      li.append(mini, el('span', 'n', `nº ${posicao}`));

      const meio = el('div');
      const quem = el('p', ehCasa ? 'quem' : 'quem inteiro', ehCasa ? (r.casa || 'Hamburgueria sem nome') : tel.texto);
      if (ehCasa) quem.append(el('span', 'tipo', 'hamburgueria'));
      meio.append(quem);
      const onde = el('p', 'onde'); // cidade, telefone e data; telefone e data nunca quebram no meio
      [cidade, ehCasa ? tel.texto : null, quando(r.criado_em)].filter(Boolean).forEach((t, i) => {
        if (i) onde.append(', ');
        onde.append(i === 0 ? document.createTextNode(t) : el('span', 'inteiro', t));
      });
      meio.append(onde);
      if (r.email && /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(r.email)) {
        const p = el('p', 'onde');
        const a = el('a', null, r.email);
        a.href = `mailto:${r.email}`;
        p.append(a);
        meio.append(p);
      }
      li.append(meio);

      if (/^\d{10,13}$/.test(tel.wa)) {
        const chamar = el('a', 'botao secundario pequeno', 'Chamar');
        chamar.href = `https://wa.me/${tel.wa}`;
        chamar.target = '_blank';
        chamar.rel = 'noopener noreferrer';
        chamar.setAttribute('aria-label', `Chamar ${ehCasa ? (r.casa || 'a hamburgueria') : tel.texto} no WhatsApp`);
        li.append(chamar);
      }
      ol.append(li);
    });
    const vazio = $('vazio');
    vazio.hidden = itens.length > 0;
    vazio.textContent = dados.total
      ? 'Nenhum cadastro desse tipo ainda.'
      : 'Ninguém aqui ainda. Quem entrar na lista pelo hamburguei.com.br aparece nesta página, o mais novo em cima.';
  }

  function desenhar() {
    $('total').textContent = dados.total;
    $('rotulo-total').textContent = dados.total === 1 ? 'cadastro' : 'cadastros';
    $('quebra').textContent = `${plural(dados.visitantes, 'pessoa', 'pessoas')} e ${plural(dados.hamburguerias, 'hamburgueria', 'hamburguerias')}`;
    $('atualizada').textContent = `Atualizada às ${horaAgora(dados.agora)}.`;

    const cidades = $('lista-cidades');
    cidades.replaceChildren();
    if (!dados.cidades.length) cidades.append(el('li', 'nenhuma', 'Ninguém ainda.'));
    const maior = Math.max(1, ...dados.cidades.map((c) => c.n));
    for (const c of dados.cidades) {
      const li = el('li');
      const linha = el('span', 'linha');
      linha.append(el('span', null, c.cidade), el('span', null, String(c.n)));
      const trilho = el('span', 'trilho');
      trilho.setAttribute('aria-hidden', 'true');
      const cheio = el('i');
      cheio.style.width = `${(c.n / maior) * 100}%`;
      trilho.append(cheio);
      li.append(linha, trilho);
      cidades.append(li);
    }

    const contagem = { todos: dados.total, visitante: dados.visitantes, hamburgueria: dados.hamburguerias };
    const nomes = { todos: 'Todos', visitante: 'Pessoas', hamburgueria: 'Hamburguerias' };
    document.querySelectorAll('.filtro').forEach((b) => {
      const f = b.dataset.filtro;
      b.replaceChildren(document.createTextNode(`${nomes[f]} `), el('span', 'n', String(contagem[f])));
      b.setAttribute('aria-pressed', String(f === filtro));
    });
    desenharDias();
    desenharLista();
    if (new URLSearchParams(location.search).get('destino') === 'plataforma') {
      location.replace('/admin/plataforma/');
      return;
    }
    mostrar('painel');
  }

  // cliques da vitrine: a mesma barra das cidades (nome e número em cima, barra marinho no trilho a 10%)
  const ORIGENS = { site: 'na vitrine', insta: 'no Instagram', zap: 'no WhatsApp', direto: 'direto no link', outro: 'de outro lugar' };
  async function carregarVitrine() {
    const lista = $('lista-vitrine');
    const resumo = $('vitrine-resumo');
    const origens = $('vitrine-origens');
    try {
      const r = await fetch('/api/admin/cliques', { credentials: 'same-origin', cache: 'no-store' });
      if (!r.ok) throw new Error(String(r.status));
      const v = await r.json();
      lista.replaceChildren();
      origens.textContent = '';
      if (!v.tabela) {
        resumo.textContent = 'A vitrine ainda não está no ar. Os cliques aparecem aqui quando ela entrar.';
        return;
      }
      const falta = v.sem_afiliado ? ` ${plural(v.sem_afiliado, 'produto ainda está', 'produtos ainda estão')} sem link de afiliado.` : '';
      resumo.textContent = v.total
        ? `${plural(v.total, 'clique', 'cliques')} nos últimos 30 dias.${falta}`
        : `Nenhum clique nos últimos 30 dias.${falta}`;
      const maior = Math.max(1, ...v.produtos.map((p) => p.n));
      for (const p of v.produtos) {
        const li = el('li');
        const linha = el('span', 'linha');
        linha.append(el('span', null, p.nome), el('span', null, String(p.n)));
        const trilho = el('span', 'trilho');
        trilho.setAttribute('aria-hidden', 'true');
        const cheio = el('i');
        cheio.style.width = `${(p.n / maior) * 100}%`;
        trilho.append(cheio);
        li.append(linha, trilho);
        lista.append(li);
      }
      if (v.origens.length) origens.textContent = 'De onde: ' + v.origens.map((o) => `${o.n} ${ORIGENS[o.origem] || o.origem}`).join(', ') + '.';
    } catch {
      resumo.textContent = 'Não deu pra abrir os cliques agora.';
    }
  }

  async function carregar(motivo) {
    try {
      const r = await fetch('/api/admin/lista', { credentials: 'same-origin', cache: 'no-store' });
      if (r.status === 401) {
        if (motivo === 'venceu') $('aviso-entrar').textContent = 'Sua entrada venceu. Entra de novo.';
        mostrar('entrar');
        $('senha').focus();
        return;
      }
      if (r.status === 503) {
        $('texto-falha').textContent = 'O admin está desligado: falta a senha no Cloudflare.';
        mostrar('falha');
        return;
      }
      if (!r.ok) throw new Error(String(r.status));
      dados = await r.json();
      desenhar();
      carregarVitrine();
    } catch {
      $('texto-falha').textContent = 'Não deu pra abrir a lista agora. Tenta de novo em um minuto.';
      mostrar('falha');
    }
  }

  $('form-entrar').addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const campo = $('senha');
    const aviso = $('aviso-entrar');
    const botao = $('botao-entrar');
    if (!campo.value) {
      campo.setAttribute('aria-invalid', 'true');
      aviso.textContent = 'Falta a senha.';
      campo.focus();
      return;
    }
    botao.disabled = true;
    aviso.textContent = '';
    try {
      const r = await fetch('/api/admin/entrar', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ senha: campo.value }),
      });
      if (r.ok) {
        campo.value = '';
        campo.removeAttribute('aria-invalid');
        await carregar();
      } else if (r.status === 401) {
        campo.setAttribute('aria-invalid', 'true');
        aviso.textContent = 'Senha errada. Confere e tenta de novo.';
        campo.select();
      } else if (r.status === 429) {
        aviso.textContent = 'Muitas tentativas erradas. Espera 15 minutos e tenta de novo.';
      } else {
        aviso.textContent = 'Não deu pra entrar agora. Tenta de novo em um minuto.';
      }
    } catch {
      aviso.textContent = 'Sem conexão. Confere a internet e tenta de novo.';
    } finally {
      botao.disabled = false;
    }
  });

  $('mostrar').addEventListener('click', () => {
    const campo = $('senha');
    const aberta = campo.type === 'text';
    campo.type = aberta ? 'password' : 'text';
    $('mostrar').textContent = aberta ? 'Mostrar a senha' : 'Esconder a senha';
    $('mostrar').setAttribute('aria-pressed', String(!aberta));
  });

  document.querySelectorAll('.filtro').forEach((b) => b.addEventListener('click', () => {
    filtro = b.dataset.filtro;
    document.querySelectorAll('.filtro').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    desenharLista();
  }));

  $('atualizar').addEventListener('click', () => carregar('venceu'));
  $('tentar').addEventListener('click', () => { mostrar('abrindo'); carregar(); });
  $('sair').addEventListener('click', async () => {
    try { await fetch('/api/admin/sair', { method: 'POST', credentials: 'same-origin' }); } catch { /* sai mesmo assim */ }
    dados = null;
    $('aviso-entrar').textContent = '';
    mostrar('entrar');
    $('senha').focus();
  });

  carregar();
})();
