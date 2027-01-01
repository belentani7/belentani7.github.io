# PLAN CONSOLIDADO BELENTANI · 2027-01-01

**Fecha de corte:** 2027-01-01 · **Huso:** Europe/Madrid  
**Criterio:** una sola acción por hallazgo, sin duplicados. Lo Done/MERGED no se re-ejecuta; se cita como base. Lo legal/personal se aparta y no se automatiza.  
**Materia prima:** Drive · Linear · Notion · Supabase · Vercel · GitHub · workspace BELENTANI_WORKSPACE_2026-12-29.

---

## 0 · Resumen ejecutivo

- **Flota:** 383 repos censados (60 públicos visibles por API) · 46 en plataforma y herramientas · 7 en Judas/Omega/NOIACORE.
- **Hallazgos consolidados:** 28 (10 P0 · 12 P1 · 6 P2).
- **Despliegues en ERROR en producción:** 6 (secure-t, bluesails-phone, bluesails-phone-release, belentanislide, rotalog, belentani-galactic-omniverse).
- **Linear pendiente:** 19 incidencias.
- **Auditoría NOIACORE 1.0:** 20 checks · 97 tests · 7132 líneas · contraste peor caso 6.91:1 · publicada en https://noiacore-lab.vercel.app.

### Las 5 cosas que bloquean el lanzamiento hoy

1. **noiacore.com no resuelve a la release** (BEL-28): la URL de producción es `noiacore-lab.vercel.app`; el DNS de `noiacore.com` sigue en Cloudflare apuntando a GitHub Pages, que da 404.
2. **6 builds en ERROR en producción** (secure-t, bluesails-phone, bluesails-phone-release, belentanislide, rotalog, belentani-galactic-omniverse).
3. **Clave DeepSeek en el historial de `secure-t`** (commit `732eba5`, BEL-14).
4. **6+ secretos de Vercel legibles** (readable-secret, BEL-24).
5. **'main' no tiene filtro de go/no-go**: sin ramas protegidas auditadas ni etiqueta de release, 383 repos / 2.230 ramas se suben sin compuerta.

---

## 1 · Taxonomía de categorías

| Cat | Ámbito |
|---|---|
| **A** | Identidad y gobierno — Marcas, separación matriz/división, licencias, CODEOWNERS |
| **B** | Repositorios y código — Código fuente, ramas, canonicidad, duplicados |
| **C** | Despliegues y URL — Vercel, GitHub Pages, DNS, canonicals, ERROR en producción |
| **D** | Datos y backend — Supabase, migraciones, RLS, auth |
| **E** | Seguridad y secretos — Claves expuestas, secretos legibles, CI, push protection |
| **F** | Calidad y pruebas — Tests, lint, typecheck, accesibilidad, rendimiento medido |
| **G** | Contenido y documentación — Drive, contextos maestros, checkpoints, duplicados de copia |
| **H** | Legal y personal — Expediente 148/2026, SEPE, datos personales — separados, no se tocan |
| **I** | Experimentos y desactivados — Restos, preview Legacy, CLI deployments huérfanos |

---

## 2 · Plan de acción consolidado (28 acciones)

Cada acción tiene: categoría, severidad, evidencia y destino. El destino es dónde debe quedar el resultado (Drive/Docs, Linear, GitHub, Vercel, Supabase).

### Categoría A · Identidad y gobierno

#### A-01 · La separación matriz/división no está aplicada al lanzamiento

**Severidad:** 🔴 P0 · bloquea el lanzamiento  
**Qué pasa:** BELENTANI aglutina la artista, el ecosistema y la ingeniería sin una división legal/técnica clara. El 'universo real' declarado es dual. Falta un doc único que fije: qué es marca, qué es obra, qué es servicio y quién lo responde.  
**Evidencia:** NOIACORE 1.0 se publica como belentani7/noiacore-site (persona) en noiacore-lab.vercel.app (cuenta Vercel del artista).  
**Destino:** GitHub (CODEOWNERS + docs/GOBIERNO.md) y Drive (doc único)  
**Orígenes:** Drive:00_LEEME, Linear BEL-27, RELATORIO GENERAL

#### A-02 · 70 repos con licencia propietaria y 18/20 permisivas neutralizadas

**Severidad:** 🔴 P0 · bloquea el lanzamiento  
**Qué pasa:** La superficie de código publicable no es uniforme: 70 de 383 repos declaran licencia propietaria y 18 de 20 licencias permisivas están neutralizadas. Sin un criterio único (qué se libera y qué no) cualquier 'push to main' mezcla código libre con protegido.  
**Evidencia:** RELATORIO GENERAL · Plataforma BELENTANI 2027 (grupo 03).  
**Destino:** GitHub (CODEOWNERS + docs/GOBIERNO.md) y Drive (doc único)  
**Orígenes:** RELATORIO GENERAL, Drive:03_SEGURIDAD

### Categoría B · Repositorios y código

#### A-03 · Despliegue en 'main' sin filtro de 'go / no go'

**Severidad:** 🔴 P0 · bloquea el lanzamiento  
**Qué pasa:** Hay 2.230 ramas y 383 repos. El criterio de qué sube a main no está automatizado: no hay label de release, ni checklist de merge, ni rama protegida auditada. Es el riesgo principal de 'el día antes de lanzar todo'.  
**Evidencia:** RELATORIO GENERAL; BEL-15 (44 ramas uape/*); BEL-16.  
**Destino:** GitHub (ramas protegidas, labels) y repo canónico  
**Orígenes:** Linear, RELATORIO GENERAL

### Categoría C · Despliegues y URL

#### A-04 · 6 despliegues en ERROR en producción

**Severidad:** 🔴 P0 · bloquea el lanzamiento  
**Qué pasa:** secure-t, bluesails-phone, bluesails-phone-release, belentanislide, rotalog y belentani-galactic-omniverse están en ERROR en producción con errores de build reproducibles. Son la deuda más visible del lanzamiento.  
**Evidencia:** Vercel deployments (state=ERROR) con reason exacto.  
**Destino:** Vercel (fix builds + dominios) y GitHub (canonical)  
**Orígenes:** Vercel API

#### A-05 · noiacore.com no despliega en su dominio

**Severidad:** 🔴 P0 · bloquea el lanzamiento  
**Qué pasa:** noiacore.com da 404 (GitHub Pages) y el DNS en Cloudflare apunta a las IP de Pages. El dominio está añadido a Vercel pero 'misconfigured'. NOIACORE 1.0 está publicado solo en noiacore-lab.vercel.app.  
**Evidencia:** BEL-28; Drive:ENTREGA NOIACORE; Vercel domains.  
**Destino:** Vercel (fix builds + dominios) y GitHub (canonical)  
**Orígenes:** Linear BEL-28, Drive, Vercel

### Categoría E · Seguridad y secretos

#### A-06 · Clave DeepSeek expuesta en el historial de secure-t (commit 732eba5)

**Severidad:** 🔴 P0 · bloquea el lanzamiento  
**Qué pasa:** Una clave real está en el log. Rotarla es la única acción; borrar el commit no la retira de quien ya la vio.  
**Evidencia:** BEL-14 (P0, prio 1).  
**Destino:** Vercel/GitHub/entorno (rotación) + registro de secretos  
**Orígenes:** Linear BEL-14

#### A-07 · 6+ secretos de Vercel marcados readable-secret

**Severidad:** 🔴 P0 · bloquea el lanzamiento  
**Qué pasa:** En 2 proyectos muestreados de ~19 hay secretos con permiso de lectura (integraciones Marketplace). Son legibles para el equipo de Vercel sin justificación operativa.  
**Evidencia:** BEL-24 (P0, prio 1).  
**Destino:** Vercel/GitHub/entorno (rotación) + registro de secretos  
**Orígenes:** Linear BEL-24

### Categoría F · Calidad y pruebas

#### A-08 · La 'release' depende de evidencia que no se reproduce

**Severidad:** 🔴 P0 · bloquea el lanzamiento  
**Qué pasa:** NOIACORE 1.0 tiene 20 checks, 97 tests y 7.132 líneas, pero la evidencia está en Drive y en un JSON; no hay GitHub Actions que la regenere. BEL-31 pide evidencia reproducible sin Actions.  
**Evidencia:** audit-490545a.json; BEL-31.  
**Destino:** CI reproducible (Actions o script) + Drive evidencia  
**Orígenes:** Drive, Linear

### Categoría G · Contenido y documentación

#### A-09 · El contexto maestro está duplicado en Drive (3 copias de la copia)

**Severidad:** 🔴 P0 · bloquea el lanzamiento  
**Qué pasa:** El checkpoint de 31/12 está en Drive 3 veces (misma fecha, distinto id) y el 1/1 está en 2. Además context.json devuelve 404. La 'fuente de verdad' de cualquier agente es ambigua.  
**Evidencia:** 07/08_CHECKPOINT ×2, 08_CHECKPOINT_FIX_ALL; context.json → 404.  
**Destino:** Drive (única copia) + índice navegable  
**Orígenes:** Drive

### Categoría H · Legal y personal

#### A-10 · Expediente 148/2026 y deuda EPI sin cierre declarado

**Severidad:** 🔴 P0 · bloquea el lanzamiento  
**Qué pasa:** Hay un expediente legal en curso y una EPI (equipo de protección individual) pendiente que condiciona el pago único del SEPE. No se toca con automatización.  
**Evidencia:** BEL-12; BEL-13.  
**Destino:** Solo humano: vía legal/personal separada  
**Orígenes:** Linear

### Categoría A · Identidad y gobierno

#### A-11 · No hay CODEOWNERS ni plantilla de PR/cambio

**Severidad:** 🟠 P1 · deuda visible  
**Qué pasa:** El SENIOR-CONTEXT declara 'una escritura por repo, resto revisores', pero no existe CODEOWNERS por carpeta. La regla vive en un markdown, no en el repositorio.  
**Evidencia:** SENIOR-CONTEXT.md; BEL-27 (revisión PR #1 hecha a mano).  
**Destino:** GitHub (CODEOWNERS + docs/GOBIERNO.md) y Drive (doc único)  
**Orígenes:** SENIOR-CONTEXT, Linear

### Categoría B · Repositorios y código

#### A-12 · Duplicados de repo: 2 desplegados 2 veces

**Severidad:** 🟠 P1 · deuda visible  
**Qué pasa:** tender-words-connect y abrazo-tender-words son el mismo repo y commit, desplegado dos veces. Es la prueba de que no hay registro canónico de despliegue ni deduplicación automática.  
**Evidencia:** BEL-23 (Done, verificado 17 ms).  
**Destino:** GitHub (ramas protegidas, labels) y repo canónico  
**Orígenes:** Linear BEL-23

#### A-13 · Repos-canónicos sin clonar en el control de agentes

**Severidad:** 🟠 P1 · deuda visible  
**Qué pasa:** belentani-repository-knowledge y noiacore-lab son privados o inaccesibles para el agente (404 anónimo). Toda la operativa remota depende de que esos repos existan y sean públicos; hoy son una caja negra.  
**Evidencia:** git clone → 'could not read Username'; /repos/belentani7/noiacore-lab → 404.  
**Destino:** GitHub (ramas protegidas, labels) y repo canónico  
**Orígenes:** GitHub API, SENIOR-CONTEXT

### Categoría C · Despliegues y URL

#### A-14 · canonical/og apuntan a dominios ajenos

**Severidad:** 🟠 P1 · deuda visible  
**Qué pasa:** opendesign y otros repos declaran canonical/og hacia opendesign.vercel.app (dominio de terceros, 402) en lugar de su URL propia. Difunde un 'yo' que no es el del repositorio.  
**Evidencia:** BEL-25 (Done → opendesign-gules.vercel.app).  
**Destino:** Vercel (fix builds + dominios) y GitHub (canonical)  
**Orígenes:** Linear BEL-25

#### A-15 · 44 GitHub Pages + 10 Vercel sin inventario de URL

**Severidad:** 🟠 P1 · deuda visible  
**Qué pasa:** El RELATORIO GENERAL lista ~50 URLs bajo www.belentani.es/<repo>/ y 44 sitios Pages, pero no hay un fichero único (URLs.csv) que los ordene por categoría, estado y canonicidad.  
**Evidencia:** RELATORIO GENERAL; Drive:02_DESPLIEGUES_Y_URLS.  
**Destino:** Vercel (fix builds + dominios) y GitHub (canonical)  
**Orígenes:** RELATORIO GENERAL, Drive

### Categoría D · Datos y backend

#### A-16 · 2 proyectos Supabase, uno de ellos inactivo y recién restaurado

**Severidad:** 🟠 P1 · deuda visible  
**Qué pasa:** secure T (eu-west-1) está healthy 8/8 con 5 migraciones; el segundo (eu-central-1) aparecía INACTIVE y se restauró el 2027-01-01. Hay que verificar su estado real y decidir si ambos son necesarios.  
**Evidencia:** list_projects + restore_project → SUCCESS.  
**Destino:** Supabase (verificar + esquema doc)  
**Orígenes:** Supabase API

### Categoría E · Seguridad y secretos

#### A-17 · Suministro de secretos sin inventario

**Severidad:** 🟠 P1 · deuda visible  
**Qué pasa:** CV-ai arranca sin UPSTASH_REDIS_* (BEL-17). No hay un registro de qué secreto necesita cada proyecto ni de quién lo rota.  
**Evidencia:** BEL-26; BEL-17.  
**Destino:** Vercel/GitHub/entorno (rotación) + registro de secretos  
**Orígenes:** Linear

### Categoría F · Calidad y pruebas

#### A-18 · Rendimiento 4K declarado sin medición

**Severidad:** 🟠 P1 · deuda visible  
**Qué pasa:** El pipeline de video promete 4K solo con medición real; hoy no hay benchmark anclado.  
**Evidencia:** BEL-30 (prio 4).  
**Destino:** CI reproducible (Actions o script) + Drive evidencia  
**Orígenes:** Linear BEL-30

### Categoría G · Contenido y documentación

#### A-19 · 74.895 ficheros sin índice navegable

**Severidad:** 🟠 P1 · deuda visible  
**Qué pasa:** El workspace tiene 28 ZIP íntegros y un MANIFEST con sha256, pero no hay un índice HTML navegable por categoría. Es la materia prima del plan y hoy no se puede explorar.  
**Evidencia:** BELENTANI_WORKSPACE_2026-12-29_MANIFEST.json.  
**Destino:** Drive (única copia) + índice navegable  
**Orígenes:** Drive, Workspace

#### A-20 · Notion no es el hub

**Severidad:** 🟠 P1 · deuda visible  
**Qué pasa:** La integración de Notion solo ve la base 'People' y una página de persona. Todo el registro vive en Drive/Linear/Supabase.  
**Evidencia:** notion.search.  
**Destino:** Drive (única copia) + índice navegable  
**Orígenes:** Notion

### Categoría H · Legal y personal

#### A-21 · Datos personales mezclados con producto en Drive

**Severidad:** 🟠 P1 · deuda visible  
**Qué pasa:** El banco de Drive incluye carpetas personales/archivo maestro. Sin una política de qué es personal y qué es producto, el 'portal de todo' expone lo privado.  
**Evidencia:** Drive: carpetas 1muJxbpfx..., BELENTANI — Archivo maestro.  
**Destino:** Solo humano: vía legal/personal separada  
**Orígenes:** Drive

### Categoría I · Experimentos y desactivados

#### A-22 · Legacy en producción sin tracking ni valor

**Severidad:** 🟠 P1 · deuda visible  
**Qué pasa:** judas-web-legacy y cruzando-el-charco-legacy están ERROR en producción sin seguimiento; son residuos que ensucian el inventario.  
**Evidencia:** BEL-22; BEL-21.  
**Destino:** Drive (archivo muerto) + nota en inventario  
**Orígenes:** Linear

### Categoría B · Repositorios y código

#### A-23 · 2 repos con PRs no fusionables

**Severidad:** 🟡 P2 · mejora  
**Qué pasa:** belentani-portfolio (#16/#13) y gpu-cost-optimizer (#6/#4) no son mergeable; bloquean el cierre de deuda técnica.  
**Evidencia:** 08_CHECKPOINT_FIX_ALL_2027-01-01.  
**Destino:** GitHub (ramas protegidas, labels) y repo canónico  
**Orígenes:** Drive checkpoint

### Categoría C · Despliegues y URL

#### A-24 · Clonación masiva de plantilla en Vercel

**Severidad:** 🟡 P2 · mejora  
**Qué pasa:** Varios proyectos (p.ej. belentani-barcelona) repiten el mismo mensaje de commit y se crearon por CLI sin asociar repo: no se sabe si son clones vivos o huérfanos.  
**Evidencia:** Vercel list_projects (source=cli, mismo commit sha).  
**Destino:** Vercel (fix builds + dominios) y GitHub (canonical)  
**Orígenes:** Vercel API

### Categoría D · Datos y backend

#### A-25 · Catálogo de datos sin dueño declarado

**Severidad:** 🟡 P2 · mejora  
**Qué pasa:** Las migraciones fleet_seed_catalog_v2 / fleet_catamaran_request definen dominios de datos (flota, catamarán) sin un documento de esquema autorizado.  
**Evidencia:** list_migrations secure T.  
**Destino:** Supabase (verificar + esquema doc)  
**Orígenes:** Supabase API

### Categoría F · Calidad y pruebas

#### A-26 · Metadatos musicales sin fuentes autorizadas

**Severidad:** 🟡 P2 · mejora  
**Qué pasa:** La metadata del catálogo se genera sin validar BPM/tonalidad contra una fuente autorizada.  
**Evidencia:** BEL-32 (prio 4).  
**Destino:** CI reproducible (Actions o script) + Drive evidencia  
**Orígenes:** Linear BEL-32

### Categoría G · Contenido y documentación

#### A-27 · Drive sincroniza basura de repos

**Severidad:** 🟡 P2 · mejora  
**Qué pasa:** El sync de Drive sube .git y temporales de repositorios, inflando el banco.  
**Evidencia:** BEL-11.  
**Destino:** Drive (única copia) + índice navegable  
**Orígenes:** Linear BEL-11

### Categoría I · Experimentos y desactivados

#### A-28 · Repo insignia vacío

**Severidad:** 🟡 P2 · mejora  
**Qué pasa:** the-judas-experience es un marcador de 6 KB, no un producto: la 'pieza insignia' del universo Judas no existe como deliverable.  
**Evidencia:** RELATORIO GENERAL.  
**Destino:** Drive (archivo muerto) + nota en inventario  
**Orígenes:** RELATORIO GENERAL

---

## 3 · Veredicto por categoría

| Cat | Veredicto | Base |
|---|---|---|
| A Identidad y gobierno | 🔴 sin división matriz/división aplicada al lanzamiento | 3 hallazgos P0/P1 |
| B Repositorios y código | 🔴 main sin compuerta; 2 repos duplicados | 4 hallazgos |
| C Despliegues y URL | 🔴 6 ERROR + dominio propio sin resolver | 5 hallazgos |
| D Datos y backend | 🟠 2 proyectos Supabase, uno recién restaurado | 2 hallazgos |
| E Seguridad y secretos | 🔴 2 P0 (DeepSeek + secretos legibles) | 3 hallazgos |
| F Calidad y pruebas | 🟠 evidencia no reproducible; 4K sin medición | 3 hallazgos |
| G Contenido y documentación | 🔴 contexto maestro duplicado; 74.895 ficheros sin índice | 4 hallazgos |
| H Legal y personal | ⚪ apartado, no se automatiza | 2 hallazgos |
| I Experimentos y desactivados | 🟠 legacy en producción; insignia vacía | 2 hallazgos |

---

## 4 · Secuencia de ejecución (día antes de lanzar todo)

**Fase 0 · Seguridad (antes que nada, P0)**
1. Rotar la clave DeepSeek de `secure-t` (BEL-14).
2. Revocar/restringir los secretos `readable-secret` de Vercel (BEL-24).

**Fase 1 · Despliegues (P0)**
3. Reparar los 6 builds en ERROR con el reason exacto.
4. Apuntar `noiacore.com` a Vercel (A `216.198.79.1` / `64.29.17.1` / `76.76.21.21`, o CNAME `www` → `1dd8bcd80633b31d.vercel-dns-017.com`) y verificar la URL de producción.
5. Corregir canonical/og de los repos que apuntan a dominios ajenos.

**Fase 2 · Gobierno de código (P0/P1)**
6. Ramas protegidas + CODEOWNERS + checklist de merge para `main`.
7. Etiqueta de release `go/no-go` por repositorio.
8. Cerrar duplicados de repo (`tender-words-connect` / `abrazo-tender-words`).

**Fase 3 · Evidencia y contenido (P0/P1)**
9. Dejar **una sola** copia del contexto maestro en Drive y borrar las 3 duplicadas.
10. Generar el índice navegable del workspace (74.895 ficheros) — `INDEX.html` adjunto.
11. Evidencia de release reproducible (BEL-31).

**Fase 4 · Datos y legal (P1, vía separada)**
12. Verificar Supabase `icbtmypvpjrwjvmuiwgm` tras la restauración.
13. Legal/SEPE: **solo humano** (BEL-12, BEL-13).

---

## 5 · Registro deLinear (no duplicar)

| Issue | Estado | Prioridad |
|---|---|---|
| BEL-32 · Archivo musical: metadatos solo con fuentes autorizadas | Backlog | 4 |
| BEL-31 · Release: evidencia reproducible sin GitHub Actions | Backlog | 3 |
| BEL-30 · Rendimiento real en GPU: habilitar 4K solo con medición | Backlog | 4 |
| BEL-29 · Acoustic Intelligence: LUFS integrado con K-weighting real | Backlog | 3 |
| BEL-28 · noiacore.com: destino, credenciales y verificación de la URL de producción | Backlog | 1 |
| BEL-27 · Revisar y fusionar el PR #1 de la release 1.0 | Backlog | 2 |
| BEL-26 · Auditoría cruzada de conectores 2026-11-03 — 2 reparadas · hub preparado · 7 pendientes | In Progress | 1 |
| BEL-25 · opendesign: canonical/og apuntan a opendesign.vercel.app (402 y dominio ajeno) | Done | 2 |
| BEL-24 · P0: 6+ secretos de Vercel marcados readable-secret (integraciones Marketplace) | Backlog | 1 |
| BEL-23 · P2: tender-words-connect y abrazo-tender-words son el mismo repo desplegado 2 veces | Done | 3 |
| BEL-22 · P1: judas-web-legacy en producción ERROR desde el 15-oct — sin tracking | Backlog | 2 |
| BEL-21 · P1: cruzando-el-charco-legacy en producción ERROR (lint_or_type_error) | Backlog | 2 |
| BEL-17 · CV-ai: build de producción roto + Vercel KV/Upstash Redis | In Progress | 2 |
| BEL-16 · P2: UAPE ciclo 2 — 13 repos restantes + auditoría de sistemas IA + Dependabot | Backlog | 3 |
| BEL-15 · P1: push de 44 ramas uape/* y abrir PRs (CI/seguridad reparada) | Backlog | 2 |
| BEL-14 · P0: rotar DeepSeek API key expuesta en historial de secure-t (commit 732eba5) | Backlog | 1 |
| BEL-13 · Pago único SEPE (socio cooperativa) — SOLO tras EPI firme | Backlog | 2 |
| BEL-12 · LEGAL — Seguimiento Expediente 148/2026 (conclusión + EPI) | Backlog | 2 |
| BEL-11 · Drive: evitar sincronizar .git y temporales de repos | Backlog | 4 |
| BEL-10 · Revisar y fusionar PRs pendientes de Dependabot (7+ repos) | Backlog | 3 |
| BEL-9 · open-school: eliminar artefacto ZIP commiteado y endurecer .gitignore (PR #16) | Backlog | 3 |

Las incidencias **Done** (BEL-25, BEL-23) no se reabren: se citan como base. Las P0 (BEL-14, BEL-24, BEL-28) se ejecutan primero.

---

## 6 · Anexos

- **Workspace:** 74,895 ficheros · 1974 MB · 28 ZIP (28 ZIP con unzip -t OK + sha256 por archivo).
- **Supabase:** byshrscplavjraqyrdwp (ACTIVE_HEALTHY) · icbtmypvpjrwjvmuiwgm (INACTIVE → restaurado 2027-01-01)
- **Vercel:** secure-t → BUILD_UTILS_SPAWN_1 · bluesails-phone → vercel.json · bluesails-phone-release → vercel.json · belentanislide → n/d · rotalog → missing_script · belentani-galactic-omniverse → STATIC_BUILD_NO_OUT_DIR
- **Herramienta:** `herramienta/consolidador/` (Python 3.13) — `datasets.py` (materia prima), `motor.py` (clasificación + dedup), `generar_plan.py` (salida).
