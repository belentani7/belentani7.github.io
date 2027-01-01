# GOBIERNO — Belentani · gobernanza única del ecosistema

> Documento canónico. Fecha de corte: **2027-01-01**.
> Criterios: una sola acción por hallazgo, sin duplicados. Lo Done/MERGED no se re-ejecuta; se cita como base. Lo legal y personal se aparta y no se automatiza.
> Motivo: el plan consolidado (28 hallazgos, 10 P0) identificó que la separación matriz/división no estaba aplicada al lanzamiento, que 70/383 repos declaran licencia propietaria y que `main` carecía de una compuerta de go/no-go. Este doc fija las reglas.

## 1 · Definiciones (matriz / división)

BELENTANI aglutina tres caras que **no comparten responsabilidad**. Cada una tiene un responsable y un límite:

| Cara | ¿Qué es | ¿Quién responde | Límite |
|---|---|---|---|
| **Marca (BELENTANI)** | Identidad, música, publicación artística, relación con el público. | Belentani (propietario de la marca) | No responde por infraestructura ni ingeniería. |
| **Obra** | Cada lanzamiento, canción, obra protegida por derechos de autor. | Belentani / editora responsable | No se redistribuye ni se mixa con código sin autorización explícita. |
| **Servicio (OMEGA CORE / NOIACORE)** | Ingeniería: código, despliegues, APIs, backend, CI/CD. | Ingeniería del ecosistema (repos canónicos) | No ejecuta ni asume responsabilidades legales de la marca ni de la obra. |

**Regla de separación:** un repo, un despliegue o un fichero belongs a **una sola** de las tres caras. Si un proyecto abarca más de una, se separa en módulos con identidad propia antes de liberarse o desplegarse. El ecosistema público visible (GitHub `belentani7`, Vercel, Pages) queda bajo **Servicio**; la marca y la obra se referencian pero no se mezclan en la misma unidad técnica.

## 2 · Criterio de licencias (libre vs protegido)

De 383 repos censados: **70 declaran licencia propietaria** y **18 de 20 licencias permisivas están neutralizadas**. Sin un criterio único, cualquier `push to main` mezcla código libre con protegido.

**Criterio único de liberación:**

1. **Código propio de Servicio** (herramientas, scripts, CI, despliegues) → se libera en licencia **permisiva** (MIT, a menos que la ficha del repo declare otra). Licencia neutralizada = no liberación: se cataloga y se deja en la rama de protegido.
2. **Obra (música, assets artísticos, prompts creativos)** → **siempre protegido**. No se libera como código libre, ni se redistribuye, sin permiso explícito del propietario.
3. **Material de terceros / material con copyright ajeno** → **siempre protegido**. No se mezcla con código propio en el mismo repo.
4. **Datos personales, chats, credenciales, expedientes** → fuera del repositorio público. No se versionan, no se documentan más allá de lo necesario.

**Acción concreta:** cada repo debe declarar su licencia en el `LICENSE` y, si es protegido, en `LICENSES.md`. Un repo sin licencia declarada **no se libera** y queda en la rama de protegido hasta que se resuelva. El push a `main` para un repo de Servicio requiere que su licencia esté declarada y sea permisiva.

## 3 · Compuerta go / no-go para `main`

Hay **2.230 ramas y 383 repos**. El criterio de qué sube a `main` debe estar automatizado. Esta es la compuerta mínima que todo repo canónico debe cumplir antes de liberar:

### 3.1 · Antes de push (rama + PR)

- [ ] Rama protegida en `main`: **no force-push**, **requerido: CI status**, **requerido: aprobación de code owner** (`@belentani7`).
- [ ] Labels de PR obligatorios: `go/no-go` → `go` solo cuando todos los checks están verdes.
- [ ] Lista de verificación de merge en la PR template (`CONTRIBUTING.md` ya la exige).
- [ ] Licencia declarada y permisiva (si es repo de Servicio).

### 3.2 · CI obligatorio en `main` (regla de bloqueo)

Un push a `main` **bloquea** si falla cualquiera de estas comprobaciones (ya implementadas en `.github/workflows/ci.yml` del repo canónico):

- **Pruebas**: `node --test tests/*.test.mjs` (regresión).
- **Artefacto público**: `node scripts/build-pages.mjs` construye solo el conteúdo público.
- **Sin credenciales trackeadas**: `.env`, `*.pem`, `*.p12`, `id_rsa`, `*.npmrc`, `*.netrc`.
- **Sin patrones de credenciales**: `sk-ant-…`, `AIza…`, `ghp_…`, `AKIA…`, `GOCSPX-…`, `xox…`, llaves privadas en PEM.
- **Límite de tamaño**: mínimo 3000 líneas de código y 3000 líneas de HTML (workflow `source-size`).
- **Vértice**: gitleaks/secret-scanning (`.gitleaks.toml`) + secret scanning / push protection en GitHub.

### 3.3 · No-go explícito

Un push **no pasa** la compuerta si:

- Detecta un secreto o credencial (push protection lo bloquea).
- El artefacto de build público incluye material protegido (obra, datos personales).
- La licencia es indeterminada o protegida en un repo de Servicio.
- Faltan los checks de CI o no hay aprobación del code owner.

## 4 · Responsabilidad y registro

- **Code owners**: definidos en `CODEOWNERS`. `*`, `.github/**` y `SECURITY.md` exigen revisión de `@belentani7`.
- **Go/no-go**: el responsable de cada repo marca `go` solo tras los checks; un `no-go` se archiva en el PR, no se pierde.
- **Registro**: el estado de la compuerta por repo se refleja en `docs/HANDOFF.md` y en las issue Linear (BEL). Lo legal y personal (Expediente 148/2026, SEPE) **no se automatiza**: se gestiona fuera del flujo de código.

## 5 · Relación con el plan consolidado

| Hallazgo | Acción aquí | Estado |
|---|---|---|
| A-01 · separación matriz/división | Sección 1 (definiciones) + secciones 2 y 4 | Documentado. Aplicación a cada repo = rama protegida + PR. |
| A-02 · licencias 70 propietaria / 18 neutralizadas | Sección 2 (criterio único) | Documentado. Declaración por repo = pendiente de aplicar en cada repo. |
| A-03 · `main` sin go/no-go | Sección 3 (compuerta) | Documentado. Implementado en CI del repo canónico; se extiende a los repos canónicos. |

> Notas: lo Done/MERGED no se re-ejecuta. Las claves expuestas (DeepSeek, secretos Vercel) y el DNS de `noiacore.com` son rotación/configuración **humana**, no se automatiza aquí. Ver `docs/consolidado-2027-01-01/PLAN-CONSOLIDADO.md` para el detalle completo.
