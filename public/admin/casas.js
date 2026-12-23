const area = document.querySelector('#casas'),
  estado = document.querySelector('#estado');
const SEM_CONFIRMAR = 'e-mail não confirmado';
async function carregar() {
  const r = await fetch('/api/admin/casas?pendentes=1', { credentials: 'same-origin' });
  if (r.status === 401) {
    location.href = '/admin/';
    return;
  }
  const dados = await r.json();
  if (!dados.ok) {
    estado.textContent = 'Não foi possível abrir a revisão.';
    return;
  }
  const pendentes = dados.casas.filter((c) => c.estado_cadastro === 'pendente');
  estado.textContent = pendentes.length + ' casa(s) aguardando revisão';
  area.replaceChildren(
    ...pendentes.map((c) => {
      const artigo = document.createElement('article');
      const titulo = document.createElement('h2');
      titulo.textContent = c.nome;
      const detalhes = document.createElement('p');
      detalhes.textContent = `${c.endereco} · ${c.cidade}, ${c.estado} · CNPJ ${c.cnpj || 'não informado'} · WhatsApp ${c.whatsapp}`;
      const pessoa = document.createElement('p');
      pessoa.textContent = `Enviada por ${c.responsavel} (${c.email}, ${SEM_CONFIRMAR}) em ${c.criado_em}`;
      artigo.append(titulo, detalhes, pessoa);
      for (const [rotulo, novoEstado] of [
        ['Aprovar', 'aprovada'],
        ['Recusar', 'recusada'],
      ]) {
        const botao = document.createElement('button');
        botao.type = 'button';
        botao.textContent = rotulo;
        botao.addEventListener('click', async () => {
          botao.disabled = true;
          const resposta = await fetch('/api/admin/casas/revisar', {
            method: 'POST',
            credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: c.id, estado: novoEstado }),
          })
            .then((r) => r.json())
            .catch(() => ({ ok: false }));
          if (resposta.ok) carregar();
          else {
            estado.textContent = 'Não foi possível revisar esta casa.';
            botao.disabled = false;
          }
        });
        artigo.append(botao);
      }
      return artigo;
    }),
  );
}
carregar().catch(() => (estado.textContent = 'Não foi possível carregar as casas.'));
async function vinculos() {
  const area = document.querySelector('#vinculos');
  const r = await fetch('/api/admin/vinculos');
  if (!r.ok) {
    area.textContent = 'Entre novamente no painel.';
    return;
  }
  const pedidos = await r.json();
  area.textContent = pedidos.length ? '' : 'Nenhum pedido pendente.';
  for (const p of pedidos) {
    const card = document.createElement('article');
    card.textContent = [
      p.nome,
      p.cidade,
      p.cnpj,
      p.pessoa,
      p.email + ' (' + SEM_CONFIRMAR + ')',
      p.contato,
    ].join(' · ');
    for (const s of ['aprovado', 'recusado']) {
      const b = document.createElement('button');
      b.textContent = s === 'aprovado' ? 'Confirmar responsável' : 'Recusar';
      b.onclick = async () => {
        if (!confirm('Marcar o pedido de ' + p.pessoa + ' como ' + s + '?')) return;
        const a = await fetch('/api/admin/vinculos', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: p.id, situacao: s }),
        }).then((x) => x.json());
        if (!a.ok) alert('Confira a sessão e atualize a lista.');
        await vinculos();
      };
      card.append(b);
    }
    area.append(card);
  }
}
vinculos();
// Campos que levam o cliente e o pedido pra outro lugar.
const CONTATOS = { telefone: 'o WhatsApp', menu: 'o cardápio', ifood: 'o iFood', site: 'o site' };
function comparacao(campo, antes, depois) {
  const bloco = document.createElement('div');
  const valor = (rotulo, v) => {
    const p = document.createElement('p');
    p.append(rotulo + ': ');
    if (campo === 'foto' && v) {
      const img = document.createElement('img');
      img.src = v;
      img.width = 220;
      img.alt = 'Foto, ' + rotulo.toLowerCase();
      p.append(img);
    } else p.append(v || 'vazio');
    return p;
  };
  const titulo = document.createElement('b');
  titulo.textContent = campo;
  bloco.className = 'comparacao';
  bloco.append(titulo, valor('Antes', antes), valor('Depois', depois));
  return bloco;
}
async function fotos() {
  const area = document.querySelector('#revisarFotos');
  const rows = await fetch('/api/admin/fichas').then((r) => r.json());
  area.textContent = rows.length ? '' : 'Sem sugestões pendentes.';
  for (const row of rows) {
    const card = document.createElement('article');
    card.textContent = [row.nome, row.cidade, row.email + ' (' + SEM_CONFIRMAR + ')'].join(' • ');
    const novos = JSON.parse(row.dados),
      atuais = JSON.parse(row.atual || '{}');
    const trocas = [];
    for (const [k, v] of Object.entries(novos)) {
      const antes = atuais[k];
      if (CONTATOS[k] && antes && antes !== v) trocas.push(CONTATOS[k]);
      card.append(comparacao(k, antes, v));
    }
    if (trocas.length) {
      const alerta = document.createElement('p');
      alerta.className = 'alerta';
      alerta.textContent =
        'Atenção: troca ' + trocas.join(', ') + ' que já está no ar. Confirme com a casa antes de publicar.';
      card.prepend(alerta);
    }
    for (const estado of ['publicada', 'recusada']) {
      const b = document.createElement('button');
      b.textContent = estado === 'publicada' ? 'Publicar sugestão' : 'Recusar';
      b.onclick = async () => {
        const aviso =
          estado === 'publicada' && trocas.length
            ? 'Esta sugestão troca ' + trocas.join(', ') + '. Você confirmou com a casa?'
            : 'Marcar como ' + estado + '?';
        if (!confirm(aviso)) return;
        const res = await fetch('/api/admin/fichas', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: row.id, estado }),
        }).then((r) => r.json());
        if (!res.ok) alert('Confira a sessão.');
        await fotos();
      };
      card.append(b);
    }
    area.append(card);
  }
}
fotos();
