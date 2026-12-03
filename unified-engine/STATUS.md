# Implementation status

## Implemented in this branch
- Versioned JSON project contract and validated narration/scene planner.
- Arabic Unicode NFC normalization that preserves diacritics, ZWJ and ZWNJ; canvas text direction is explicitly RTL for Arabic.
- Subtitle line wrapping helper and synchronized SRT generation.
- CLI for JSON render plans, Motion Canvas scaffolding and headless browser MP4 rendering.
- Motion Canvas 3.17.2 project generator with editable scenes, scene-type vector motifs, blank timeline-gap scenes, narration track reference, SRT output and scene durations aligned to the narration timeline.
- Browser motion renderer with deterministic Chromium frame capture, animated vector motifs, Arabic RTL headings, cue-timed captions burned into frames, H.264/AAC MP4 output, narration-duration preflight and ffprobe validation.
- Explicit opt-in integration for the official Motion Canvas FFmpeg exporter (GPLv3), enabling manual MP4 export through the Motion Canvas editor.
- Generated-project TypeScript configuration and `?scene` module declarations, based on the upstream template.
- Unit tests for planning, overlap validation, Arabic helpers, generated scenes, subtitle timing and optional exporter configuration.
- GitHub Actions workflow for type checking, unit tests, both Motion Canvas scaffold builds, and a full browser-to-MP4 smoke render with synthetic narration; all outputs are uploaded as workflow artifacts.
- Production-render job integrated into the active CI workflow; it detects project folders after checkout and automatically renders projects pushed to the development or main branch. Manual workflow dispatch re-renders all existing projects.
- Third-party license matrix and adapter integration documentation.

## Still outstanding
- Validate a first production render using the user's real Arabic narration audio and review the finished visual/audio sync.
- Word-level subtitle animation and timing alignment beyond the provided cue-level timestamps.
- Remotion, HyperFrames and Manim renderer adapters.

The browser-render CI smoke test has generated and probed a real 1080x1920 H.264/AAC MP4 using a synthetic 12-second audio fixture. This proves the automated pipeline, but does not replace a production test with the user's actual narration. The Motion Canvas scaffold remains available for editing and optional manual export; its FFmpeg exporter is GPLv3 and intentionally opt-in.

The work is kept on `integration/unified-motion-engine` in draft PR #1; nothing has been merged into `main`.
