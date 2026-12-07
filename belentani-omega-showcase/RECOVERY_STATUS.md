# Omega Showcase verification - 2026-11-21

- Original gallery: 8 historical snapshots, plus GALAXIA OMEGA and Open Studio v2.1 from Drive.
- Automated tests `node scripts/verify-static.cjs` and `node scripts/verify-drive-studio.cjs` passed. Links to all 10 gallery destinations and compiled Galaxia/Nexus relative assets exist.
- Open Studio original SHA-256 verified; its self-contained JavaScript parses; individual controls have not been browser-tested.
- Restored 15 missing CSS/JavaScript files from path-matched OMEGA lineage; changed 6 absolute build URLs to local relative URLs.
- Whole archive scan: 42 HTML documents, 469 internal link/asset references checked. 247 references still unresolved, mainly old snapshot media, subpages, and legacy files; see the private analysis report in workspace/archives/inventory.
- Existing historical versions are **not fully restored or deployment-verified**. Do not claim 100% completeness.
