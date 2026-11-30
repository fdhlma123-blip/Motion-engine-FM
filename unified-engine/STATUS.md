# Implementation status

## Implemented in this branch
- Versioned JSON project contract and validated narration/scene planner.
- Arabic Unicode NFC normalization that preserves diacritics, ZWJ and ZWNJ.
- Subtitle line wrapping helper and synchronized SRT generation.
- CLI for JSON render plans and Motion Canvas scaffold generation.
- Motion Canvas 3.17.2 project generator with one editable scene per planned scene, blank timeline-gap scenes, narration track reference, RTL document direction and Arabic text layout.
- Unit tests for planning, Arabic helpers and Motion Canvas scaffold output.
- GitHub Actions workflow for type checking, tests and sample-plan validation.
- Third-party license matrix and adapter integration documentation.

## Not implemented yet
- Actual frame rendering and MP4 export from the generated Motion Canvas project.
- Remotion, HyperFrames and Manim renderer adapters.
- Automated audio probing, word-level subtitle alignment and final FFmpeg mux/burn-in.
- End-to-end cloud render smoke test with a real narration audio file.

The Motion Canvas scaffold is an authoring-project generator, not yet a video renderer. The official Motion Canvas FFmpeg exporter is GPLv3 and is intentionally not bundled; see [docs/MOTION-CANVAS-ADAPTER.md](docs/MOTION-CANVAS-ADAPTER.md). A renderer will not be marked operational until a cloud smoke test exports and probes a real MP4.

The CI workflow is configured for pushes to this branch. Its completed result still needs verification in GitHub Actions.
