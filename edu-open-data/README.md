# edu-open-data · recuperación desde Drive

Este cambio recupera el contenido educativo de `edu-open-data.zip` de Google Drive, cuyo árbol coincide con el commit existente `94a1a8d7648dbb3485381cc58fcdf3f30d2a200b`.

- `portals/`: 12 packs de referencia históricos con HTML y JSON (más audio donde existía).
- `registry/`: registro histórico de 198 fuentes y metadatos de licencias declaradas.
- `index.html` y `fuentes.html`: navegación HTML creada para explorar el material sin instalar dependencias. Abrir con `python -m http.server` desde la raíz del repositorio.

**No se recuperan** scripts de publicación, limpieza y auditoría, informes internos ni copias de seguridad del ZIP. No se ejecutó ningún script descargado. La copia histórica no acredita disponibilidad ni permiso actual de redistribución de terceros: validar el enlace y la licencia con cada proveedor antes de usar un pack en producción. El informe `cobertura.md` del mismo respaldo registró respuestas 403/429 y otros fallos pese a un resumen que decía cero enlaces rotos.

El repositorio es privado. La recuperación no cambia visibilidad ni despliega páginas por sí sola.
