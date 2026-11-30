# Implementation status

## Implemented in this branch
- Versioned JSON project contract.
- Narration cue and scene planning with input validation.
- Arabic Unicode NFC normalization that preserves diacritics, ZWJ and ZWNJ.
- Subtitle line wrapping helper.
- CLI that emits a JSON render plan.
- Unit tests for the planner and Arabic text helpers.
- GitHub Actions workflow for type checking, tests and sample-plan validation.
- Third-party license and adapter integration notes.

## Not implemented yet
- Motion Canvas scene adapter and actual frame/video export.
- Remotion, HyperFrames and Manim renderer adapters.
- Audio probing, word-level subtitle alignment and final FFmpeg mux.
- End-to-end render smoke test with a real narration audio file.

A renderer is not operational until a cloud smoke test exports and probes a real sample MP4. The current CI workflow is configured to run on pushes to this branch; its completed result still needs to be checked in GitHub Actions.
