// Hamburguei · admin da lista de espera. Lê /api/admin/lista (com o cookie da sessão) e monta a tela.
// Tudo que veio do formulário do site entra como texto (textContent), nunca como HTML.
(() => {
  const $ = (id) => document.getElementById(id);
  const telas = ['abrindo', 'entrar', 'painel', 'falha'];
  let dados = null;
  let filtro = 'todos';

  function mostrar(qual) {
    for (const t of telas) $(t).hidden = t !== qual;
    $('controles').hidden = qual !== 'painel';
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
  function quando(utc) {
    const data = new Date(String(utc).replace(' ', 'T') + 'Z');
    const p = Object.fromEntries(new Intl.DateTimeFormat('pt-BR', { ...fuso, day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(data).map((x) => [x.type, x.value]));
    return `${p.day}/${p.month} às ${p.hour}h${p.minute}`;
  }
  function horaAgora(iso) {
    const p = Object.fromEntries(new Intl.DateTimeFormat('pt-BR', { ...fuso, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date(iso)).map((x) => [x.type, x.value]));
    return `${p.hour}h${p.minute}`;
  }

  function el(tag, classe, texto) {
    const e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto != null) e.textContent = texto;
    return e;
  }

  function desenharLista() {
    const ol = $('registros');
    ol.replaceChildren();
    const total = dados.itens.length;
    const itens = dados.itens.filter((r) => filtro === 'todos' || r.tipo === filtro);
    itens.forEach((r) => {
      const posicao = dados.total - dados.itens.indexOf(r); // ordem de chegada: o primeiro é o nº 1
      const tel = telefone(r.whatsapp);
      const ehCasa = r.tipo === 'hamburgueria';
      const li = el('li', 'registro');
      li.append(el('span', 'n', `nº ${posicao}`));

      const meio = el('div');
      const quem = el('p', ehCasa ? 'quem' : 'quem inteiro', ehCasa ? (r.casa || 'Hamburgueria sem nome') : tel.texto);
      if (ehCasa) quem.append(el('span', 'tipo', 'hamburgueria'));
      meio.append(quem);
      // cidade, telefone e data; telefone e data nunca quebram no meio
      const onde = el('p', 'onde');
      [String(r.cidade || '').trim(), ehCasa ? tel.texto : null, quando(r.criado_em)].filter(Boolean).forEach((t, i) => {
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
    $('vazio').hidden = itens.length > 0;
    if (!itens.length && total) $('vazio').textContent = 'Nenhum cadastro desse tipo ainda.';
    else if (!total) $('vazio').textContent = 'Ninguém aqui ainda. Quem entrar na lista pelo hamburguei.com.br aparece nesta página, o mais novo em cima.';
  }

  function desenhar() {
    $('total').textContent = dados.total;
    $('rotulo-total').textContent = dados.total === 1 ? 'cadastro' : 'cadastros';
    $('quebra').textContent = `${plural(dados.visitantes, 'pessoa', 'pessoas')} e ${plural(dados.hamburguerias, 'hamburgueria', 'hamburguerias')}`;
    $('atualizada').textContent = `Atualizada às ${horaAgora(dados.agora)}.`;

    const cidades = $('lista-cidades');
    cidades.replaceChildren();
    if (!dados.cidades.length) cidades.append(el('li', 'nenhuma', 'Ninguém ainda.'));
    for (const c of dados.cidades) {
      const li = el('li');
      li.append(el('span', null, c.cidade), el('span', 'n', c.n));
      cidades.append(li);
    }

    const contagem = { todos: dados.total, visitante: dados.visitantes, hamburgueria: dados.hamburguerias };
    const nomes = { todos: 'Todos', visitante: 'Pessoas', hamburgueria: 'Hamburguerias' };
    document.querySelectorAll('.filtro').forEach((b) => {
      const f = b.dataset.filtro;
      b.replaceChildren(document.createTextNode(`${nomes[f]} `), el('span', 'n', contagem[f]));
      b.setAttribute('aria-pressed', String(f === filtro));
    });
    desenharLista();
    mostrar('painel');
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
