# Unified Motion Engine
Arabic-first modular motion graphics production engine.

## Architecture
- Motion Canvas: primary vector/explainer scene renderer.
- Remotion: optional composition and rendering adapter.
- HyperFrames: optional HTML/CSS/JS video renderer.
- Opus Motion Library: reusable motion catalogue.
- GSAP: optional animation utility.
- Manim: scientific and mathematical scenes.
- givemotion: optional agent-assisted authoring.
- Tabler, Lucide, Simple Icons: visual assets.
- MotionForge: quarantined until its audit and license review are complete.

The upstream repositories remain isolated in vendor/. This project integrates them through adapters instead of merging incompatible source trees.

## Pipeline
Project JSON -> narration timeline -> scene planner -> renderer adapters -> FFmpeg assembly -> MP4.

Default output: 1080x1920, 30fps, H.264/AAC.
Arabic text is preserved in Unicode. Subtitle timing comes from narration cues.
This is the integration foundation; renderer adapters are added and tested independently.
