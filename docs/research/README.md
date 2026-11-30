# Third-party research index (Phase 0)

These are preliminary source audits, not legal opinions or completed runtime benchmarks. Each report records what was actually read and what remains unverified.

| Project | Current recommendation | Report |
|---|---|---|
| HyperFrames | Keep as renderer benchmark / fallback | [hyperframes.md](hyperframes.md) |
| GSAP | Hold pending legal review; do not adopt in core | [gsap.md](gsap.md) |
| Opus Motion Library | Selective source/reference; avoid Remotion-bound runtime | [opus-motion-library.md](opus-motion-library.md) |
| Motion Canvas | Reference only initially | [motion-canvas.md](motion-canvas.md) |
| MotionForge | Do not integrate pending license/stability clearance | [motionforge.md](motionforge.md) |
| Manim Community | Optional isolated scientific renderer | [manim.md](manim.md) |
| Remotion | Reference only; custom license | [remotion.md](remotion.md) |
| Tabler Icons | Keep as UI icon candidate | [tabler-icons.md](tabler-icons.md) |
| Lucide | Keep as UI icon candidate; choose one library | [lucide.md](lucide.md) |
| Simple Icons | Optional brand marks with trademark policy | [simple-icons.md](simple-icons.md) |
| givemotion | Promote to core-renderer prototype candidate | [givemotion.md](givemotion.md) |

## Sources and confidence

- HyperFrames: README, package.json, LICENSE, engine/producer package docs and rendering/telemetry docs. Apache-2.0. Node >=22, pinned headless Chrome and FFmpeg. CPU-capable; deterministic Docker mode documents no GPU.
- GSAP: README and current official Standard No-Charge License. Commercial use is generally permitted, but license restricts use in no-code visual animation builders that compete with Webflow. This project could be near that boundary if it grows into a visual builder; written clearance is prudent.
- Opus: README and LICENSE. MIT; Node 20+, FFmpeg, Remotion/React 19/TS/Three.js ecosystem, and a direct storyboard path. Full source/dependency audit remains open.
- Motion Canvas: README, package.json and LICENSE. MIT TypeScript monorepo; FFmpeg exporter documented as relatively new.
- MotionForge: README and package.json. README explicitly calls it a source preview with manual audit/license clearance incomplete; package manifest describes a private Next.js app.
- Manim: README and pyproject.toml. MIT; Python >=3.11; Cairo/Pango/ModernGL and scientific stack.
- Remotion: README and current LICENSE.md. Custom source-available two-tier terms: free eligibility includes individuals and for-profit organizations with up to 3 employees; larger for-profit organizations need a company license.
- Tabler: README and LICENSE. MIT SVG icon collection.
- Lucide: README and LICENSE. ISC overall; a Feather-derived subset carries a separate MIT notice.
- Simple Icons: README and LICENSE.md. CC0 1.0 for icon project content; trademark and brand-use restrictions remain separate and DISCLAIMER.md must be read.
- givemotion: README, package.json and LICENSE. MIT; Node >=20; zero npm runtime dependencies; headless Chrome virtual-clock capture and FFmpeg chunk rendering. Performance numbers are upstream claims, not yet independently tested.

## Explicit non-claims

- No project has yet passed our own GitHub Actions CPU benchmark or Arabic/RTL screenshot suite.
- No voice engine comparison has been run; voice is a later phase and should not be inferred from these rendering audits.
- No source has been vendored. No external project code or assets have been copied into the engine.
