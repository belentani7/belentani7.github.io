# -*- coding: utf-8 -*-
"""
BELENTANI · CONSOLIDADO 2027-01-01
motor.py — clasificación, deduplicación y generación del plan consolidado.

Reglas de deduplicación (no duplicar nada):
  · Un mismo hallazgo repetido en fuentes distintas se fusiona en UNA sola acción,
    con lista de evidencias y orígenes.
  · Lo que ya está Done / MERGED / verificado no se re-ejecuta; se cita como base.
  · Lo que es personal/legal queda en una vía separada y NO se automatiza.
"""

import json
import hashlib
from collections import OrderedDict
from datasets import (FECHA_CORTE, REPOS_PUBLICOS, REPOS_REGISTRO_HISTORICO, DRIVE_CARPETAS,
                      DRIVE_FICHEROS_CLAVE, WORKSPACE_SNAPSHOT, LINEAR_PROYECTOS, LINEAR_ISSUES,
                      LINEAR_DOCS, VERCEL_PROYECTOS, VERCEL_ERRORES_PRODUCCION, SUPABASE_PROYECTOS,
                      NOTION, AUDITORIA_NOIACORE, TAXONOMIA)


def clave(texto: str) -> str:
    return hashlib.sha256(texto.strip().lower().encode("utf-8")).hexdigest()[:16]


# ------------------------------------------------------------------ clasificador
def categoria(nombre: str) -> str:
    n = nombre.lower()
    if any(k in n for k in ("judas", "omega", "noiacore", "zion", "duck", "genesis")):
        return "03_JUDAS_OMEGA_NOIACORE"
    if any(k in n for k in ("bluesail", "catamaran", "costa", "despedidas", "rotalog")):
        return "01_COMERCIAL_CATAMARAN"
    if any(k in n for k in ("school", "manos", "aprende", "campus", "lingua", "aula",
                           "belentani-7", "secure-t", "ctg")):
        return "02_EDUCATIVA"
    if "java" in n:
        return "04_JAVA"
    if any(k in n for k in ("heyduck", "belentani.es", "audio-visualizer", "pedro-belentani",
                           "music-os", "vibe-engine", "belentani-canciones", "firefly")):
        return "90_PERSONAL_NO_DESPLEGAR"
    return "05_PLATAFORMA_Y_HERRAMIENTAS"


def resumen_flota() -> dict:
    tot = len(REPOS_PUBLICOS)
    por_cat = OrderedDict()
    for nombre, rama, pushed, desc in REPOS_PUBLICOS:
        por_cat.setdefault(categoria(nombre), []).append(nombre)
    return {"publicos": tot, "registro_historico": REPOS_REGISTRO_HISTORICO["totales"],
            "por_categoria": {k: len(v) for k, v in por_cat.items()}, "detalle": por_cat}


# ------------------------------------------------------------------ hallazgos
def hallazgos() -> list:
    """Cada hallazgo: id, categoría, severidad, título, detalle, evidencia, orígenes."""
    H = []

    def add(cat, sev, titulo, detalle, evid, origenes):
        H.append({"id": "H-%02d" % (len(H) + 1), "categoria": cat, "severidad": sev,
                  "titulo": titulo, "detalle": detalle, "evidencia": evid, "origenes": origenes})

    # A · identidad y gobierno
    add("A", "P0", "La separación matriz/división no está aplicada al lanzamiento",
        "BELENTANI aglutina la artista, el ecosistema y la ingeniería sin una división "
        "legal/técnica clara. El 'universo real' declarado es dual. Falta un doc único "
        "que fije: qué es marca, qué es obra, qué es servicio y quién lo responde.",
        "NOIACORE 1.0 se publica como belentani7/noiacore-site (persona) en "
        "noiacore-lab.vercel.app (cuenta Vercel del artista).",
        ["Drive:00_LEEME", "Linear BEL-27", "RELATORIO GENERAL"])
    add("A", "P0", "70 repos con licencia propietaria y 18/20 permisivas neutralizadas",
        "La superficie de código publicable no es uniforme: 70 de 383 repos declaran "
        "licencia propietaria y 18 de 20 licencias permisivas están neutralizadas. "
        "Sin un criterio único (qué se libera y qué no) cualquier 'push to main' mezcla "
        "código libre con protegido.",
        "RELATORIO GENERAL · Plataforma BELENTANI 2027 (grupo 03).",
        ["RELATORIO GENERAL", "Drive:03_SEGURIDAD"])
    add("A", "P1", "No hay CODEOWNERS ni plantilla de PR/cambio",
        "El SENIOR-CONTEXT declara 'una escritura por repo, resto revisores', pero no "
        "existe CODEOWNERS por carpeta. La regla vive en un markdown, no en el repositorio.",
        "SENIOR-CONTEXT.md; BEL-27 (revisión PR #1 hecha a mano).",
        ["SENIOR-CONTEXT", "Linear"])

    # B · repos
    add("B", "P0", "Despliegue en 'main' sin filtro de 'go / no go'",
        "Hay 2.230 ramas y 383 repos. El criterio de qué sube a main no está "
        "automatizado: no hay label de release, ni checklist de merge, ni rama protegida "
        "auditada. Es el riesgo principal de 'el día antes de lanzar todo'.",
        "RELATORIO GENERAL; BEL-15 (44 ramas uape/*); BEL-16.",
        ["Linear", "RELATORIO GENERAL"])
    add("B", "P1", "Duplicados de repo: 2 desplegados 2 veces",
        "tender-words-connect y abrazo-tender-words son el mismo repo y commit, "
        "desplegado dos veces. Es la prueba de que no hay registro canónico de "
        "despliegue ni deduplicación automática.",
        "BEL-23 (Done, verificado 17 ms).",
        ["Linear BEL-23"])
    add("B", "P1", "Repos-canónicos sin clonar en el control de agentes",
        "belentani-repository-knowledge y noiacore-lab son privados o inaccesibles para "
        "el agente (404 anónimo). Toda la operativa remota depende de que esos repos "
        "existan y sean públicos; hoy son una caja negra.",
        "git clone → 'could not read Username'; /repos/belentani7/noiacore-lab → 404.",
        ["GitHub API", "SENIOR-CONTEXT"])
    add("B", "P2", "2 repos con PRs no fusionables",
        "belentani-portfolio (#16/#13) y gpu-cost-optimizer (#6/#4) no son mergeable; "
        "bloquean el cierre de deuda técnica.",
        "08_CHECKPOINT_FIX_ALL_2027-01-01.",
        ["Drive checkpoint"])

    # C · despliegues
    add("C", "P0", "6 despliegues en ERROR en producción",
        "secure-t, bluesails-phone, bluesails-phone-release, belentanislide, rotalog y "
        "belentani-galactic-omniverse están en ERROR en producción con errores de build "
        "reproducibles. Son la deuda más visible del lanzamiento.",
        "Vercel deployments (state=ERROR) con reason exacto.",
        ["Vercel API"])
    add("C", "P0", "noiacore.com no despliega en su dominio",
        "noiacore.com da 404 (GitHub Pages) y el DNS en Cloudflare apunta a las IP de "
        "Pages. El dominio está añadido a Vercel pero 'misconfigured'. NOIACORE 1.0 "
        "está publicado solo en noiacore-lab.vercel.app.",
        "BEL-28; Drive:ENTREGA NOIACORE; Vercel domains.",
        ["Linear BEL-28", "Drive", "Vercel"])
    add("C", "P1", "canonical/og apuntan a dominios ajenos",
        "opendesign y otros repos declaran canonical/og hacia opendesign.vercel.app "
        "(dominio de terceros, 402) en lugar de su URL propia. Difunde un 'yo' que no es "
        "el del repositorio.",
        "BEL-25 (Done → opendesign-gules.vercel.app).",
        ["Linear BEL-25"])
    add("C", "P1", "44 GitHub Pages + 10 Vercel sin inventario de URL",
        "El RELATORIO GENERAL lista ~50 URLs bajo www.belentani.es/<repo>/ y 44 sitios "
        "Pages, pero no hay un fichero único (URLs.csv) que los ordene por categoría, "
        "estado y canonicidad.",
        "RELATORIO GENERAL; Drive:02_DESPLIEGUES_Y_URLS.",
        ["RELATORIO GENERAL", "Drive"])
    add("C", "P2", "Clonación masiva de plantilla en Vercel",
        "Varios proyectos (p.ej. belentani-barcelona) repiten el mismo mensaje de commit "
        "y se crearon por CLI sin asociar repo: no se sabe si son clones vivos o "
        "huérfanos.",
        "Vercel list_projects (source=cli, mismo commit sha).",
        ["Vercel API"])

    # D · datos
    add("D", "P1", "2 proyectos Supabase, uno de ellos inactivo y recién restaurado",
        "secure T (eu-west-1) está healthy 8/8 con 5 migraciones; el segundo "
        "(eu-central-1) aparecía INACTIVE y se restauró el 2027-01-01. Hay que "
        "verificar su estado real y decidir si ambos son necesarios.",
        "list_projects + restore_project → SUCCESS.",
        ["Supabase API"])
    add("D", "P2", "Catálogo de datos sin dueño declarado",
        "Las migraciones fleet_seed_catalog_v2 / fleet_catamaran_request definen "
        "dominios de datos (flota, catamarán) sin un documento de esquema autorizado.",
        "list_migrations secure T.",
        ["Supabase API"])

    # E · seguridad
    add("E", "P0", "Clave DeepSeek expuesta en el historial de secure-t (commit 732eba5)",
        "Una clave real está en el log. Rotarla es la única acción; borrar el commit no "
        "la retira de quien ya la vio.",
        "BEL-14 (P0, prio 1).",
        ["Linear BEL-14"])
    add("E", "P0", "6+ secretos de Vercel marcados readable-secret",
        "En 2 proyectos muestreados de ~19 hay secretos con permiso de lectura "
        "(integraciones Marketplace). Son legibles para el equipo de Vercel sin "
        "justificación operativa.",
        "BEL-24 (P0, prio 1).",
        ["Linear BEL-24"])
    add("E", "P1", "Suministro de secretos sin inventario",
        "CV-ai arranca sin UPSTASH_REDIS_* (BEL-17). No hay un registro de qué secreto "
        "necesita cada proyecto ni de quién lo rota.",
        "BEL-26; BEL-17.",
        ["Linear"])

    # F · calidad
    add("F", "P0", "La 'release' depende de evidencia que no se reproduce",
        "NOIACORE 1.0 tiene 20 checks, 97 tests y 7.132 líneas, pero la evidencia está en "
        "Drive y en un JSON; no hay GitHub Actions que la regenere. BEL-31 pide "
        "evidencia reproducible sin Actions.",
        "audit-490545a.json; BEL-31.",
        ["Drive", "Linear"])
    add("F", "P1", "Rendimiento 4K declarado sin medición",
        "El pipeline de video promete 4K solo con medición real; hoy no hay benchmark "
        "anclado.",
        "BEL-30 (prio 4).",
        ["Linear BEL-30"])
    add("F", "P2", "Metadatos musicales sin fuentes autorizadas",
        "La metadata del catálogo se genera sin validar BPM/tonalidad contra una fuente "
        "autorizada.",
        "BEL-32 (prio 4).",
        ["Linear BEL-32"])

    # G · contenido
    add("G", "P0", "El contexto maestro está duplicado en Drive (3 copias de la copia)",
        "El checkpoint de 31/12 está en Drive 3 veces (misma fecha, distinto id) y el "
        "1/1 está en 2. Además context.json devuelve 404. La 'fuente de verdad' de "
        "cualquier agente es ambigua.",
        "07/08_CHECKPOINT ×2, 08_CHECKPOINT_FIX_ALL; context.json → 404.",
        ["Drive"])
    add("G", "P1", "74.895 ficheros sin índice navegable",
        "El workspace tiene 28 ZIP íntegros y un MANIFEST con sha256, pero no hay un "
        "índice HTML navegable por categoría. Es la materia prima del plan y hoy no se "
        "puede explorar.",
        "BELENTANI_WORKSPACE_2026-12-29_MANIFEST.json.",
        ["Drive", "Workspace"])
    add("G", "P1", "Notion no es el hub",
        "La integración de Notion solo ve la base 'People' y una página de persona. "
        "Todo el registro vive en Drive/Linear/Supabase.",
        "notion.search.",
        ["Notion"])
    add("G", "P2", "Drive sincroniza basura de repos",
        "El sync de Drive sube .git y temporales de repositorios, inflando el banco.",
        "BEL-11.",
        ["Linear BEL-11"])

    # H · legal / personal
    add("H", "P0", "Expediente 148/2026 y deuda EPI sin cierre declarado",
        "Hay un expediente legal en curso y una EPI (equipo de protección individual) "
        "pendiente que condiciona el pago único del SEPE. No se toca con automatización.",
        "BEL-12; BEL-13.",
        ["Linear"])
    add("H", "P1", "Datos personales mezclados con producto en Drive",
        "El banco de Drive incluye carpetas personales/archivo maestro. Sin una "
        "política de qué es personal y qué es producto, el 'portal de todo' expone lo "
        "privado.",
        "Drive: carpetas 1muJxbpfx..., BELENTANI — Archivo maestro.",
        ["Drive"])

    # I · experimentos
    add("I", "P1", "Legacy en producción sin tracking ni valor",
        "judas-web-legacy y cruzando-el-charco-legacy están ERROR en producción sin "
        "seguimiento; son residuos que ensucian el inventario.",
        "BEL-22; BEL-21.",
        ["Linear"])
    add("I", "P2", "Repo insignia vacío",
        "the-judas-experience es un marcador de 6 KB, no un producto: la 'pieza "
        "insignia' del universo Judas no existe como deliverable.",
        "RELATORIO GENERAL.",
        ["RELATORIO GENERAL"])

    return H


# ------------------------------------------------------------------ dedup + plan
def fusionar(hallazgos: list) -> list:
    """Fusiona hallazgos por título normalizado; devuelve la lista sin duplicados."""
    visto = OrderedDict()
    for h in hallazgos:
        k = clave(h["titulo"])
        if k in visto:
            visto[k]["evidencia"] += " | " + h["evidencia"]
            if h["origenes"] not in visto[k]["origenes"]:
                visto[k]["origenes"].append(h["origenes"][0])
        else:
            visto[k] = h
    return list(visto.values())


def plan() -> list:
    """Acciones consolidadas, una por hallazgo fusionado, con prioridad y destino."""
    H = fusionar(hallazgos())
    orden = {"P0": 0, "P1": 1, "P2": 2}
    H.sort(key=lambda h: (orden[h["severidad"]], h["categoria"]))
    for i, h in enumerate(H, 1):
        h["accion"] = "A-%02d" % i
        h["destino"] = destino_de(h)
    return H


def destino_de(h) -> str:
    c = h["categoria"]
    if c == "A":
        return "GitHub (CODEOWNERS + docs/GOBIERNO.md) y Drive (doc único)"
    if c == "B":
        return "GitHub (ramas protegidas, labels) y repo canónico"
    if c == "C":
        return "Vercel (fix builds + dominios) y GitHub (canonical)"
    if c == "D":
        return "Supabase (verificar + esquema doc)"
    if c == "E":
        return "Vercel/GitHub/entorno (rotación) + registro de secretos"
    if c == "F":
        return "CI reproducible (Actions o script) + Drive evidencia"
    if c == "G":
        return "Drive (única copia) + índice navegable"
    if c == "H":
        return "Solo humano: vía legal/personal separada"
    return "Drive (archivo muerto) + nota en inventario"


# ------------------------------------------------------------------ salidas
def main():
    out = "/home/user/CONSOLIDADO_2027-01-01"
    flota = resumen_flota()
    H = plan()

    resumen = {
        "fecha_corte": FECHA_CORTE,
        "flota": flota,
        "hallazgos": len(H),
        "por_severidad": {s: sum(1 for h in H if h["severidad"] == s) for s in ("P0", "P1", "P2")},
        "por_categoria": {c: sum(1 for h in H if h["categoria"] == c)
                          for c in sorted({h["categoria"] for h in H})},
        "linear_pendientes": [i[0] for i in LINEAR_ISSUES if i[3] != "Done"],
        "vercel_errores": [e[0] for e in VERCEL_ERRORES_PRODUCCION],
        "auditoria_noi-a-core": AUDITORIA_NOIACORE,
    }
    with open(out + "/salidas/consolidado.json", "w", encoding="utf-8") as f:
        json.dump({"resumen": resumen, "plan": H}, f, ensure_ascii=False, indent=2)

    with open(out + "/salidas/hallazgos.csv", "w", encoding="utf-8") as f:
        f.write("accion;severidad;categoria;titulo;destino;evidencia;origenes\n")
        for h in H:
            f.write(";".join([h["accion"], h["severidad"], h["categoria"], h["titulo"],
                              h["destino"], h["evidencia"].replace(";", ","),
                              " + ".join(h["origenes"])]) + "\n")

    print(json.dumps(resumen, ensure_ascii=False, indent=2))
    return H, resumen


if __name__ == "__main__":
    main()
