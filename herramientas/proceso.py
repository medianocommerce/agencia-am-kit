#!/usr/bin/env python3
"""Genera el proceso legible y el mapa visual desde docs/proceso/proceso.json.

    python3 herramientas/proceso.py            comprueba y genera
    python3 herramientas/proceso.py --revisar  solo comprueba

Escribe docs/proceso/PROCESO.md, criticas-de-manu.md y mapa.html.
Falla si el proceso nombra un agente, una skill o un script que no existe.
"""
import json
import re
import sys
from collections import Counter
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
DOCS = RAIZ / "docs" / "proceso"
# Skills que trae Claude Code y no están en el repositorio.
DE_SERIE = {"claude-api", "security-review"}
AVISO = "<!-- Generado por herramientas/proceso.py desde proceso.json. No editar a mano. -->"
TIPOS = {"paso", "validacion", "decision"}


def descripcion(ruta):
    m = re.search(r"^description:\s*(.+)$", ruta.read_text(encoding="utf-8"), re.M)
    return m.group(1).strip().strip("\"'") if m else ""


def comprobar(d):
    fallos, vistos = [], set()
    ids = {p["id"] for e in d["etapas"] for p in e["pasos"]}
    criticas = {c["n"] for c in d["criticas"]}
    for etapa in d["etapas"]:
        for p in etapa["pasos"]:
            donde = f"{etapa['id']}/{p['id']}"
            if p["id"] in vistos:
                fallos.append(f"{donde}: id repetido")
            vistos.add(p["id"])
            for campo in ("titulo", "que", "entrega"):
                if not p.get(campo) or p[campo] == "PENDIENTE":
                    fallos.append(f"{donde}: falta {campo}")
            if p["quien"] not in d["quien"]:
                fallos.append(f"{donde}: no existe la persona {p['quien']}")
            if p["tipo"] not in TIPOS:
                fallos.append(f"{donde}: tipo desconocido {p['tipo']}")
            if p["tipo"] == "validacion" and not (p.get("si_no") and p.get("vuelve")):
                fallos.append(f"{donde}: una validación necesita si_no y vuelve")
            if p.get("vuelve") and p["vuelve"] not in ids:
                fallos.append(f"{donde}: vuelve a un paso que no existe")
            for a in p.get("agentes", []):
                if not (RAIZ / ".claude/agents" / f"{a}.md").exists():
                    fallos.append(f"{donde}: no existe el agente {a}")
            for s in p.get("skills", []):
                if s not in DE_SERIE and not (RAIZ / ".claude/skills" / s / "SKILL.md").exists():
                    fallos.append(f"{donde}: no existe la skill {s}")
            for h in p.get("herramientas", []):
                m = re.match(r"[\w-]+\.py", h)
                if m and not (RAIZ / "herramientas" / m.group()).exists():
                    fallos.append(f"{donde}: no existe herramientas/{m.group()}")
            for n in p.get("criticas", []):
                if n not in criticas:
                    fallos.append(f"{donde}: no existe la crítica {n}")
    usadas = {n for e in d["etapas"] for p in e["pasos"] for n in p.get("criticas", [])}
    for n in sorted(criticas - usadas):
        fallos.append(f"crítica {n}: ningún paso la previene")
    return fallos


def total(d):
    return sum(x["creditos"] for x in d["coste"]["partidas"])


def num(x):
    return f"{x:g}".replace(".", ",")


def proceso_md(d):
    t = {c["n"]: c["titulo"] for c in d["criticas"]}
    s = [AVISO, "", "# Proceso de una web, de principio a fin", ""]
    cuenta = Counter(p["quien"] for e in d["etapas"] for p in e["pasos"])
    s += ["Pasos por persona: " + ", ".join(f"{d['quien'][q]['nombre']} {n}" for q, n in cuenta.items()) + ".", ""]
    for e in d["etapas"]:
        s += [f"## {e['nombre']}", "", e["resumen"], ""]
        for p in e["pasos"]:
            marca = {"validacion": " · VALIDACIÓN", "decision": " · DECISIÓN"}.get(p["tipo"], "")
            s += [f"### {p['titulo']} ({d['quien'][p['quien']]['nombre']}{marca})", "", p["que"], ""]
            s.append(f"- Entrega: {p['entrega']}")
            if p.get("agentes"):
                s.append("- Agentes: " + ", ".join(f"`{a}`" for a in p["agentes"]))
            if p.get("skills"):
                s.append("- Skills: " + ", ".join(f"`/{a}`" for a in p["skills"]))
            if p.get("herramientas"):
                s.append("- Herramientas: " + ", ".join(p["herramientas"]))
            if p.get("si_no"):
                s.append("- Si la respuesta es no: " + p["si_no"] + (f" (paso `{p['vuelve']}`)" if p.get("vuelve") else ""))
            if p.get("falta"):
                s.append("- Todavía falta: " + " ".join(p["falta"]))
            if p.get("criticas"):
                s.append("- Críticas que previene: " + ", ".join(f"{n} ({t[n].lower()})" for n in p["criticas"]))
            if p.get("lista"):
                s += ["", *(f"- [ ] {x}" for x in p["lista"])]
            s.append("")
    s += ["## Coste de imágenes y vídeo", "", "| Partida | Detalle | Créditos |", "|---|---|---|"]
    s += [f"| {x['que']} | {x['detalle']} | {num(x['creditos'])} |" for x in d["coste"]["partidas"]]
    s += [f"| **Total de una pasada limpia** | | **{num(total(d))}** |", "",
          f"Tope por web: {d['coste']['tope']} créditos. Pasarse se pregunta a Manu.", ""]
    return "\n".join(s)


def criticas_md(d):
    s = [AVISO, "", "# Lo que Manu ya ha tenido que decir", "",
         "Repetir una de estas es un fallo grave. «Lo mide» significa que `herramientas/qa-criticas.py` lo comprueba "
         "en parte; «se mira» necesita ojos. Las nuevas se añaden a `proceso.json` el mismo día, con su frase literal.", ""]
    for c in d["criticas"]:
        s += [f"## {c['n']}. {c['titulo']}", "", f"> {c['dijo']}", "", c["ahora"], "",
              "Comprobación: " + ("lo mide el comprobador y se confirma a ojo." if c["como"] == "auto" else "se mira."), ""]
    return "\n".join(s)


def mapa_html(d):
    usados = {a for e in d["etapas"] for p in e["pasos"] for a in p.get("agentes", [])}
    datos = dict(d, agentes={a: descripcion(RAIZ / ".claude/agents" / f"{a}.md") for a in sorted(usados)})
    texto = json.dumps(datos, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    return (DOCS / "mapa.plantilla.html").read_text(encoding="utf-8").replace("__DATOS__", texto)


def main():
    d = json.loads((DOCS / "proceso.json").read_text(encoding="utf-8"))
    fallos = comprobar(d)
    for f in fallos:
        print("FALLO", f)
    print(f"FALLOS: {len(fallos)}")
    if fallos:
        return 1
    if "--revisar" not in sys.argv:
        for nombre, texto in (("PROCESO.md", proceso_md(d)), ("criticas-de-manu.md", criticas_md(d)), ("mapa.html", mapa_html(d))):
            (DOCS / nombre).write_text(texto, encoding="utf-8")
            print("Escrito docs/proceso/" + nombre)
    return 0


if __name__ == "__main__":
    sys.exit(main())
