import {usuarioAtual,resposta,mesmaOrigem} from './conta/[[rota]].js';
export async function onRequest({env,request}) {
 const db=env.DB, p=new URL(request.url).searchParams;
 const slug=p.get('casa');
 const user=await usuarioAtual(request,db);
 if(request.method==='GET'){
  if(p.has('meus')){
   if(!user)return resposta({erro:'Entre na conta.'},401);
   return resposta((await db.prepare('SELECT g.nome,g.slug,p.situacao FROM pedidos_guia p JOIN guia g USING(slug) WHERE p.usuario=? ORDER BY p.id DESC').bind(user.id).all()).results);
  }
  if(!slug)return resposta((await db.prepare( "SELECT nome,cidade,uf,slug,busca,json_type(dados,'$.menu') IS NOT NULL AS menu,json_type(dados,'$.ifood') IS NOT NULL AS ifood FROM guia LEFT JOIN (SELECT slug,dados FROM fichas WHERE estado='publicada') USING(slug) WHERE visivel=1 ORDER BY cidade,nome").all()).results);
  const casa=await db.prepare('SELECT nome,cidade,uf,dono IS NOT NULL AS vinculada,dono=? AS minha FROM guia WHERE slug=? AND visivel=1').bind(user?.id||0,slug).first();
  if(!casa)return resposta({erro:'Casa indisponível.'},404);
  const pedido=user?await db.prepare('SELECT situacao FROM pedidos_guia WHERE usuario=? AND slug=? ORDER BY id DESC LIMIT 1').bind(user.id,slug).first('situacao'):null;
  const ficha=await db.prepare("SELECT dados,revisado FROM fichas WHERE slug=? AND estado='publicada'").bind(slug).first();
  return resposta({ficha:JSON.parse(ficha?.dados||'{}'),atualizada:ficha?.revisado,...casa,logado:!!user,pedido});
 }
 if(request.method!=='POST'||!mesmaOrigem(request)||!user)return resposta({erro:'Entre na conta.'},403);
 const dados=await request.json().catch(()=>null);
 const tel=String(dados?.telefone||'').replace(/\D/g,'');
 if(!slug||!/^\d{10,11}$/.test(tel))return resposta({erro:'Informe o WhatsApp com DDD.'},400);
 const r=await db.prepare("INSERT OR IGNORE INTO pedidos_guia(slug,usuario,contato) SELECT slug,?,? FROM guia WHERE slug=? AND dono IS NULL AND visivel=1 AND (SELECT COUNT(*) FROM pedidos_guia WHERE usuario=? AND criado>datetime('now','-1 day'))<5").bind(user.id,tel,slug,user.id).run();
 return r.meta.changes?resposta({ok:true}):resposta({erro:'Pedido já enviado, casa indisponível ou limite diário atingido.'},409);
}
