import { mesmaOrigem } from '../../../servidor/sessao.js';
import {
  aparelhoConhecido,
  cookieDoAparelho,
  endereco,
  limparTentativas,
  reservarTentativa,
} from '../../../servidor/freio.js';
import { revisar } from '../../../servidor/revisao.js';
// Admin da lista de espera (só o Fernando): POST /api/admin/entrar e /sair, GET /api/admin/lista, /planilha e /cliques
// (os cliques da vitrine de equipamentos nos últimos 30 dias).
// A senha mora no segredo ADMIN_SENHA do Cloudflare Pages, nunca no código. A sessão é um cookie assinado
// com uma chave que nasce da senha e do SAL: trocar a senha derruba todas as sessões abertas.
// Sem ADMIN_SENHA, o admin fica desligado (503).

import catalogo from '../../../vitrine/produtos.json';

const COOKIE = 'hb_admin';
const APARELHO = 'hb_admin_aparelho';
const SESSAO_DIAS = 30;
const ERRADAS_POR_ENDERECO = 5; // em 15 minutos
const ERRADAS_NO_TOTAL = 50; // em 15 minutos, somando os endereços; não vale pra aparelho que já entrou

const BASE = {
  'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow',
  'Referrer-Policy': 'no-referrer',
};
const json = (corpo, status = 200, extra = {}) =>
  new Response(JSON.stringify(corpo), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...BASE, ...extra },
  });

const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const b64url = (buf) =>
  btoa(String.fromCharCode(...new Uint8Array(buf)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
const sha256 = (texto) => crypto.subtle.digest('SHA-256', enc.encode(texto));

// compara sem deixar o tempo de resposta contar quantos bytes bateram
function iguais(a, b) {
  const x = new Uint8Array(a);
  const y = new Uint8Array(b);
  if (x.length !== y.length) return false;
  let diferenca = 0;
  for (let i = 0; i < x.length; i++) diferenca |= x[i] ^ y[i];
  return diferenca === 0;
}

async function assinar(env, exp) {
  const bruto = await sha256(`hamburguei-admin|${env.SAL || ''}|${env.ADMIN_SENHA}`);
  const chave = await crypto.subtle.importKey('raw', bruto, { name: 'HMAC', hash: 'SHA-256' }, false, [
    'sign',
  ]);
  return b64url(await crypto.subtle.sign('HMAC', chave, enc.encode(`admin.${exp}`)));
}

async function sessaoValida(env, request) {
  const m = (request.headers.get('Cookie') || '').match(
    /(?:^|;\s*)hb_admin=(\d{9,11})\.([A-Za-z0-9_-]{20,})/,
  );
  if (!m) return false;
  const exp = Number(m[1]);
  if (!(exp > Date.now() / 1000)) return false;
  return iguais(enc.encode(await assinar(env, exp)), enc.encode(m[2]));
}

async function entrar(request, env) {
  if (!mesmaOrigem(request)) return json({ ok: false, erro: 'origem' }, 403);
  const db = env.DB;
  let dados;
  try {
    dados = await request.json();
  } catch {
    return json({ ok: false, erro: 'dados' }, 400);
  }
  await db.prepare("DELETE FROM admin_tentativas WHERE criado_em < datetime('now', '-1 day')").run();
  // aparelho que já entrou não depende do limite geral: ninguém de fora tranca o dono
  const conhecido = await aparelhoConhecido(request, env.SAL, APARELHO, 'admin');
  const chave = conhecido || hex(await sha256(endereco(request) + (env.SAL || 'hamburguei')));
  const liberada = await reservarTentativa(
    db,
    'admin_tentativas',
    chave,
    ERRADAS_POR_ENDERECO,
    conhecido ? null : ERRADAS_NO_TOTAL,
  );
  if (!liberada) return json({ ok: false, erro: 'muitas' }, 429);

  const senha = String((dados && dados.senha) || '').slice(0, 200);
  if (!iguais(await sha256(senha), await sha256(env.ADMIN_SENHA))) {
    await new Promise((fim) => setTimeout(fim, 600)); // atrasa quem tenta adivinhar
    return json({ ok: false, erro: 'senha' }, 401);
  }
  await limparTentativas(db, 'admin_tentativas', chave);
  const exp = Math.floor(Date.now() / 1000) + SESSAO_DIAS * 86400;
  const cookie = `${COOKIE}=${exp}.${await assinar(env, exp)}; Path=/api/admin; Max-Age=${SESSAO_DIAS * 86400}; HttpOnly; Secure; SameSite=Strict`;
  return lembrarAparelho(request, env, json({ ok: true }, 200, { 'Set-Cookie': cookie }));
}

// Só chamar com a senha conferida ou a sessão válida.
async function lembrarAparelho(request, env, resposta) {
  if (env.SAL && !(await aparelhoConhecido(request, env.SAL, APARELHO, 'admin')))
    resposta.headers.append('Set-Cookie', await cookieDoAparelho(env.SAL, APARELHO, 'admin', '/api/admin'));
  return resposta;
}

function sair(request) {
  if (!mesmaOrigem(request)) return json({ ok: false, erro: 'origem' }, 403);
  return json({ ok: true }, 200, {
    'Set-Cookie': `${COOKIE}=; Path=/api/admin; Max-Age=0; HttpOnly; Secure; SameSite=Strict`,
  });
}

async function lista(env) {
  const db = env.DB;
  const [itens, tipos, cidades, porDia] = await db.batch([
    db.prepare(
      'SELECT id, tipo, casa, cidade, whatsapp, email, criado_em FROM lista ORDER BY id DESC LIMIT 1000',
    ),
    db.prepare('SELECT tipo, COUNT(*) AS n FROM lista GROUP BY tipo'),
    // cidade escrita de jeitos diferentes ("andradina", "Andradina ") conta junto
    db.prepare(
      'SELECT MIN(trim(cidade)) AS cidade, COUNT(*) AS n FROM lista GROUP BY lower(trim(cidade)) ORDER BY n DESC, cidade LIMIT 12',
    ),
    // cadastros por dia em Brasília (UTC−3, sem horário de verão desde 2019), últimos 15 dias
    db.prepare(
      "SELECT date(criado_em, '-3 hours') AS dia, COUNT(*) AS n FROM lista WHERE criado_em >= datetime('now', '-15 days') GROUP BY dia ORDER BY dia",
    ),
  ]);
  const porTipo = { visitante: 0, hamburgueria: 0 };
  for (const t of tipos.results) porTipo[t.tipo] = t.n;
  return json({
    ok: true,
    total: porTipo.visitante + porTipo.hamburgueria,
    visitantes: porTipo.visitante,
    hamburguerias: porTipo.hamburgueria,
    cidades: cidades.results,
    por_dia: porDia.results,
    itens: itens.results,
    agora: new Date().toISOString(),
  });
}

// cliques da vitrine (/ir/<produto>), últimos 30 dias: por produto e por origem (?de=). Antes da migração 0003, vazio.
async function cliques(env) {
  const db = env.DB;
  const nomes = new Map(catalogo.produtos.map((p) => [p.slug, p.nome]));
  const semAfiliado = catalogo.produtos.filter((p) => !p.afiliado).length;
  try {
    const [total, produtos, origens] = await db.batch([
      db.prepare("SELECT COUNT(*) AS n FROM cliques WHERE criado_em >= datetime('now', '-30 days')"),
      db.prepare(
        "SELECT produto, COUNT(*) AS n FROM cliques WHERE criado_em >= datetime('now', '-30 days') GROUP BY produto ORDER BY n DESC, produto LIMIT 10",
      ),
      db.prepare(
        "SELECT origem, COUNT(*) AS n FROM cliques WHERE criado_em >= datetime('now', '-30 days') GROUP BY origem ORDER BY n DESC, origem LIMIT 6",
      ),
    ]);
    return json({
      ok: true,
      tabela: true,
      total: total.results[0]?.n || 0,
      produtos: produtos.results.map((r) => ({
        produto: r.produto,
        nome: nomes.get(r.produto) || r.produto,
        n: r.n,
      })),
      origens: origens.results,
      sem_afiliado: semAfiliado,
      itens: catalogo.produtos.length,
    });
  } catch {
    return json({
      ok: true,
      tabela: false,
      total: 0,
      produtos: [],
      origens: [],
      sem_afiliado: semAfiliado,
      itens: catalogo.produtos.length,
    });
  }
}

// "(18) 99999-1000": texto, pra planilha não virar número científico
function telefone(digitos) {
  let d = String(digitos || '').replace(/\D/g, '');
  if ((d.length === 12 || d.length === 13) && d.startsWith('55')) d = d.slice(2);
  if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return d;
}

const horaDeBrasilia = (utc) =>
  new Date(String(utc).replace(' ', 'T') + 'Z').toLocaleString('pt-BR', {
    timeZone: 'America/Sao_Paulo',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

// célula de planilha: aspas sempre e nada que a planilha leia como fórmula
function celula(valor) {
  let v = valor == null ? '' : String(valor);
  if (/^[=+\-@\t\r]/.test(v)) v = `'${v}`;
  return `"${v.replace(/"/g, '""')}"`;
}

async function planilha(env) {
  const { results } = await env.DB.prepare(
    'SELECT id, tipo, casa, cidade, whatsapp, email, origem, criado_em FROM lista ORDER BY id ASC',
  ).all();
  const linhas = [
    ['nº', 'chegou em (Brasília)', 'tipo', 'hamburgueria', 'cidade', 'WhatsApp', 'e-mail', 'veio de'],
  ];
  results.forEach((r, i) => {
    linhas.push([
      i + 1,
      horaDeBrasilia(r.criado_em),
      r.tipo === 'hamburgueria' ? 'hamburgueria' : 'quem visita',
      r.casa,
      r.cidade,
      telefone(r.whatsapp),
      r.email,
      r.origem,
    ]);
  });
  const csv = '﻿' + linhas.map((l) => l.map(celula).join(';')).join('\r\n') + '\r\n';
  const dia = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' }); // AAAA-MM-DD
  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="lista-hamburguei-${dia}.csv"`,
      ...BASE,
    },
  });
}

export async function onRequest({ request, env, params }) {
  if (!env.ADMIN_SENHA) return json({ ok: false, erro: 'desligado' }, 503);
  const rota = [].concat(params.rota || []).join('/');
  const metodo = request.method;
  try {
    if (rota === 'entrar' && metodo === 'POST') return await entrar(request, env);
    if (rota === 'sair' && metodo === 'POST') return sair(request);
    if (!(await sessaoValida(env, request))) return json({ ok: false, erro: 'entrar' }, 401);
    if (rota === 'resumo' && metodo === 'GET') {
      const total = await env.DB.prepare('SELECT COUNT(*) AS total FROM lista').first('total');
      return json({ ok: true, total });
    }
    if (rota === 'lista' && metodo === 'GET') return await lembrarAparelho(request, env, await lista(env));
    if (rota === 'planilha' && metodo === 'GET') return await planilha(env);
    if (rota === 'cliques' && metodo === 'GET') return await cliques(env);
    return await revisar({ rota, metodo, request, env, json });
  } catch (e) {
    return json({ ok: false, erro: 'servidor' }, 500);
  }
}
