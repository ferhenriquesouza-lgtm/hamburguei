const estado = document.querySelector('#estado');
const voltar = new URLSearchParams(location.search).get('voltar');
function destino() {
  if (voltar && /^guia\?casa=[a-z0-9-]+$/.test(voltar)) {
    location.href = voltar;
    return;
  }
  if (voltar && /^[a-z-]+\.html(?:#[a-z-]+)?$/.test(voltar)) location.href = voltar;
}
async function carregar() {
  try {
    const r = await fetch('/api/conta/painel', { credentials: 'same-origin' }),
      dados = await r.json();
    if (!r.ok) throw Error();
    if (!dados.usuario) return;
    document.querySelector('#formularios').hidden = true;
    document.querySelector('#conectado').hidden = false;
    document.querySelector('#nome-usuario').textContent =
      dados.usuario.nome + ' · ' + dados.usuario.cidade;

    document.querySelector('#minhas-casas').replaceChildren(
      ...(dados.casas || []).map((c) => {
        const li = document.createElement('li');
        li.textContent = c.nome + ' · ' + c.cidade + ', ' + c.estado + ' · ' + c.estado_cadastro;
        return li;
      }),
    );
    destino();
    const pedidos = dados.pedidos || [];
    for (const p of pedidos) {
      const li = document.createElement('li'),
        a = document.createElement('a');
      a.href = 'guia?casa=' + p.slug;
      a.textContent = p.nome + ' • vínculo ' + p.situacao;
      li.append(a);
      document.querySelector('#minhas-casas').append(li);
    }
  } catch {
    estado.textContent = 'Não foi possível consultar sua conta agora.';
  }
}
for (const id of ['criar', 'entrar'])
  document.querySelector('#' + id).addEventListener('submit', async (e) => {
    e.preventDefault();
    estado.textContent = 'Aguarde…';
    const dados = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const r = await fetch('/api/conta/' + id, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados),
      });
      const resposta = await r.json();
      if (resposta.ok) {
        estado.textContent = 'Conta pronta.';
        await carregar();
        return;
      }
      estado.textContent =
        {
          email_em_uso: 'Este e-mail já tem conta. Entre ao lado.',
          credenciais: 'E-mail ou senha incorretos.',
          muitas: 'Muitas tentativas. Tente mais tarde.',
          dados: 'Confira seus dados. A senha precisa ter 12 caracteres ou mais.',
        }[resposta.erro] || 'Não conseguimos concluir agora. Tente novamente.';
    } catch {
      estado.textContent = 'Sem conexão. Tente novamente.';
    }
  });
document.querySelector('#sair').addEventListener('click', async () => {
  await fetch('/api/conta/sair', { method: 'POST', credentials: 'same-origin' });
  location.reload();
});
carregar();
