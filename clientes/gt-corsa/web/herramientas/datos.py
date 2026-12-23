import json
m=json.load(open('/tmp/map/map.json'))
# clave, marca, modelo, precio/dia, tipo
F="""812|Ferrari|812 Superfast Novitec|1900|d
f8|Ferrari|F8 Spider|1600|d,c
296|Ferrari|296 GTB|1450|d
roma|Ferrari|Roma|1200|d
purosangue|Ferrari|Purosangue|0|s
911|Porsche|911 GT3|1200|d
huracan|Lamborghini|Huracán EVO|1300|d
g63|Mercedes|G63 AMG 2026|900|s
720s|McLaren|720S|1300|d
huracan-spyder|Lamborghini|Huracán EVO Spyder|1500|d,c
urus-graphite|Lamborghini|Urus Graphite Capsule|1400|s
urus|Lamborghini|Urus|1300|s
488|Ferrari|488 GTB|1000|d
rs6|Audi|RS6|650|b
m8|BMW|M8 Competition Cabrio|650|c
g63-one|Mercedes|G63 AMG Edition One|750|s
s450|Mercedes|S450L Brabus|550|b
a45|Mercedes|A45s AMG|400|b
glc|Mercedes|GLC 63S AMG Coupé|500|s
rsq8|Audi|RS Q8|700|s
rsq8-negro|Audi|RS Q8 Negro|700|s
rsq3|Audi|RSQ3 Sportback|450|s
rs4|Audi|RS4+ ABT|450|b
rs3|Audi|RS3 Sportback|400|b
xm|BMW|XM|650|s
x6m|BMW|X6M Competition|700|s
x3m|BMW|X3 M Competition|500|s
m3t|BMW|M3 Competition Touring|550|b
m3|BMW|M3 Competition|550|b
range|Land Rover|Range Rover Sport|550|s"""
fl=[dict(zip(('k','m','n','p','t'),l.split('|'))) for l in F.split('\n')]
for f in fl:f['p']=int(f['p']);f['t']=f['t'].split(',')
assert len(fl)==30
S=[dict(k='roma',muro='Roma',apodo='The Gentleman',cv=620,s='3,4',motor='V8 turbo',pl='2',mes=15000,fi=5000,frase='Modales de gran turismo de los sesenta. Fuerza de ahora.'),
dict(k='911',muro='911 GT3',apodo='The Purist',cv=510,s='3,4',motor='Bóxer 6 atmosférico',pl='2',mes=18000,fi=5000,frase='Sin turbo, sin filtros y sin prisa por dejar de sonar.'),
dict(k='f8',muro='F8 Spider',apodo='The Showman',cv=720,s='2,9',motor='V8 biturbo',pl='2',mes=19000,fi=5000,frase='El techo se quita. La sonrisa, no.'),
dict(k='g63',muro='G63',apodo='The Boss',cv=600,s='4,5',motor='V8 biturbo',pl='5',mes=10000,fi=4000,frase='Cinco plazas y siempre la última palabra.'),
dict(k='huracan',muro='Huracán',apodo='The Rebel',cv=640,s='2,9',motor='V10 atmosférico',pl='2',mes=15000,fi=5000,frase='Diez cilindros que nunca aprendieron a hablar bajo.')]
open('/tmp/site/assets/js/datos.js','w').write('// Precios y fichas: gtcorsa.com, diciembre de 2026. Apodos y frases: propuesta para la maqueta.\nconst FLOTA='+json.dumps(fl,ensure_ascii=False).replace('}, ','},\n')+';\nconst SALON='+json.dumps(S,ensure_ascii=False).replace('}, ','},\n')+';\nconst MAPA='+json.dumps(m,ensure_ascii=False)+';\n')
