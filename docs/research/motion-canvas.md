# Motion Canvas — preliminary audit

- Repository: https://github.com/motion-canvas/motion-canvas
- Sources read: README.md, package.json and LICENSE.
- Confidence: high for MIT and TypeScript monorepo facts; medium for CI renderer fit.

## Findings
- MIT-licensed TypeScript/JavaScript animation framework with editor/plugin ecosystem and scene-based authoring.
- Monorepo workspaces include core, 2d, UI, player, Vite plugin, examples and docs. Video export is provided by @motion-canvas/ffmpeg; official docs call the exporter relatively new and note FFmpeg is installed with the exporter.
- Suitable for explanatory vector scenes, but adds a second scene/timeline model if paired with a separate HTML/GSAP renderer. Arabic layout still requires browser/font tests.

## Decision
**Reference only for now.** Do not merge into core until a specific Motion Canvas feature is shown to be materially better than browser SVG/GSAP. Revisit for standalone math/diagram scenes only.

## Risks / open checks
- Test its exporter on headless GitHub runners and portrait dimensions.
- Inspect packages/core and packages/2d APIs, font handling, frame-seeking determinism and dependency footprint.
