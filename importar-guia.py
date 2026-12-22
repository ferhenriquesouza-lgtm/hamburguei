"""Gera SQL para D1 na saída padrão, sem alterar a triagem ou os vínculos existentes."""
import re,sqlite3,sys,unicodedata,hashlib
from pathlib import Path
db=sqlite3.connect(Path(sys.argv[1]).resolve().as_uri()+'?mode=ro',uri=True)
def normal(s):
 return re.sub('[^a-z0-9]+',' ',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode()).strip()
def quote(v):return "'"+v.replace("'","''")+"'"
rows=[]
for c,n,m,u,f in db.execute("select cnpj,nome,cidade,uf,fonte from candidatos where situacao='02' and revisao in ('Pendente','Confirmada') order by cnpj"):
 if not re.fullmatch('[0-9]{14}',c) or not normal(n) or not normal(m) or u!='SP':raise ValueError('Registro inválido')
 slug=normal(n+' '+m).replace(' ','-')+'-'+hashlib.sha256(c.encode()).hexdigest()[:12]
 rows.append('('+','.join(map(quote,[slug,c,n,m,u,normal(n+' '+m+' '+u),f]))+')')
if len(rows)!=1000 or len(set(rows))!=1000:raise ValueError('Revisar tamanho do lote')
for i in range(0,len(rows),50):
 print('INSERT INTO guia(slug,cnpj,nome,cidade,uf,busca,fonte) VALUES '+','.join(rows[i:i+50])+' ON CONFLICT(cnpj) DO NOTHING;')
