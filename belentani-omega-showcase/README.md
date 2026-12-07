# Belentani Omega Showcase — Museu Técnico & Galeria de Versões (`belentani-omega-showcase`)

> **Português:** Arquivo arqueológico e comparativo das dez edições navegáveis do universo **BELENTANI / OMEGA**, preservando código-fonte editável (`source/galaxia-omega-v03`), builds históricos imutáveis e o **Open Studio v2.1** recuperado com integridade SHA-256.
>
> **Español:** Galería navegable de las diez versiones verificadas del ecosistema web de **Pedro Marcos Santos Belentani**, combinando memoria artística y trazabilidad de ingeniería.

## Arquitetura do Arquivo / Mapa de Edições

```mermaid
flowchart TD
  Hub["index.html · Galeria Comparativa Principal"]
  Hub --> G03["galaxia-omega/ · React + TypeScript + Three.js v0.3"]
  Hub --> RS["recovered-studio/ · Open Studio v2.1 (87.9 KB · Zero-Server)"]
  Hub --> IP["immersive-portal/ · Portal 3D"]
  Hub --> OL["omega-live/ & omega-live-baseline/ · Edições Ao Vivo"]
  Hub --> NV["nexus-void-mirror/ · Edição Nexus"]
  Hub --> UF["unificado/ · Edição Unificada"]
  Hub --> OO["omega-online/ & omega-template/ · Templates Canónicos"]
  Hub --> MK["mockups/ · Maquetas Visuais"]
  Src["source/galaxia-omega-v03/ · Fonte Editável Vite + R3F"] -. "npm run build" .-> G03
```

## Destinos Verificados (`10/10 PASS`)

| Diretório | Natureza | Estado Técnico |
|---|---|---|
| `galaxia-omega/` | Build compilado React + TypeScript + Three.js/R3F v0.3 | 63 módulos verificados · SHA-256 documentado |
| `recovered-studio/` | Open Studio v2.1 local-first (sem conta nem servidor) | `87.903` bytes íntegros (`DRIVE_RECOVERY.md`) |
| `immersive-portal/` | Portal espacial 3D | Congelado para comparação histórica |
| `omega-live/` · `omega-live-baseline/` | Versões de palco e linha base | CSS/JS restaurados a partir da origem OMEGA |
| `nexus-void-mirror/` · `unificado/` | Variantes experimentais Nexus & Unificado | Navegáveis a partir do índice raiz |
| `omega-online/` · `omega-template/` · `mockups/` | Modelos e estudos visuais | Preservados sem mutação destrutiva |

## Verificação e Desenvolvimento (3 Comandos)

```powershell
# 1. Verificar os 10 destinos da galeria, assets compilados e fonte editável
node scripts/verify-static.cjs

# 2. Verificar integridade do Open Studio v2.1 recuperado
node scripts/verify-drive-studio.cjs

# 3. Servir localmente para inspeção visual
python -m http.server 8090
```

## Proveniência e Privacidade

- **Fonte `galaxia-omega-v03`:** `BELENTANI_GALAXIA_OMEGA_SOURCE_v0.3.0`, SHA-256 `41528b320a3886d54ca9d54af5437f2381c662308a138261f3251b3076407594`.
- **Privacidade:** Zero credenciais, zero stems privados e zero telemetria externa; o *Asset Dock* opera exclusivamente no navegador do utilizador.
- **Contacto Canónico:** [belentani7studio@proton.com](mailto:belentani7studio@proton.com) · GitHub [@belentani7](https://github.com/belentani7)

## Licença

MIT (código de infraestrutura e motores) / © Pedro Marcos Santos Belentani (obra audiovisual e editorial).
