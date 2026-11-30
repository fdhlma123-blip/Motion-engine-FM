# Unified Motion Engine

Arabic-first modular motion graphics production engine.

## Architecture
- **Motion Canvas** is the planned primary vector/explainer renderer.
- **Remotion** and **HyperFrames** are optional renderer adapters.
- **Opus Motion Library** supplies reusable motion compositions and recipes.
- **GSAP** supplies timeline/easing utilities where appropriate.
- **Manim** handles specialist scientific and mathematical scenes.
- **givemotion** is an optional authoring assistant, not the render core.
- **Tabler, Lucide, Simple Icons** provide icon assets subject to their notices and trademark rules.
- **MotionForge** remains quarantined pending independent source, dependency and license review.

Upstream repositories remain isolated in `vendor/`. The unified engine uses stable project contracts and adapters rather than merging incompatible source trees.

## Pipeline
Project JSON -> narration cues -> scene planner -> renderer adapter -> FFmpeg mux -> MP4.

Default target: 1080x1920, 30fps, H.264/AAC. Arabic text is preserved in Unicode; renderer adapters must provide proper RTL shaping and bidi layout. Subtitle cues are derived from the narration timeline.

## Current status
The project schema, planner, Arabic text helpers, CLI and initial automated tests are implemented. The Motion Canvas adapter and end-to-end video export are not yet implemented; see [STATUS.md](STATUS.md).

## Development
Requires Node.js 22.19 or newer.

```bash
npm install
npm run check
```

See [docs/INTEGRATION.md](docs/INTEGRATION.md) for adapter boundaries and licensing notes.
