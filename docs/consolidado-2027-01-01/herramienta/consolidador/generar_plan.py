# -*- coding: utf-8 -*-
"""Genera PLAN-CONSOLIDADO.md, INDEX.html y resumen ejecutivo a partir del motor."""
import json
import html
from datasets import TAXONOMIA, LINEAR_ISSUES, VERCEL_ERRORES_PRODUCCION, SUPABASE_PROYECTOS, WORKSPACE_SNAPSHOT

BASE = "/home/user/CONSOLIDADO_2027-01-01"
SEV = {"P0": "🔴 P0 · bloquea el lanzamiento", "P1": "🟠 P1 · deuda visible", "P2": "🟡 P2 · mejora"}
ORDEN = {"P0": 0, "P1": 1, "P2": 2}


def cargar():
    with open(BASE + "/salidas/consolidado.json", encoding="utf-8") as f:
        return json.load(f)


def md_plan(data):
    H = sorted(data["plan"], key=lambda h: (ORDEN[h["severidad"]], h["categoria"]))
    L = []
    a = L.append
    a("# PLAN CONSOLIDADO BELENTANI · 2027-01-01")
    a("")
    a("**Fecha de corte:** 2027-01-01 · **Huso:** Europe/Madrid  ")
    a("**Criterio:** una sola acción por hallazgo, sin duplicados. Lo Done/MERGED no se "
      "re-ejecuta; se cita como base. Lo legal/personal se aparta y no se automatiza.  ")
    a("**Materia prima:** Drive · Linear · Notion · Supabase · Vercel · GitHub · workspace "
      "BELENTANI_WORKSPACE_2026-12-29.")
    a("")
    a("---")
    a("")
    a("## 0 · Resumen ejecutivo")
    a("")
    r = data["resumen"]
    a(f"- **Flota:** {r['flota']['registro_historico']} repos censados "
      f"({r['flota']['publicos']} públicos visibles por API) · "
      f"{r['flota']['por_categoria'].get('05_PLATAFORMA_Y_HERRAMIENTAS', 0)} en plataforma y "
      f"herramientas · {r['flota']['por_categoria'].get('03_JUDAS_OMEGA_NOIACORE', 0)} en "
      "Judas/Omega/NOIACORE.")
    a(f"- **Hallazgos consolidados:** {r['hallazgos']} "
      f"({r['por_severidad']['P0']} P0 · {r['por_severidad']['P1']} P1 · "
      f"{r['por_severidad']['P2']} P2).")
    a(f"- **Despliegues en ERROR en producción:** {len(r['vercel_errores'])} "
      f"({', '.join(r['vercel_errores'])}).")
    a(f"- **Linear pendiente:** {len(r['linear_pendientes'])} incidencias.")
    a(f"- **Auditoría NOIACORE 1.0:** {r['auditoria_noi-a-core']['checks']} checks · "
      f"{r['auditoria_noi-a-core']['pruebas']} tests · "
      f"{r['auditoria_noi-a-core']['lineas']} líneas · contraste peor caso "
      f"{r['auditoria_noi-a-core']['contraste_peor_caso']} · publicada en "
      f"{r['auditoria_noi-a-core']['publicado']}.")
    a("")
    a("### Las 5 cosas que bloquean el lanzamiento hoy")
    a("")
    a("1. **noiacore.com no resuelve a la release** (BEL-28): la URL de producción es "
      "`noiacore-lab.vercel.app`; el DNS de `noiacore.com` sigue en Cloudflare apuntando a "
      "GitHub Pages, que da 404.")
    a("2. **6 builds en ERROR en producción** (secure-t, bluesails-phone, "
      "bluesails-phone-release, belentanislide, rotalog, belentani-galactic-omniverse).")
    a("3. **Clave DeepSeek en el historial de `secure-t`** (commit `732eba5`, BEL-14).")
    a("4. **6+ secretos de Vercel legibles** (readable-secret, BEL-24).")
    a("5. **'main' no tiene filtro de go/no-go**: sin ramas protegidas auditadas ni "
      "etiqueta de release, 383 repos / 2.230 ramas se suben sin compuerta.")
    a("")
    a("---")
    a("")
    a("## 1 · Taxonomía de categorías")
    a("")
    a("| Cat | Ámbito |")
    a("|---|---|")
    for letra, nombre, desc in TAXONOMIA:
        a(f"| **{letra}** | {nombre} — {desc} |")
    a("")
    a("---")
    a("")
    a("## 2 · Plan de acción consolidado (28 acciones)")
    a("")
    a("Cada acción tiene: categoría, severidad, evidencia y destino. El destino es dónde "
      "debe quedar el resultado (Drive/Docs, Linear, GitHub, Vercel, Supabase).")
    a("")
    ultima = None
    for h in H:
        if h["categoria"] != ultima:
            ultima = h["categoria"]
            tit = dict((t[0], t[1]) for t in TAXONOMIA).get(ultima, ultima)
            a(f"### Categoría {ultima} · {tit}")
            a("")
        a(f"#### {h['accion']} · {h['titulo']}")
        a("")
        a(f"**Severidad:** {SEV[h['severidad']]}  ")
        a(f"**Qué pasa:** {h['detalle']}  ")
        a(f"**Evidencia:** {h['evidencia']}  ")
        a(f"**Destino:** {h['destino']}  ")
        a(f"**Orígenes:** {', '.join(h['origenes'])}")
        a("")
    a("---")
    a("")
    a("## 3 · Veredicto por categoría")
    a("")
    a("| Cat | Veredicto | Base |")
    a("|---|---|---|")
    a("| A Identidad y gobierno | 🔴 sin división matriz/división aplicada al lanzamiento | 3 hallazgos P0/P1 |")
    a("| B Repositorios y código | 🔴 main sin compuerta; 2 repos duplicados | 4 hallazgos |")
    a("| C Despliegues y URL | 🔴 6 ERROR + dominio propio sin resolver | 5 hallazgos |")
    a("| D Datos y backend | 🟠 2 proyectos Supabase, uno recién restaurado | 2 hallazgos |")
    a("| E Seguridad y secretos | 🔴 2 P0 (DeepSeek + secretos legibles) | 3 hallazgos |")
    a("| F Calidad y pruebas | 🟠 evidencia no reproducible; 4K sin medición | 3 hallazgos |")
    a("| G Contenido y documentación | 🔴 contexto maestro duplicado; 74.895 ficheros sin índice | 4 hallazgos |")
    a("| H Legal y personal | ⚪ apartado, no se automatiza | 2 hallazgos |")
    a("| I Experimentos y desactivados | 🟠 legacy en producción; insignia vacía | 2 hallazgos |")
    a("")
    a("---")
    a("")
    a("## 4 · Secuencia de ejecución (día antes de lanzar todo)")
    a("")
    a("**Fase 0 · Seguridad (antes que nada, P0)**")
    a("1. Rotar la clave DeepSeek de `secure-t` (BEL-14).")
    a("2. Revocar/restringir los secretos `readable-secret` de Vercel (BEL-24).")
    a("")
    a("**Fase 1 · Despliegues (P0)**")
    a("3. Reparar los 6 builds en ERROR con el reason exacto.")
    a("4. Apuntar `noiacore.com` a Vercel (A `216.198.79.1` / `64.29.17.1` / "
      "`76.76.21.21`, o CNAME `www` → `1dd8bcd80633b31d.vercel-dns-017.com`) y verificar "
      "la URL de producción.")
    a("5. Corregir canonical/og de los repos que apuntan a dominios ajenos.")
    a("")
    a("**Fase 2 · Gobierno de código (P0/P1)**")
    a("6. Ramas protegidas + CODEOWNERS + checklist de merge para `main`.")
    a("7. Etiqueta de release `go/no-go` por repositorio.")
    a("8. Cerrar duplicados de repo (`tender-words-connect` / `abrazo-tender-words`).")
    a("")
    a("**Fase 3 · Evidencia y contenido (P0/P1)**")
    a("9. Dejar **una sola** copia del contexto maestro en Drive y borrar las 3 duplicadas.")
    a("10. Generar el índice navegable del workspace (74.895 ficheros) — "
      "`INDEX.html` adjunto.")
    a("11. Evidencia de release reproducible (BEL-31).")
    a("")
    a("**Fase 4 · Datos y legal (P1, vía separada)**")
    a("12. Verificar Supabase `icbtmypvpjrwjvmuiwgm` tras la restauración.")
    a("13. Legal/SEPE: **solo humano** (BEL-12, BEL-13).")
    a("")
    a("---")
    a("")
    a("## 5 · Registro deLinear (no duplicar)")
    a("")
    a("| Issue | Estado | Prioridad |")
    a("|---|---|---|")
    for i in sorted(LINEAR_ISSUES, key=lambda x: -int(x[0].split("-")[1])):
        a(f"| {i[0]} · {i[1]} | {i[3]} | {i[2]} |")
    a("")
    a("Las incidencias **Done** (BEL-25, BEL-23) no se reabren: se citan como base. "
      "Las P0 (BEL-14, BEL-24, BEL-28) se ejecutan primero.")
    a("")
    a("---")
    a("")
    a("## 6 · Anexos")
    a("")
    a("- **Workspace:** " + f"{WORKSPACE_SNAPSHOT['ficheros']:,} ficheros · "
      f"{WORKSPACE_SNAPSHOT['bytes']/1e6:.0f} MB · {WORKSPACE_SNAPSHOT['chunks']} ZIP "
      f"({WORKSPACE_SNAPSHOT['verificacion']}).")
    a("- **Supabase:** " + " · ".join(f"{p['ref']} ({p['status']})" for p in SUPABASE_PROYECTOS))
    a("- **Vercel:** " + " · ".join(f"{e[0]} → {e[2] or 'n/d'}" for e in VERCEL_ERRORES_PRODUCCION))
    a("- **Herramienta:** `herramienta/consolidador/` (Python 3.13) — `datasets.py` "
      "(materia prima), `motor.py` (clasificación + dedup), `generar_plan.py` (salida).")
    a("")
    return "\n".join(L)


def html_index():
    data = cargar()
    H = data["plan"]
    filas = []
    for h in H:
        filas.append(
            "<tr><td>{}</td><td>{}</td><td>{}</td><td>{}</td><td>{}</td></tr>".format(
                html.escape(h["accion"]), html.escape(h["severidad"]),
                html.escape(h["categoria"]), html.escape(h["titulo"]),
                html.escape(h["destino"])))
    doc = """<!doctype html><html lang="es"><head><meta charset="utf-8">
<title>BELENTANI · Índice del consolidado 2027-01-01</title>
<style>
body{background:#0b0b0f;color:#e8e8ee;font:15px/1.5 system-ui,sans-serif;margin:0;padding:32px}
h1{font-size:22px;margin:0 0 4px}
.sub{color:#9aa0b0;margin-bottom:24px}
table{border-collapse:collapse;width:100%;font-size:13px}
th,td{border-bottom:1px solid #24242e;padding:8px 10px;text-align:left;vertical-align:top}
th{background:#15151d;position:sticky;top:0}
.P0{color:#ff6b6b;font-weight:700}.P1{color:#ffa94d;font-weight:700}.P2{color:#ffe066}
code{background:#1c1c26;padding:1px 5px;border-radius:4px}
</style></head><body>
<h1>BELENTANI · Índice navegable del consolidado</h1>
<div class="sub">2027-01-01 · {n} acciones consolidadas · materia prima: Drive · Linear · Notion · Supabase · Vercel · GitHub · workspace 74.895 ficheros</div>
<table><thead><tr><th>Acción</th><th>Sev</th><th>Categoría</th><th>Hallazgo</th><th>Destino</th></tr></thead>
<tbody>__FILAS__</tbody></table>
</body></html>"""
    doc = doc.replace("__FILAS__", "".join(filas)).replace("{n}", str(len(H)))
    with open(BASE + "/salidas/INDEX.html", "w", encoding="utf-8") as f:
        f.write(doc)


if __name__ == "__main__":
    data = cargar()
    with open(BASE + "/PLAN-CONSOLIDADO.md", "w", encoding="utf-8") as f:
        f.write(md_plan(data))
    html_index()
    print("PLAN-CONSOLIDADO.md y INDEX.html generados ·",
          len(data["plan"]), "acciones")
