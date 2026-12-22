# Zip para Cloudflare Pages. Uso: PREPARAR=/ruta/preparar-maqueta.py bash paquete.sh (esbuild en el PATH)
set -e
rm -rf /tmp/pre; cp -r /home/user/agencia-am-kit/clientes/acatia/web/public /tmp/pre; cd /tmp/pre
python3 - <<'P'
import re,hashlib
s=open('assets/js/web.js').read();h=hashlib.md5(open('assets/js/escena.js','rb').read()).hexdigest()[:8]
assert './escena.js' in s
open('assets/js/web.js','w').write(s.replace('./escena.js','./escena.js?v='+h))
for p in('index.html','legal/index.html'):
  t=open(p).read();t=re.sub(r'(href|src)="(?:\.\./)?(assets/)',r'\1="/\2',t);open(p,'w').write(t)
P
python3 "${PREPARAR:?ruta de preparar-maqueta.py}" /tmp/pre --cliente ACATIA --caduca 2027-01-31 --salida /tmp/maq/acatia-maqueta --papel '#f3ecdf' --tinta '#10242a' | head -3
