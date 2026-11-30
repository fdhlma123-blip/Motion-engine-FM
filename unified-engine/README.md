# Unified Motion Engine

Arabic-first modular motion graphics production engine.

## Architecture
- **Motion Canvas** is the first supported authoring-project scaffold adapter.
- **Remotion** and **HyperFrames** remain optional future renderer adapters.
- **Opus Motion Library** supplies reusable motion compositions and recipes.
- **GSAP** supplies timeline/easing utilities where appropriate.
- **Manim** handles specialist scientific and mathematical scenes.
- **givemotion** is an optional authoring assistant, not the render core.
- **Tabler, Lucide, Simple Icons** provide icon assets subject to their notices and trademark rules.
- **MotionForge** remains quarantined pending independent source, dependency and license review.

Upstream repositories remain isolated in `vendor/`. The unified engine uses stable project contracts and adapters rather than merging incompatible source trees.

## Pipeline
Project JSON -> narration cues -> scene planner -> renderer adapter -> FFmpeg mux -> MP4.

Default target: 1080x1920, 30fps, H.264/AAC. Arabic text is preserved in Unicode; generated Motion Canvas projects use RTL document direction and an Arabic-capable font family. Subtitle SRT timings are derived from narration cues.

## Current status
The project schema, planner, Arabic text helpers, CLI, tests and Motion Canvas scaffold generator are implemented. The scaffold produces editable scenes, visual motifs and synchronized SRT; adding `--with-ffmpeg-exporter` enables manual MP4 export through the editor (GPLv3). Automated headless cloud rendering and MP4 validation remain outstanding. See [STATUS.md](STATUS.md) and [docs/MOTION-CANVAS-ADAPTER.md](docs/MOTION-CANVAS-ADAPTER.md).

## Development
Requires Node.js 22.19 or newer.

```bash
npm install
npm run check
npm run scaffold -- examples/arabic-short.json ../generated/arabic-short --with-ffmpeg-exporter
```

The CI workflow uploads the generated project folders as downloadable artifacts (one standard scaffold and one with the optional exporter). See [docs/INTEGRATION.md](docs/INTEGRATION.md) for adapter boundaries and licensing notes.
