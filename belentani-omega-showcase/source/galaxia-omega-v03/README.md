# BELENTANI · GALAXIA OMEGA

A local-first interactive React/WebGL prototype for the project brief: **"una galaxia que se recorre"**.

## What is included

- React + TypeScript + Vite + React Three Fiber; no CDN assets or external fonts.
- A real WebGL galaxy whose branch count, spin, radius, density, chaos and point size are live-controlled.
- Four scroll-driven acts: Génesis → Traición → La Deuda → Redención.
- Persisted language / quality selection (ES, PT, EN, CA).
- Intel-UHD-conscious quality caps: 18k / 52k / 85k / 100k points.
- Manual click-and-drag camera orbit; auto-orbit; reduced-motion handling.
- Pentada integration, independent Ghost Signal puzzle, and OMEGA visual state.
- Synthesised Web Audio atmosphere; it starts only after the user enables sound.
- PNG capture and JSON-state export.
- Graceful 2D CSS fallback when WebGL2 is unavailable.

## Run locally

```bash
npm install
npm run dev
# open the URL Vite prints
npm run build
```

## Artistic / editorial boundaries

This prototype treats **Judas as a fictional, symbolic stage archetype**. It includes no private biographical data, third-party photography, audio recordings, or personal names beyond the public Pentada supplied in the brief. The audio layer is generated with Web Audio, not an uploaded song or a simulated vocal performance.

## Production handoff

This is a stable implementation base, not a direct overwrite of `belentani.es`. Before production integration: merge via a dedicated Git branch, map the five portal URLs to final routes, add approved media with licences/consent, conduct a device profile on the target Intel UHD 620, and deploy as a preview before promotion.

## v0.2 improvement pass

The current release adds an adaptive quality governor (including a no-downgrade-during-drag rule), a shader-driven sky dome, active bloom and grid controls, and an **Asset Dock**. The dock is deliberately browser-local: it lets a visitor audition authorised photos, music or voice files without uploading them to a third party or baking personal media into the source package.

See `CHANGELOG_v0.2.md` for the complete implementation detail.

## v0.3 award-readiness pass

The current visual direction was benchmarked against recent, relevant Awwwards/CSS Design Awards references before changes were made. The implementation now prioritises a clear first moment, editorial progression, optional advanced controls, one ownable visual artefact and an asynchronous renderer boundary rather than indiscriminate effects.

- Full benchmark: `AWARD_BENCHMARK_v0.3.md`
- Technical/product changelog: `CHANGELOG_v0.3.md`

This comparison is an internal design benchmark only. It is not an award submission or award claim.

## Reconstrucción de fuentes

Las siete fuentes TypeScript de src se recuperaron de los campos sourcesContent de los mapas index-wr7vAXN9.js.map y Galaxy-DIwddiBT.js.map de galaxia-omega/assets. Se conservó la hoja de estilos del proyecto. Los archivos compilados históricos permanecen intactos.

Con Node 22.12 o posterior, ejecuta npm ci y después npm run build. Para servir el resultado desde un subdirectorio, usa npm run build -- --base=./. El paquete incluye versiones fijadas en package-lock.json.
