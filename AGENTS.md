

<!-- repo-forge:agents:inicio -->
# AGENTS.md — instrucciones para agentes

Cualquier agente que toque **Belentani7 Github Io** debe:

1. Leer `BIBLIA.md` y `plataforma/FICHA.md` antes de escribir.
2. Ejecutar `python scripts/doctor.py` al empezar y al terminar.
3. Respetar el techo de alcance: no añadir módulos que la ficha no describa.
4. No borrar archivos, no reescribir historia, no hacer push sin pedido explícito.
5. Declarar en el informe qué se ejecutó y qué no; lo no ejecutado no se afirma.

## Comandos seguros

| Comando | Efecto |
|---|---|
| `python scripts/doctor.py` | Solo lectura; devuelve el estado de reglas |
| `python -m unittest discover -s tests` | Pruebas locales |

<!-- repo-forge:agents -->
<!-- repo-forge:agents:fin -->

<!-- BELENTANI-10X-SMALL-MODELS:BEGIN -->
## Protocolo 10× (Modelos Pequeños) y Taxonomía
- **Manifiesto inmutable:** `C:\Users\USER\.belentani\MANIFESTO_INMUTABLE_BELENTANI.md` (`.sha256` verificable; no editar en silencio).
- **Dividir en 10 lotes (~10% c/u):** En modelos pequeños o contexto acotado, dividir TODA tarea, lectura o cambio en 10 micro-pasos atómicos (`01/10` alcance → `02/10` contrato → `03/10` repro/test → `04..06/10` slices → `07/10` a11y/perf → `08/10` gitleaks → `09/10` lint/build/test → `10/10` smoke + checkpoint). Leer máximo ~100 líneas por vista.
- **Nem toda ferramenta é repositório:** Separar **Repos Git** (código + tests + historial) de **Herramientas/CLIs/MCPs/Skills/Scripts** (`.noiacore/mcp-servers`, `Desktop/VibeClean`, `BELENTANI-AGENT-TOOLS`, `.belentani/agent-harness`, `gh`/`uv`/`gitleaks`) y de **Artefactos/Mídia/Backups** (`G:\Mi unidad`, Desktop dumps). No contar herramientas como repos ni forzar plantillas de app sobre utilidades.
- **Botón Honesto y privacidad:** Reportar solo `PASÓ | FALLÓ | NO EJECUTADO | NO APLICA` con salida real; nunca leer `00_PRIVADO_SENSIBLE/**`, `04_LEGAL_Y_DEFENSA/**` ni credenciales; mantener separados artista, clientes y educación.
<!-- BELENTANI-10X-SMALL-MODELS:END -->
