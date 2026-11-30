# Implementation status

This branch contains the first planning-core foundation.

## Implemented
- Versioned JSON project contract.
- Narration cue and scene planning.
- Arabic Unicode normalization and subtitle line helpers.
- CLI plan output.

## Not implemented yet
- Motion Canvas scene adapter and render/export pipeline.
- Remotion, HyperFrames, Manim, and other renderer adapters.
- Audio probing, word-level subtitle alignment, and final FFmpeg muxing.
- Automated test suite and CI validation.

A renderer must not be advertised as operational until an end-to-end sample renders successfully in CI.
