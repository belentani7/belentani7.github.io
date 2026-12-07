# GALAXIA OMEGA v0.3 — award-readiness pass

## What changed

- Added **Transmission 013898**, a quiet-by-default, keyboard-dismissible entry portal with a clear initial action and optional sound activation.
- Made the interaction grammar visible: scroll to traverse, drag to orbit, and number keys to change acts.
- Added the reactive **OMEGA Beacon**: procedural core, orbital rings and five fragments whose palette, orientation and scale respond to narrative state.
- Transformed the act pages into a more editorial sequence: act metadata, symbolic phase labels and explicit continuation actions.
- Changed the Control Deck from a permanent visual obstruction into an optional inspector, closed by default.
- Added atlas portal labels and a public-destination notice.
- Added `onPointerCancel` handling to the Ghost hold interaction.
- Moved the WebGL renderer into an async route chunk and split React/renderer runtime chunks in Vite.

## Measured build result

```text
initial app shell:       22.29 kB / 8.74 kB gzip
react runtime:          237.58 kB / 74.79 kB gzip
async OMEGA renderer:   722.17 kB / 189.79 kB gzip
Galaxy feature module:    9.32 kB / 3.54 kB gzip
```

The Three/R3F renderer stays substantial by nature, but it no longer blocks the small application shell. No CDN, remote media, API secret, account system or production deployment was added.
