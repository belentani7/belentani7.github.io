

## Integración puntual del lote técnico 02 (21/11/2026)

- La tipografía del título de los actos se reduce en el breakpoint móvil a `clamp(2.5rem,14vw,5rem)`, evitando el desbordamiento observado a 320 y 390 px.
- La importación de `Galaxy` continúa siendo diferida, y ahora solo se monta cuando el visitante abandona el portal inicial (botón Entrar o tecla Escape). Mientras tanto se muestra el fondo ligero.
- Los archivos de `galaxia-omega/assets` se regeneran a partir de `source/galaxia-omega-v03` con `node scripts/sync-omega-gallery.mjs`; únicamente se reemplazan los antiguos bundles con hashes conocidos. Se conservan los demás recursos y ediciones históricas.
- Comprobaciones locales de esta integración: `npm run build` (desde el directorio fuente), `node --test scripts/verify-omega-lote02.test.mjs` y `node scripts/verify-static.cjs` (desde la raíz).

El informe del lote 02 describe una batería Playwright en otra copia local; esta integración ha reproducido las dos correcciones especificadas, **no** esos ocho escenarios de navegador ni un despliegue remoto.
