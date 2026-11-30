# Implementation status

## Implemented in this branch
- Versioned JSON project contract and validated narration/scene planner.
- Arabic Unicode NFC normalization that preserves diacritics, ZWJ and ZWNJ; canvas text direction is explicitly RTL for Arabic.
- Subtitle line wrapping helper and synchronized SRT generation.
- CLI for JSON render plans and Motion Canvas scaffold generation.
- Motion Canvas 3.17.2 project generator with editable scenes, scene-type vector motifs, blank timeline-gap scenes, narration track reference, SRT output and scene durations aligned to the narration timeline.
- Explicit opt-in integration for the official Motion Canvas FFmpeg exporter (GPLv3), enabling manual MP4 export through the Motion Canvas editor.
- Generated-project TypeScript configuration and `?scene` module declarations, based on the upstream template.
- Unit tests for planning, overlap validation, Arabic helpers, generated scenes, subtitle timing and optional exporter configuration.
- GitHub Actions workflow for type checking, tests and build smoke tests for the default and optional-exporter Motion Canvas projects; generated projects are uploaded as downloadable workflow artifacts.
- Third-party license matrix and adapter integration documentation.

## Still outstanding
- Automated headless MP4 rendering from GitHub Actions and an end-to-end ffprobe validation of the output.
- Automated burning/muxing of the generated SRT after video export.
- Word-level subtitle animation and timing alignment beyond the provided cue-level timestamps.
- Remotion, HyperFrames and Manim renderer adapters.

The Motion Canvas scaffold can be opened in its editor and exported manually when generated with `--with-ffmpeg-exporter`. The exporter is GPLv3 and is intentionally opt-in. The scaffold build CI job validates the generated project source, but it is not a video render test. Do not mark the cloud renderer production-ready until a real MP4 is generated and probed.

The work is kept on `integration/unified-motion-engine` in draft PR #1; nothing has been merged into `main`.
