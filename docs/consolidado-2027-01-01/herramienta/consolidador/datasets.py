# -*- coding: utf-8 -*-
"""
BELENTANI · CONSOLIDADO 2027-01-01
datasets.py — materia prima forensicmente recogida de los conectores y de GitHub.

Fuentes (con fecha y alcance):
  · Google Drive  (listado de carpetas y ficheros, 2027-01-01)
  · Linear        (equipo BEL, 32 incidencias, 3 proyectos, 1 documento)
  · Notion        (banco compartido con la integración)
  · Supabase      (2 proyectos, migraciones, salud)
  · Vercel        (proyectos, despliegues en ERROR, dominios)
  · GitHub        (API pública: 60 repos públicos; registro histórico de 383)
  · Workspace    (BELENTANI_WORKSPACE_2026-12-29: 74.895 ficheros / 1,97 GB / 28 ZIP)

Este módulo no contiene credenciales. Solo nombres, estados y rutas.
"""

FECHA_CORTE = "2027-01-01"
HUSO = "Europe/Madrid"

# ---------------------------------------------------------------- GitHub
# API pública https://api.github.com/users/belentani7/repos (2027-01-01)
REPOS_PUBLICOS = [
    ("noiacore-site", "main", "2026-12-31T22:03:08Z", "Artefacto publicado de NOIACORE.COM · LAB"),
    ("nuvora", "main", "2026-12-31T04:05:02Z", "NUVORA Barcelona — fullstack studio"),
    ("opendesign", "main", "2026-12-31T04:05:22Z", "Recopilación abierta de sistemas de diseño"),
    ("fazluiz3d-ecosystem", "main", "2026-12-31T04:03:55Z", "FAZLUIZ3D / ÁUREA 3D"),
    ("open-manus", "main", "2026-12-31T04:05:14Z", "OpenManus + Ollama en Windows 11"),
    ("keyrotor", "main", "2027-01-01T01:44:19Z", "Key rotation utility (Python)"),
    ("Cruzando-el-charco", "main", "2027-01-01T01:48:22Z", "Guía multilingüe LGTBIQ+ migrantes"),
    ("tender-words-connect", "main", "2026-12-31T04:05:48Z", "Mapa TLP y vínculos"),
    ("belentani7.github.io", "main", "2027-01-01T01:52:47Z", "Portada estática belentani7.github.io"),
    ("meta-skill", "main", "2027-01-01T01:54:50Z", "Zero-token skill router"),
    ("gpu-cost-optimizer", "main", "2026-12-31T22:08:38Z", "Optimización de costes GPU"),
    ("zion", "main", "2026-12-31T04:06:14Z", "Protocolo Omega, galaxia 3D Three.js"),
    ("michelle-relayze-web", "main", "2026-12-31T04:04:39Z", "Web de Michelle Relayze"),
    ("Belentani", "main", "2026-12-31T04:01:45Z", "What i do when the world sleeps"),
    ("vibe-termux-p30pro", "duck", "2026-12-31T04:06:06Z", "Entorno de desarrollo P30 Pro"),
    ("belentani.es", "main", "2027-01-01T01:39:36Z", "Hub unificado del artista"),
    ("belentani-omega-immersive-portal", "main", "2026-12-31T04:02:39Z", "Portal inmersivo 3D"),
    ("belentani-judas-web", "main", "2026-12-31T04:02:36Z", "Creative OS del universo Judas"),
    ("llm-vfx-orchestrator", "main", "2026-12-31T04:04:27Z", "Orquestación VFX con LLM"),
    ("omniagent", "main", "2026-12-31T04:05:10Z", "CLI que enruta tareas de IA"),
    ("nexus-os", "main", "2026-12-31T04:04:59Z", "Neon Glass Operating System"),
    ("github-profile-proof", "main", "2026-12-31T04:03:59Z", "Test de falsación de perfil GitHub"),
    ("kepler", "main", "2026-12-31T04:04:20Z", "Galaxia de 200.000 partículas WebGL2"),
    ("music-os-pedro-belentani", "main", "2026-12-31T04:04:47Z", "Music OS conceptual"),
    ("trama-trans-bcn", "main", "2026-12-31T04:05:59Z", "Traducciones CA/PT/EN"),
    ("terratrack-isr", "main", "2026-12-31T04:05:52Z", "Plataforma de seguimiento táctico ISR"),
    ("xp", "main", "2026-12-31T04:06:10Z", "Experience points tracker"),
    ("mentorai-windows", "main", "2026-12-31T15:23:49Z", "Profesor local de informática"),
    ("belentani-forge", "main", "2026-12-31T04:02:24Z", "Motor autónomo de proyectos"),
    ("nemotron-tools", "main", "2026-12-31T04:04:51Z", "30 CLI Python sin dependencias"),
    ("belentani-webgl-engine", "main", "2026-12-31T04:02:47Z", "Motor artístico de galaxias"),
    ("vibe-engine", "main", "2026-12-31T04:06:03Z", "Galaxia procedural WebGL2"),
    ("Belentani.cv-ai", "main", "2027-01-01T01:50:09Z", "Estudio de documentos con IA"),
    ("ManosAbiertas", "main", "2027-01-01T01:41:15Z", "Institución para personas migrantes"),
    ("belentani-design", "main", "2026-12-31T04:02:21Z", "Sistema de diseño del estate"),
    ("open-school", "main", "2026-12-31T04:05:18Z", "5.639 páginas de lecciones"),
    ("belentani-portfolio", "main", "2026-12-31T04:02:43Z", "Portfolio de Pedro Belentani"),
    ("qr-pro-enterprise", "main", "2026-12-31T04:05:33Z", "Generador QR para Android"),
    ("OmniRoute", "release/v3.8.54", "2026-12-29T13:39:38Z", "AI gateway MIT"),
    ("aprende-brasil", "main", "2026-12-31T04:02:09Z", "Alfabetización en portugués"),
    ("profile-lint", "main", "2026-12-31T04:05:29Z", "Lint de README de perfil"),
    ("omega-web", "main", "2026-12-31T04:05:06Z", "Mapa del universo Belentani"),
    ("ctg-psicologia-next", "main", "2026-12-31T04:03:36Z", "Web trilingüe cTg Psicología"),
    ("safe-exec", "main", "2026-12-31T04:05:37Z", "Prototipo de investigación"),
    ("ace-step-ui", "main", "2026-12-29T14:11:57Z", "Alternativa open source a Suno"),
    ("mimo_patch", "main", "2026-12-31T04:04:43Z", "Enrutador Sistema 1 en Python"),
    ("BELENTANI-JUDAS-ERA-FULLSTACK", "main", "2026-12-31T04:01:41Z", "Portada canon Judas Era"),
    ("skills-registry", "main", "2026-12-31T04:05:44Z", "Distribución global de skills CLI"),
    ("hbo-noir-icons", "main", "2026-12-31T04:04:08Z", "Pack de iconos noir"),
    ("entrenador-jorge-bcn", "main", "2026-12-31T04:03:51Z", "Web de servicios deportivos"),
    ("assurance-pvcu", "main", "2026-12-31T22:08:36Z", "Validación continua (10 proyectos)"),
    ("agent-linux", "main", "2026-12-31T04:02:06Z", "Entorno Ubuntu reproducible"),
    ("cuidar-conecta-marcia", "main", "2026-12-31T04:03:40Z", "Full-stack React + NestJS"),
    ("el-raco-nuevo", "main", "2026-12-31T04:03:47Z", "Web estática El Racó"),
    ("neural-git-tui", "main", "2026-12-31T04:04:55Z", "TUI de visualización Git"),
    ("ia-creativa-lab", "main", "2026-12-31T22:08:49Z", "24 proyectos de IA creativa"),
    ("premium-factory-api", "main", "2026-12-31T04:05:25Z", "Plantilla de servicio del ecosistema"),
    ("heyduck", "main", "2026-12-31T04:04:13Z", "Hub del universo DUCK"),
    ("belentani7", "main", "2026-12-31T04:02:56Z", "Profile README"),
    ("arte-que-veste", "main", "2026-12-31T04:02:13Z", "Moda autoral y arte vestible"),
]

# Registro histórico (RELATORIO GENERAL 31/12/2026, generado desde API real):
# 383 repos · 324 privados · 59 públicos · 44 GitHub Pages · 10 Vercel · 7,01 GB
REPOS_REGISTRO_HISTORICO = {
    "totales": 383, "privados": 324, "publicos": 59,
    "con_licencia_propietaria": 70, "licencias_permisivas_neutralizadas": "18/20",
    "github_pages": 44, "vercel_verificados": 10, "gb": 7.01,
    "grupos": {
        "01_COMERCIAL_CATAMARAN": ["costa-brava-refit", "bluesail3d-studio", "bluesail3d",
                                    "bluesail-costa-brava", "catamaran-costa-brava",
                                    "despedidas-costa-brava", "costa-brava-icons", "bluesails-phone"],
        "02_EDUCATIVA": ["ManosAbiertas", "open-school", "belentani-school-unificado",
                         "belentani-educacion-abierta", "lingua-aberta", "secure-t-enterprise",
                         "secure-t", "Cruzando-el-charco", "aprende-brasil",
                         "Belentani-Campus-Escritorio-7", "aula", "linguaforge-v2", "nemotron-tools",
                         "manos-abiertas-docs", "WILLIAMSCHOOL", "belentani-datos-abiertos",
                         "dict-academic-platform", "lingua-aberta-empresa", "linguaforge",
                         "manos_abiertas_course_modules", "manosabiertas-optimizacion-2"],
        "03_JUDAS_OMEGA_NOIACORE": [
            "DUCK-ZION-PREMIUM", "duck-zion-studio-os", "belentani-artista-unified",
            "belentani7.github.io", "BELENTANI-ENGINEERING", "belentani-omega-ultra",
            "noiacore-private", "belentani-omega-showcase", "judas-experience-web",
            "belentani-omega-immersive-portal", "belentani_omega-live", "duck-zion-studio",
            "belentani_omega-belentani7", "omega-web", "belentani-judas-experience", "ZionCity",
            "zion", "noiacore-art-lab", "Duck-Omega", "belentani-judas-web",
            "belentani-omega-singularity-v50", "BELENTANI-JUDAS-ERA-FULLSTACK",
            "belentani-omega-java-backend", "belentani-judas-evolved", "judas-evolved",
            "noiacore-lab-audited", "omega-max-duck", "belentani-Omega",
            "belentani-judas-era-omega", "belentani-omega-webgl",
            "belentani-the-judas-experience", "judas-access", "noiacore-labs",
            "noiacore-lab-consciousness", "noiacore-registry", "CODEX-OMEGA-SKILL",
            "DUCK-ZION-GITHUB", "belentani-judas-escape-mobile", "belentani-visual-engine-judas",
            "noiacore-model-guard", "the-judas-experience"],
        "04_JAVA": ["belentani-java-lite", "belentani-java-platform", "belentani-java-lab"],
        "90_PERSONAL_NO_DESPLEGAR": ["heyduck", "belentani.es", "audio-visualizer",
                                     "duck-producao-musical-conhecimento", "ace-step-ui",
                                     "belentani-webgl-engine", "pedro-belentani-blog",
                                     "pedro-belentani-blog-neural", "vibe-engine",
                                     "webcam-audio-visualizer", "belentani-canciones",
                                     "music-os-interface", "duck-lab-music-creator",
                                     "belentani-visual-engine", "firefly-studio-web"],
    },
    "no_censados_en_detalle": {"05_PLATAFORMA_Y_HERRAMIENTAS": 138, "06_RESTO": 147},
}

# ---------------------------------------------------------------- Drive
DRIVE_CARPETAS = [
    ("1vOnp17Beht-wBN23qKiTT4F9QUI-5DRc", "NOIACORE.COM · LAB — Release 1.0"),
    ("1hwP0ayfCQyBHOWDRdCVaYFenGhtK85Dz", "BELENTANI · flota 2027"),
    ("19Hx_t2ShkuqHtCg9o0_xvdVRrVfIwjix", "Belentani backup 2026-12-29"),
    ("1OCFr1R0ATjCZ7XoMEvpJbeZVd3dyTOIJ", "BELENTANI OMEGA AUDIOVISUAL · 2027"),
    ("1DSRJ2xtMm18ZIjW29Lt-yqoLIwBCnEOA", "BELENTANI · PLATAFORMA 2027"),
    ("1hmA0Ye2ez_-O68so1pC-fcrNnvsQ0D1c", "BELENTANI_RESCATE_2026-12-31"),
    ("1muJxbpfxOuZR7uoWTKvQa__EtCiKb2vf", "BELENTANI — Archivo maestro personal y social"),
    ("1O_xdUGpf0AZCg50iYxDERVmkwrXAC5zx", "Archive_2026"),
    ("1QjNGZNsJ_AlqKqjRUlCWvX9VVwkVbGHZ", "BELENTANI_PLATFORM_FINAL_2026-12-24"),
    ("1Q2dlyWWiFmW4A8kNUBtaw0yMgOLOfhV_", "BELENTANI GLOBAL RECONSTRUCTION 2027"),
    ("1iaav9OtmSnvi4AnC_vab0DghE_Bb8k8J", "BELENTANI · Auditoría de Drive y entrega · 2026-12-24"),
    ("112WTBRg02If_NmBADz8mRBA-ajPVxZJO", "BELENTANI_CONTEXTO_MAESTRO"),
    ("1LrqN3hXbyRJxyC0LpcgL3foA46GMFHLS", "Cubo"),
    ("18e6gVjopproS4JDNkhh1EE8xwoLnO_eF", "nuvora"),
    ("1mHLzUkzP3bwXRWBlFMEwF4aeyaI2ifPA", "BlueSails Fleet · entrega 1.0 (2026-12-22)"),
    ("1wISJbYDUmabqshcsb9__zoNyBLA5fMqC", "NUVORA"),
    ("1deZxlpadB_lZMe9qoEf7MyxLkIAAGFJU", "Manual de desarollo"),
    ("1AEGqpmLIxFfmOfIX7s7xG7I7egHzxwKG", "auditoria-unificada-2026-12"),
    ("1q6RXW99odZBQwIQUkXy11FP2YcjAZkeS", "NOIACORE"),
    ("1XiRVxz9b5oKajUeqOK6pUOWF8IHds8oY", "00 · INDICE Y RELATORIO"),
    ("18L_70o-IIPvB4G2cajX2ux6IEtLhSCcy", "01 · FLOTA 383 REPOSITORIOS"),
    ("1IN_yVoXG_KaHiThU2S10pTpGmR_YJu8T", "02 · DESPLIEGUES Y URLS"),
    ("10YziJyfxkAB7f1NS1fkgS34In_Fxulwh", "03 · SEGURIDAD Y LICENCIAS"),
    ("1sn-7QYJNjNprJsGO76F7O1hWIuJxP7LG", "04 · COMERCIAL CATAMARAN"),
    ("1_e7LoAvodzC8q9toZmyN3lxd32iFZLlN", "05 · EDUCATIVA"),
    ("1D5h_nSZvdOUsfmKwsnsb6YohXvzWdyUE", "06 · JUDAS OMEGA NOIACORE"),
    ("1Ji5heWXENeoEVHrKrYfFmpamKDv32Xim", "90 · PERSONAL NO DESPLEGAR"),
]

DRIVE_FICHEROS_CLAVE = [
    ("1mv1S4GnfMUlhObiYWk8gwTkh_GItslDY", "08_CHECKPOINT_FIX_ALL_2027-01-01.md", "checkpoint"),
    ("10XX-xRBgv99Rzs1hlTPPGMCQy7QgOW6y", "08_CHECKPOINT_CONTINUIDAD_2026-12-31.md", "checkpoint"),
    ("1AgZAOMOkIFx6W4oN1a3vI4pzd0IYCVr-", "07_CHECKPOINT_CONTINUIDAD_2026-12-30.md", "checkpoint"),
    ("1CZ57YnXST1QnOZk4ocPADIip6McW2Uc4", "00_LEEME.md", "contexto"),
    ("1EEWzbAAuck7igENvhtf1uVWYzQ9104V", "context.json", "contexto"),
    ("1m6vC9yTpZOnw5zr90rK6JS0IeFU3zJUP", "audit-490545a.json", "auditoria"),
    ("1vQF-SwE3T3axP57MFABcF1360fqtFh4F4r6chpmwJTo", "ENTREGA · NOIACORE LAB 1.0 · PUBLICADO (0132cf3) · v3", "entrega"),
    ("1Lmenl4uKx419hyfuQrTrx7eqvVirIcDND71Lu2XqdYU", "RELATORIO GENERAL · Plataforma BELENTANI 2027", "relatorio"),
    ("1UhMhVQ79xbqwnCOU8c0zXIOWlH4YV9uA", "SENIOR-CONTEXT.md", "contexto"),
    ("1ZYdrO0i9pj28mBJ5iOxOmtX80GCa6FKn", "BELENTANI_WORKSPACE_2026-12-29_MANIFEST.json", "manifiesto"),
    ("1bg4pPj2v6rLgP0Ov3NTO2grDrkiUpy1X", "INFORME.md", "informe"),
    ("1OZ0_7Cn0bLnZ3f0ZhE90KyrmoM94g8N_", "BELENTANI_drive_canonical.zip", "copia"),
    ("1CfIVvkd8KIEY8dixNTgRWA0TjXsJuGaQ", "belentani-backup-2026-12-29.md", "copia"),
]

WORKSPACE_SNAPSHOT = {
    "fecha": "2026-12-29", "ficheros": 74895, "bytes": 1973578497,
    "chunks": 28, "bytes_subidos": 1999137643,
    "verificacion": "28 ZIP con unzip -t OK + sha256 por archivo",
}

# ---------------------------------------------------------------- Linear
LINEAR_PROYECTOS = [
    ("2b4dd995-5cfd-4130-b386-c4fedbc241aa", "NOIACORE.COM · LAB", "backlog", 2, "onTrack", "2027-01-31"),
    ("c5773c27-27ed-449c-9720-4198ee312270", "BELENTANI · GALAXIA OMEGA", "backlog", 2, "onTrack", None),
    ("4c12357e-fcf6-43f9-800f-21f40a029ace", "UAPE-1.0 Auditoría y Evolución del Ecosistema", "backlog", 1, "onTrack", "2026-10-23"),
]

LINEAR_ISSUES = [
    ("BEL-32", "Archivo musical: metadatos solo con fuentes autorizadas", 4, "Backlog", "NOIACORE"),
    ("BEL-31", "Release: evidencia reproducible sin GitHub Actions", 3, "Backlog", "NOIACORE"),
    ("BEL-30", "Rendimiento real en GPU: habilitar 4K solo con medición", 4, "Backlog", "NOIACORE"),
    ("BEL-29", "Acoustic Intelligence: LUFS integrado con K-weighting real", 3, "Backlog", "NOIACORE"),
    ("BEL-28", "noiacore.com: destino, credenciales y verificación de la URL de producción", 1, "Backlog", "NOIACORE"),
    ("BEL-27", "Revisar y fusionar el PR #1 de la release 1.0", 2, "Backlog", "NOIACORE"),
    ("BEL-26", "Auditoría cruzada de conectores 2026-11-03 — 2 reparadas · hub preparado · 7 pendientes", 1, "In Progress", "UAPE"),
    ("BEL-25", "opendesign: canonical/og apuntan a opendesign.vercel.app (402 y dominio ajeno)", 2, "Done", "—"),
    ("BEL-24", "P0: 6+ secretos de Vercel marcados readable-secret (integraciones Marketplace)", 1, "Backlog", "UAPE"),
    ("BEL-23", "P2: tender-words-connect y abrazo-tender-words son el mismo repo desplegado 2 veces", 3, "Done", "UAPE"),
    ("BEL-22", "P1: judas-web-legacy en producción ERROR desde el 15-oct — sin tracking", 2, "Backlog", "UAPE"),
    ("BEL-21", "P1: cruzando-el-charco-legacy en producción ERROR (lint_or_type_error)", 2, "Backlog", "UAPE"),
    ("BEL-17", "CV-ai: build de producción roto + Vercel KV/Upstash Redis", 2, "In Progress", "UAPE"),
    ("BEL-16", "P2: UAPE ciclo 2 — 13 repos restantes + auditoría de sistemas IA + Dependabot", 3, "Backlog", "UAPE"),
    ("BEL-15", "P1: push de 44 ramas uape/* y abrir PRs (CI/seguridad reparada)", 2, "Backlog", "—"),
    ("BEL-14", "P0: rotar DeepSeek API key expuesta en historial de secure-t (commit 732eba5)", 1, "Backlog", "—"),
    ("BEL-13", "Pago único SEPE (socio cooperativa) — SOLO tras EPI firme", 2, "Backlog", "LEGAL"),
    ("BEL-12", "LEGAL — Seguimiento Expediente 148/2026 (conclusión + EPI)", 2, "Backlog", "LEGAL"),
    ("BEL-11", "Drive: evitar sincronizar .git y temporales de repos", 4, "Backlog", "—"),
    ("BEL-10", "Revisar y fusionar PRs pendientes de Dependabot (7+ repos)", 3, "Backlog", "—"),
    ("BEL-9", "open-school: eliminar artefacto ZIP commiteado y endurecer .gitignore (PR #16)", 3, "Backlog", "—"),
]

LINEAR_DOCS = [
    ("b2e8a3db-0d4f-4807-9083-557d2df4b4fa", "Belentani OS v3.0 — Registro Maestro, Servidor MCP y Arquitectura Unificada (2026-11-12)", "UAPE"),
]

# ---------------------------------------------------------------- Vercel
VERCEL_PROYECTOS = [
    ("prj_JNp6Y0qqzlXmW7VEbxtbga49Tydv", "belentani7.github.io", "github", "belentani7/belentani7.github.io", "main", "READY"),
    ("prj_C7Sc3ErcS1O5zT14z9WvageTXMaO", "rotalog", "github", "belentani7/rotalog", "main", "ERROR"),
    ("prj_1WNAebd66mbVgQnmNTzcXyyjgPgi", "webcam-audio-visualizer", "github", "belentani7/webcam-audio-visualizer", "main", "READY"),
    ("prj_yDVd7RxeQJmGKKCrXv14y82OAlI5", "neon", "github", "belentani7/neon", "main", "READY"),
    ("prj_5JFsJJwoVDy5QgnBeLGJONLQ0IFP", "belentani-barcelona", "cli", None, "main", "READY"),
    ("prj_u1Uka8Rc4VySZETUxFXLsa0JWZWg", "secure-t", "github", "belentani7/secure-t", "main", "ERROR"),
    ("prj_LMHobEKrR1vmea8WRqSrMV5qg9iu", "bluesails-phone", "github", "belentani7/bluesails-phone", "main", "ERROR"),
    ("prj_7kUVdVfvCD2BGtbBvIgRtBOz13wW", "bluesails-phone-release", "github", "belentani7/bluesails-phone", "main", "ERROR"),
    ("prj_HZBcJQjIEpujiqk0tuWbZAMAUQaU", "belentani-galactic-omniverse", "cli", None, "main", "ERROR"),
    ("prj_XX2zJYGxNi8d29oSx2LfS1oFM91Q", "noiacore-lab", "github", "belentani7/noiacore-site", "main", "READY"),
    ("prj_pV6ZX4s7YG6idsqZqRMlhQvmPejD", "belentani-universe", "cli", None, "main", "READY"),
]

VERCEL_ERRORES_PRODUCCION = [
    ("secure-t", "dpl_7M9ihkmLty6o1jKjQZnGeH3CyuET", "BUILD_UTILS_SPAWN_1",
     'Command "pnpm run build && node scripts/verify-bundle.mjs && pnpm run audit" exited with 1'),
    ("bluesails-phone", "dpl_6625cQDbXbLaXViT8wzeE7ohB2bD", "vercel.json",
     "buildCommand should NOT be longer than 256 characters"),
    ("bluesails-phone-release", "dpl_ALcQGrVfWq1BPz6SBmRhDyAe3Vze", "vercel.json",
     "buildCommand should NOT be longer than 256 characters"),
    ("belentanislide", "dpl_7tP3bfRFVWgHLxTVwMtv948AAKh6", None, None),
    ("rotalog", "dpl_B8iR1BxSveXZ9NgoZRLxBBVnNsVK", "missing_script",
     'Missing required "vercel-build" script in "package.json"'),
    ("belentani-galactic-omniverse", "dpl_Bk1ioe2oCoWUsTrY4uZHDf1rCFDp", "STATIC_BUILD_NO_OUT_DIR",
     'No Output Directory named "public" found after the Build completed'),
]

# ---------------------------------------------------------------- Supabase
SUPABASE_PROYECTOS = [
    {"ref": "byshrscplavjraqyrdwp", "nombre": "secure T", "region": "eu-west-1",
     "status": "ACTIVE_HEALTHY", "migraciones": ["fleet_core_schema", "fleet_seed_catalog_v2",
                                                "fleet_catamaran_request",
                                                "bluesail_studio_isolated_demo_booking",
                                                "bluesail_preview_temporary_demo_access"],
     "salud": "8/8 servicios healthy (realtime sin db conectada)"},
    {"ref": "icbtmypvpjrwjvmuiwgm", "nombre": "belentani7pedro's Project", "region": "eu-central-1",
     "status": "INACTIVE → restaurado 2027-01-01", "migraciones": [], "salud": "pendiente de restauración"},
]

# ---------------------------------------------------------------- Notion
NOTION = {
    "compartido_con_integracion": [
        ("data_source", "a07d7b1c-c930-8364-9113-07ea21165718", "People"),
        ("page", "800d7b1c-c930-833a-bc2f-01359e835cc2", "Belentani"),
    ],
    "diagnostico": "La integración solo ve la base de datos People y una página de persona. "
                   "No hay hub de auditoría ni registro de release en Notion.",
}

# ---------------------------------------------------------------- Auditoría NOIACORE
AUDITORIA_NOIACORE = {
    "proyecto": "NOIACORE.COM LAB", "release": "1.0.0",
    "sha": "490545a6e8c74dd961542553682112696604e555",
    "generated": "2026-12-31T11:56:12Z",
    "checks": 20, "fallos": 0, "pruebas": 97, "lineas": 7132,
    "dependencias": 0, "rutas": 14, "enlaces": 17,
    "contraste_peor_caso": "6.91:1",
    "publicado": "https://noiacore-lab.vercel.app",
    "dominio_propio": "noiacore.com (404 GitHub Pages; DNS en Cloudflare → pendiente)",
}

TAXONOMIA = [
    ("A", "Identidad y gobierno", "Marcas, separación matriz/división, licencias, CODEOWNERS"),
    ("B", "Repositorios y código", "Código fuente, ramas, canonicidad, duplicados"),
    ("C", "Despliegues y URL", "Vercel, GitHub Pages, DNS, canonicals, ERROR en producción"),
    ("D", "Datos y backend", "Supabase, migraciones, RLS, auth"),
    ("E", "Seguridad y secretos", "Claves expuestas, secretos legibles, CI, push protection"),
    ("F", "Calidad y pruebas", "Tests, lint, typecheck, accesibilidad, rendimiento medido"),
    ("G", "Contenido y documentación", "Drive, contextos maestros, checkpoints, duplicados de copia"),
    ("H", "Legal y personal", "Expediente 148/2026, SEPE, datos personales — separados, no se tocan"),
    ("I", "Experimentos y desactivados", "Restos, preview Legacy, CLI deployments huérfanos"),
]
