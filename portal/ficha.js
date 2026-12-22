import { lerRota } from './rota.js';
function fichaPublica(d, id) {
  const q = (s) => document.querySelector(s),
    f = d.ficha || {},
    nome = d.nome + ' ' + d.cidade + ' ' + d.uf;
  document.body.classList.add('detalhe');
  q('#lista').hidden = q('#nota').hidden = true;
  for (const el of document.querySelectorAll('#perfil,main>.painelCasa')) el.hidden = false;
  const orig = id === 'original-andradina';
  const fotos = orig
    ? [
        ['original-1000', 'Burguer Original'],
        ['salad-600', 'Salad'],
        ['batata-cheddar-600', 'Batata com cheddar'],
      ]
    : [];
  for (const [arquivo, alt] of fotos) {
    const img = new Image();
    img.src = 'img/casas/' + arquivo + '.webp';
    img.alt = alt;
    q('#fotos').append(img);
  }
  if (f.foto) {
    const img = new Image();
    img.src = f.foto;
    img.alt = 'Foto enviada para ' + d.nome;
    q('#fotos').prepend(img);
  }
  function link(text, href, area = '#pedir') {
    const a = document.createElement('a');
    a.textContent = text;
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.className = 'botao chapa';
    q(area).append(a);
    return a;
  }
  if (f.menu) link('Cardápio e pedidos ↗', f.menu);
  if (f.ifood) link('Pedir no iFood ↗', f.ifood);
  if (f.telefone) link('WhatsApp ↗', 'https://wa.me/55' + f.telefone);
  if (f.salao) link('Cardápio do salão ↗', f.salao, '#links');
  if (f.site) link('Ver canal da casa ↗', f.site, '#links');
  const mapa =
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(f.endereco ? f.endereco + ' ' + d.cidade + ' ' + d.uf : nome);
  link(f.endereco ? 'Ver endereço no mapa ↗' : 'Pesquisar no mapa ↗', mapa, '#links');
  if (!f.ifood)
    link(
      'Pesquisar no iFood ↗',
      'https://www.ifood.com.br/busca?q=' + encodeURIComponent(d.nome),
      '#links',
    );
  if (!q('#fotos img')) link('Procurar fotos no Maps ↗', mapa, '#links');
  q('#descricao').textContent =
    f.descricao || 'Ainda estamos reunindo informações sobre esta casa. Confirme o local antes de sair.';
  q('#end').textContent = f.endereco || 'Endereço comercial a confirmar';
  q('#hora').textContent = f.horario || 'Horários a confirmar';
  q('#canal').textContent = [!f.menu ? 'Cardápio digital' : '', !f.ifood ? 'Loja no iFood' : '']
    .filter(Boolean)
    .join(' e ');
  if (q('#canal').textContent) q('#canal').textContent += ' • link a confirmar';
  const primeiro = q('#pedir a') || q('#links a');
  primeiro.dataset.cta = 'principal';
  q('#acao').removeAttribute('data-cta');
  q('#gestao').append(q('#acao'), q('#status'), q('form'));
  const route = q('#salvar');
  function refresh() {
    const ids = lerRota();
    route.textContent = ids.includes(id) ? 'Remover da rota' : 'Quero conhecer';
    q('#progresso').textContent =
      ids.length >= 3 ? 'Rota montada • ' + ids.length + ' casas' : ids.length + ' de 3 casas na rota';
    return ids;
  }
  try {
    refresh();
    route.onclick = () => {
      const ids = refresh();
      localStorage.setItem(
        'hg-rota',
        JSON.stringify(ids.includes(id) ? ids.filter((s) => s !== id) : [...ids, id]),
      );
      refresh();
    };
  } catch {
    route.hidden = true;
  }
  const ed = q('#editar');
  if (!d.logado) {
    ed.hidden = true;
    const a = q('#loginFicha');
    a.hidden = false;
    a.href = 'conta?voltar=' + encodeURIComponent('guia?casa=' + id);
  }
  ed.onsubmit = async (e) => {
    e.preventDefault();
    const out = q('#retorno'),
      b = ed.querySelector('button');
    b.disabled = true;
    try {
      const obj = Object.fromEntries(new FormData(ed));
      obj.slug = id;
      const file = ed.querySelector('[type=file]').files[0];
      if (file) {
        if (!obj.direitos) throw Error('Confirme a autorização da foto.');
        if (file.size > 12000000) throw Error('Escolha uma foto de até 12 MB.');
        const img = await createImageBitmap(file),
          canvas = document.createElement('canvas'),
          s = Math.min(1, 1000 / Math.max(img.width, img.height));
        canvas.width = img.width * s;
        canvas.height = img.height * s;
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        obj.foto = canvas.toDataURL('image/jpeg', 0.73);
        img.close();
      }
      const res = await fetch('/api/ficha', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(obj),
      }).then((r) => r.json());
      if (!res.ok) throw Error(res.erro || 'Tente novamente.');
      ed.reset();
      out.textContent = 'Recebido. A equipe vai conferir antes de publicar.';
    } catch (err) {
      out.textContent = err.message;
    } finally {
      b.disabled = false;
    }
  };
}

export { fichaPublica };
