#!/usr/bin/env python3
# PostToolUse en Edit|Write sobre clientes/*/web/: reglas 1, 2 y 4 de CLAUDE.md.
# 1) Una página legal (aviso legal, privacidad, cookies, condiciones) solo puede llevar el aviso PENDIENTE DEL CLIENTE
#    o el texto que haya aportado el cliente (marcado con <!-- texto-legal-aportado-por-el-cliente -->).
# 2) Avisa de promesas y superlativos que añade este cambio.
import json, sys, re, os, subprocess, collections

d = json.load(sys.stdin)
p = (d.get('tool_input') or {}).get('file_path', '') or ''
norm = p.replace('\\', '/')
if '/clientes/' not in norm or '/web/' not in norm or '/node_modules/' in norm:
    sys.exit(0)
if not norm.endswith(('.html', '.astro', '.md', '.mdx', '.js', '.ts', '.tsx', '.jsx', '.json')):
    sys.exit(0)
try:
    t = open(p, encoding='utf-8').read()
except Exception:
    sys.exit(0)

problemas = []

legal = re.compile(r'(aviso[-_ ]?legal|privacidad|privacy|cookies?|terminos|t[eé]rminos|condiciones|legal|devoluciones|desistimiento)', re.I)
nombre = os.path.basename(norm)
if legal.search(nombre) and 'PENDIENTE DEL CLIENTE' not in t and 'texto-legal-aportado-por-el-cliente' not in t:
    texto = re.sub(r'<[^>]+>|\{[^}]*\}', ' ', t)
    if len(re.sub(r'\s+', ' ', texto)) > 600:
        problemas.append(f'{p} parece un texto legal redactado por Claude. La agencia no redacta textos legales: deja el aviso «PENDIENTE DEL CLIENTE» y apúntalo en pendientes.md, o marca el texto con <!-- texto-legal-aportado-por-el-cliente --> si lo ha dado el cliente.')

promesas = re.compile(r'(garantizad[oa]s?|garantizamos|n[º°o]\s?1\b|n[úu]mero\s+1\b|el mejor\b|la mejor\b|los mejores\b|l[íi]der(es)? del sector|100\s?%\s?(garantizado|seguro|satisfacci[óo]n)|\+\s?\d{2,}\s?(a[ñn]os|clientes|proyectos))', re.I)
cnt = lambda x: collections.Counter(m.group(0).lower() for m in promesas.finditer(x))
try:
    top = subprocess.run(['git', 'rev-parse', '--show-toplevel'], capture_output=True, text=True, cwd=os.path.dirname(p)).stdout.strip()
    old = subprocess.run(['git', 'show', 'HEAD:' + os.path.relpath(p, top).replace('\\', '/')], capture_output=True, text=True, cwd=top).stdout if top else ''
except Exception:
    old = ''
nuevas = sorted(k for k, n in (cnt(t) - cnt(old)).items())
if nuevas:
    problemas.append(f'Promesas o cifras en {p}: {", ".join(nuevas)}. Solo valen si el cliente las ha demostrado y la fuente está en investigacion/fuentes.md.')

if problemas:
    print('\n'.join(problemas), file=sys.stderr)
    sys.exit(2)
