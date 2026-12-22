// Retrato fictício de 21 de dezembro de 2026, à noite. Sem acesso a dados do dispositivo.
const exemplo = (() => {
  const cidade = 'Andradina, SP';
  const mes = 'dezembro de 2026';
  const casa = {
    nome: 'Chapa do Trilho', cidade, bairro: 'Centro', endereco: 'Rua dos Dormentes, 82',
    horario: 'Quarta a segunda, das 18h às 23h', estado: 'Aberta até as 23h', faixa: 'R$ 28 a R$ 42',
    nota: '4,8', votos: 96, carimbos: 284, distancia: '850 m', parceira: true,
    beneficio: 'Uma porção de fritas por conta da casa',
    regra: 'Pede um hambúrguer no salão, mostra o código no balcão e as fritas saem por conta da casa. Vale uma vez, até 31 de dezembro de 2026, sem reserva.',
    pedidos: [
      {nome:'Duplo do Trilho', preco:'R$ 38', descricao:'Duas carnes na chapa, cheddar e cebola dourada no pão tostado.'},
      {nome:'Expresso', preco:'R$ 32', descricao:'Carne, queijo, picles e cebola roxa no pão de batata.'}
    ]
  };
  const visitas = [
    ['Curva do Ipê','Araçatuba, SP',2], ['Chapa do Tear','Birigui, SP',5],
    ['Pão da Eclusa','Ilha Solteira, SP',9], ['Balsa Onze','Três Lagoas, MS',12],
    ['Viaduto da Chapa','São Paulo, SP',17], [casa.nome,cidade,20]
  ].map(([nome,cidade,dia],i)=>({nome,cidade,dia,num:i+1}));
  const viajante = {nome:'Lia M.', cidade, visitas, clube:'No clube', desde:'dezembro de 2026', amigos:48,
    amigosPerto:['Dani P.','Caio R.','Bia R.','Iara S.'],
    conquistas:[['O primeiro carimbo',0],['Atravessou a divisa pra comer',3],['Já são cinco cidades',4]],
    posicoes:[['Andradina',3],['Estado de SP',48],['Brasil',227]],
    cidades:new Set(visitas.map(v=>v.cidade)).size, estados:new Set(visitas.map(v=>v.cidade.slice(-2))).size};
  const viajantes = [['Dani P.',9],['Caio R.',7],[viajante.nome,visitas.length],['Iara S.',5]];
  const fotos = {
    mesa:['ensaio-mesa','Duplo do Trilho ao lado de um cestinho de fritas na bandeja de metal'],
    patio:['ensaio-patio','Hambúrguer de bacon no pão com gergelim, com fritas e dois molhos'],
    porteira:['ensaio-porteira','Hambúrguer com alface, bacon e molho no pão dourado', 1200],
    ipe:['ensaio-ipe','Dois hambúrgueres e fritas para dividir, vistos de cima'],
    tear:['ensaio-bandeja','Dois hambúrgueres em uma bandeja de metal na saída da cozinha'],
    eclusa:['ensaio-expresso','Expresso com uma carne, queijo, rodelas de picles e cebola roxa no pão de batata'],
    balsa:['ensaio-molhos','Picles picado no molho cremoso, com hambúrguer e fritas ao fundo'],
    viaduto:['ensaio-viaduto','Hambúrguer com queijo e tomate no prato branco sobre o balcão'],
    duplo:['ensaio-duplo','Espátula com duas carnes, cheddar e cebola dourada sobre a base do pão na chapa'],
    grelha:['ensaio-pao','Espátula levantando metade do pão para mostrar o miolo dourado na chapa'],
    cozinha:['ensaio-cozinha','Cozinha aberta com chapa de aço e azulejos claros vista do balcão de madeira'],
    feira:['ensaio-janela','Bandeja com dois hambúrgueres na janela da feira à noite'],
    queijo:['ensaio-queijo','Mão colocando uma fatia de cheddar sobre a carne na chapa de aço'],
    viagem:['ensaio-capa','Duplo do Trilho com duas carnes na chapa, cheddar derretido e cebola dourada no pão com gergelim'],
    balcão:['ensaio-maos','Duplo do Trilho nas mãos de quem vai provar, com cheddar e cebola dourada entre as metades do pão', 1200],
    expresso:['ensaio-expresso','Expresso com uma carne, queijo, rodelas de picles e cebola roxa no pão de batata'],
    postLia:['visao-lia','Duplo do Trilho já mordido na bandeja, com o cheddar e a cebola dourada aparecendo e um guardanapo no canto', 600],
    postDani:['visao-dani','Hambúrguer de bacon com queijo na bandeja, ao lado de dois potinhos de molho e de um copo, com mesas verdes ao fundo', 600],
    salao:['ensaio-salao','Mesas e banco de madeira junto à parede de azulejos, sob as luzes do salão']
  };
  Object.assign(casa,{id:'trilho',foto:'mesa',metros:850,aberta:true});
  function ficha(id,nome,cidade,bairro,endereco,metros,nota,votos,carimbos,aberta,oferta,regra) {
    return {id,nome,cidade,bairro,endereco,metros,nota,votos,carimbos,aberta,parceira:!!oferta,
      beneficio:oferta,regra,foto:id,faixa:'R$ 26 a R$ 39',
      estado:aberta?'Aberta até as 22h':'Fechada hoje',
      horario:aberta?'Todo dia, das 18h às 22h':'Terça a domingo, das 18h às 22h',
      // Espaço que não quebra: o número e a unidade ficam na mesma linha ("450 m", nunca "450" / "m").
      distancia:metros<1000?metros+' m':(metros/1000).toLocaleString('pt-BR')+' km'};
  }
  const outras = [
    ficha('patio','Pátio do Gergelim',cidade,'Vila Mineira','Rua do Pátio, 36',1800,'4,6',78,215,false,
      'Dois molhos pra dividir','Pediu fritas? Escolhe dois molhos no balcão, que é por conta da casa. Vale uma vez, até 31 de dezembro de 2026, sem reserva.'),
    ficha('porteira','Chapa da Porteira',cidade,'Bairro Pereira Jordão','Rua do Curral, 14',450,'4,7',61,168,true),
    ficha('ipe',visitas[0].nome,visitas[0].cidade,'Centro','Rua das Sementes, 71',115000,'4,9',142,342,true,
      'Um segundo hambúrguer pela metade do preço','Foi em dupla? Pedindo dois hambúrgueres no salão, o mais barato sai pela metade. Vale uma vez, até 31 de dezembro de 2026, sem reserva.'),
    ficha('tear',visitas[1].nome,visitas[1].cidade,'Centro','Travessa dos Fios, 49',132000,'4,5',87,190,true),
    ficha('eclusa',visitas[2].nome,visitas[2].cidade,'Zona Norte','Rua da Comporta, 103',62000,'4,8',117,312,true),
    ficha('balsa',visitas[3].nome,visitas[3].cidade,'Centro','Rua do Cais, 115',44000,'4,7',171,389,true),
    ficha('viaduto',visitas[4].nome,visitas[4].cidade,'Bela Vista','Rua dos Arcos, 42',630000,'4,8',193,533,true),
    ficha('feira','Janela do Cerrado','Campo Grande, MS','Centro','Rua das Barracas, 27',365000,'4,6',158,391,true)
  ];
  const casas=[casa,...outras];
  // O artigo de cada casa, pra frase sair certa ("a Chapa do Trilho", "o Pátio do Gergelim").
  const artigos={trilho:'a',patio:'o',porteira:'a',ipe:'a',tear:'a',eclusa:'o',balsa:'a',viaduto:'o',feira:'a'};
  for(const c of casas)c.artigo=artigos[c.id];
  const locais=[...new Set(casas.map(c=>c.cidade))];
  const parceiras=casas.filter(c=>c.parceira);
  const porId=Object.fromEntries(casas.map(c=>[c.id,c]));
  // Pontos inventados no mapa de rua. Em Andradina ficam na distância que a lista mostra, contada do centro.
  const centro={lat:-20.896,lng:-51.379};
  const pontos={trilho:[-20.89094,-51.38515],porteira:[-20.89903,-51.37612],patio:[-20.90135,-51.36266],
    ipe:[-21.2079,-50.4334],tear:[-21.2897,-50.3388],eclusa:[-20.4321,-51.3419],balsa:[-20.7862,-51.7021],
    viaduto:[-23.5589,-46.6466],feira:[-20.4685,-54.6218]};
  for(const c of casas)[c.lat,c.lng]=pontos[c.id];
  // As avaliações são uma lista só. Dela saem os posts do Início e da comunidade de Andradina,
  // os depoimentos da página de cada casa e as fotos e notas do passaporte da Lia.
  // Cada uma: quem, dia de dezembro, casa, nota, foto e quantas pessoas marcaram "Deu fome".
  const avaliacoes=[
    ['Lia M.',20,'trilho',5,'postLia',23,'Fui no Duplo do Trilho e não me arrependi. A cebola vem bem douradinha e o pão segura até a última mordida, coisa rara.'],
    ['Dani P.',18,'patio',4,'postDani',14,'Nono carimbo do mês. O bacon aqui é cortado grosso e os dois molhos já vêm na bandeja, nem precisei pedir.'],
    ['Iara S.',14,'porteira',5,'porteira',31,'Levei meu pai, que só come hambúrguer com alface e tomate, e ele raspou o prato. Vou ter que voltar com a minha mãe.'],
    ['Bia R.',15,'ipe',5,'ipe',17,'Parei com a minha irmã na volta pra Andradina e a gente dividiu as fritas. Dica: a mesa de fora pega o solzinho do fim da tarde.'],
    ['Caio R.',16,'trilho',4,'expresso',9,'O picles do Expresso é azedinho do jeito que eu gosto. Só vai cedo, que na hora do jantar eu peguei fila.'],
    ['Lia M.',17,'viaduto',4,'viaduto',12,'Tava em São Paulo a trabalho e jantei sozinha no balcão, de frente pra chapa. Vem no prato, com tomate em fatia grossa, e o moço ainda perguntou o ponto da carne.'],
    ['Lia M.',12,'balsa',5,'balsa',19,'Atravessei a ponte só por causa do molho de picles, que todo mundo fala. Chega num potinho pra passar nas fritas, e eu pedi mais um antes de acabar o primeiro.']
  ].map(([nome,dia,id,nota,foto,fome,texto],i)=>({id:i+1,nome,dia,casa:porId[id],nota,foto,fome,texto}));
  for(const c of casas)c.avaliacoes=avaliacoes.filter(a=>a.casa===c).sort((a,b)=>b.dia-a.dia);
  const posts=avaliacoes.slice(0,5);
  // Fãs de cada casa: quantos são e quem aparece nos discos. Só vira fã quem já carimbou lá.
  const fas={trilho:[41,'Lia M.','Caio R.','Dani P.'],patio:[31,'Dani P.'],porteira:[24,'Iara S.'],ipe:[49,'Lia M.','Bia R.'],
    tear:[27,'Ana G.'],eclusa:[45,'João D.'],balsa:[56,'Noé F.'],viaduto:[77,'Nara T.','Raul S.'],feira:[56,'Bruno L.']};
  for(const c of casas)[c.fas,...c.fasNomes]=fas[c.id];
  viajante.fa=[casa,porId.ipe];
  // A "sorte de hoje" do perfil aponta pra casa mais perto em que a Lia ainda não carimbou.
  viajante.sorte=casas.filter(c=>!visitas.some(v=>v.nome===c.nome)).sort((a,b)=>a.metros-b.metros)[0];
  // Comunidades. A da cidade abre a tela dela, a "Faço em casa" abre as receitas, e as outras só aparecem na lista.
  const comunidades=[
    ['andradina','Andradina come hambúrguer','A turma de Andradina está escolhendo a casa de dezembro.',312,'salao','comunidade.html'],
    ['picles','Time do picles','Pra quem pede picles extra e ainda come o do amigo.',1204,'expresso'],
    ['fritas','Fritas é prato principal','O hambúrguer é que vem de acompanhamento.',2871,'ipe'],
    ['mesmo','Eu sempre peço o mesmo','E todo mundo aqui jura que semana que vem vai mudar.',954,'balcão'],
    ['cebola','Devotos da cebola dourada','Aqui até o café da manhã tem cebola.',688,'duplo'],
    ['casa','Faço em casa','Hoje na chapa, cebola dourada sem açúcar.',1530,'queijo','conteudo.html'],
    ['estrada','Pegando estrada por um hambúrguer','Gente que já rodou mais de 100 km só pra carimbar.',421,'feira']
  ].map(([id,nome,frase,membros,foto,destino])=>({id,nome,frase,membros,foto,destino,membrosTexto:membros.toLocaleString('pt-BR')}));
  const turma={...comunidades[0],gente:viajantes.map(([nome])=>nome),
    assunto:'Qual casa leva o título de dezembro?',
    falas:[
      ['Dani P.','Pelo que eu ando vendo de carimbo, a Chapa do Trilho tá na frente. Mas ainda falta eu voltar no Pátio.'],
      ['Caio R.','Eu voto no Expresso até cansarem de mim.'],
      ['Iara S.','Calma, gente, ainda tem dez dias de dezembro. Vou em mais duas antes de votar.']
    ],
    posts:avaliacoes.filter(a=>a.casa.cidade===cidade&&posts.includes(a))};
  const caseira={...comunidades.find(c=>c.id==='casa')};
  const recados=[
    ['Dani P.','Bora no Pátio sábado? Eu levo o apetite, você leva o passaporte.'],
    ['Caio R.','Vi que você carimbou a Chapa do Trilho. Pediu o Duplo ou amarelou no Expresso?'],
    ['Bia R.','Da próxima vez que eu for pra Araçatuba você vem junto, que eu te levo na Curva do Ipê.']
  ];
  // O título de hambúrguer perfeito é da casa mais votada de cada cidade, por quem tem o carimbo dela.
  for(const c of casas){
    if(casas.every(o=>o.cidade!==c.cidade||o.votos<=c.votos))c.titulo='Hambúrguer perfeito de '+c.cidade.split(',')[0];
  }
  const posicoes=viajante.posicoes;
  // Os recortes estadual e nacional trazem o topo, a posição anterior e a da Lia.
  const placares=[
    viajantes.map(([nome,qtd],i)=>[i+1,nome,qtd]),
    [[1,'Nara T.',16],[2,'João D.',14],[3,'Ana G.',13],[47,'Bia R.',7],[48,viajante.nome,visitas.length]],
    [[1,'Raul S.',19],[2,'Iara J.',18],[3,'Noé F.',17],[226,'Bruno L.',7],[227,viajante.nome,visitas.length]]
  ];
  const maisVotadas=[casas.filter(c=>c.cidade===cidade),casas.filter(c=>c.cidade.endsWith(', SP')),[...casas]]
    .map(grupo=>grupo.sort((a,b)=>b.votos-a.votos).slice(0,5));
  // Viajantes de exemplo das outras cidades, pra quando o painel do Ranking troca de cidade: quem mora lá e as casas do mês.
  // Os primeiros de São Paulo, Ilha Solteira e Birigui são os três primeiros do estado, e o de Três Lagoas é o terceiro do Brasil.
  const viajantesDe={
    'Araçatuba, SP':[['Téo V.',11],['Malu C.',8],['Davi N.',6]],
    'Birigui, SP':[['Ana G.',13],['Lara B.',9],['Rui M.',5]],
    'Ilha Solteira, SP':[['João D.',14],['Cris A.',10],['Beto F.',6]],
    'Três Lagoas, MS':[['Noé F.',17],['Sara P.',9],['Léo T.',8]],
    'São Paulo, SP':[['Nara T.',16],['Hugo L.',12],['Mel S.',11]],
    'Campo Grande, MS':[['Gabi O.',12],['Ian K.',9],['Bruno L.',7]]
  };
  viajantesDe[cidade]=viajantes;
  // Listas de dezembro: as casas mais carimbadas da cidade e as mais carimbadas fora dela.
  const maisCarimbadas=[casas.filter(c=>c.cidade===cidade),casas.filter(c=>c.cidade!==cidade)]
    .map(grupo=>[...grupo].sort((a,b)=>b.carimbos-a.carimbos).slice(0,3));
  const ultima=visitas.at(-1);
  const hoje=21;
  const simulacao={antes:4, depois:posicoes[0][1], dia:hoje, pratos:['Clássico da casa','Duplo com queijo']};
  // O painel do Ranking mostra também o prazo. A semana usa só o placar.
  function torcida([a,b]){
    const frente=a.artigo.toUpperCase()+' '+a.nome+' vai na frente';
    return [b ? frente+' com '+a.votos+' votos, e '+b.artigo+' '+b.nome+' vem logo atrás, com '+b.votos+'.'
      : frente+' em '+a.cidade.split(',')[0]+', com '+a.votos+' votos.', 'A votação de dezembro fecha dia 31.'];
  }
  const receita={nome:'Cebola dourada na chapa',foto:'duplo',tempo:'20 minutos',rendimento:'2 porções',
    ingredientes:'Uma cebola, uma colher de manteiga, uma pitada de sal e um pouco de água.',
    preparo:'Corta a cebola em fatias finas e espalha na chapa, em fogo médio, com a manteiga e o sal. Quando ela começar a grudar, pinga um pouquinho de água e raspa o fundo, que é dali que vem a cor. Vai repetindo até dourar.'};
  const caderno=[
    ['Molho de picles','balsa','Pica dois picles bem miudinho e mistura com três colheres de maionese e uma colher de chá de mostarda. Prova antes de pôr sal, que o picles já salga bastante.'],
    ['Como tostar o pão','grelha','Abre o pão, passa um tiquinho de manteiga e encosta o miolo na chapa quente. Vai levantando uma pontinha pra espiar a cor e tira assim que dourar, porque queima rápido.']
  ];
  const novidades=[
    [19,outras[7],'A Janela do Cerrado abriu as portas na feira de Campo Grande. Quer dizer, a janela, que é por ela que o pedido sai.'],
    [18,casa,'Tem novidade na Chapa do Trilho: o Duplo do Trilho entrou no cardápio, com duas carnes, cheddar e aquela cebola dourada.']
  ];
  // Essa semana no Hamburguei (o mosaico do Início): o post com mais "Deu fome", a casa que abriu,
  // as duas primeiras da disputa do título na cidade e a comunidade com mais gente.
  const disputa=maisVotadas[0].slice(0,2);
  const semana={post:[...posts].sort((a,b)=>b.fome-a.fome)[0],casaNova:novidades[0][1],disputa,frases:torcida(disputa),
    turma:[...comunidades].sort((a,b)=>b.membros-a.membros)[0]};
  return {cidade,centro,casa,casas,locais,parceiras,fotos,viajante,viajantes,viajantesDe,placares,maisVotadas,maisCarimbadas,ultima,simulacao,
    receita,caderno,novidades,avaliacoes,posts,comunidades,turma,caseira,recados,semana,torcida,mes,precoClube:'Preço no lançamento',precoPlano:'Preço no lançamento'};
})();
