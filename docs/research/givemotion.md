# givemotion — verified audit

Files inspected: README.md, LICENSE, package.json, src/cli.js, src/api.js, src/runtime/runtime.js.

## Verified
- Exact LICENSE is MIT, copyright 2026 Leonardo Grigorio and contributors.
- package.json is version 0.1.7, MIT, Node >=20, with zero npm runtime dependencies.
- CLI exposes render, still, check, snapshot, review, inspect, audio, captions, words, analyze and bench.
- Runtime implements a virtual clock and replaces Date, performance.now, timers, requestAnimationFrame and Math.random with deterministic controls. This is strong source-level evidence for seekable deterministic frame state when a composition follows the runtime contract.
- CLI supports seed, fps, width, height, workers, capture, chrome and MP4 output.
- README requires Chrome and FFmpeg and documents local installation; no hosted account or API key is required by the documented local render path.

## Not proven yet
- Our GitHub Actions 1080x1920/30fps render time and peak RSS: **غير مقاس**.
- Arabic shaping, RTL, diacritics and mixed Arabic/English/digits: **غير مقاس**.
- Two clean-run byte-identical MP4 output: **غير مقاس**. Deterministic frame state is supported by source, but container bytes may still vary with encoder/build metadata.
- Full transitive license audit of Chrome, FFmpeg and bundled/generated assets: **غير مكتمل**.
- Published upstream CPU benchmark is upstream evidence, not our measurement.

## Decision
Keep as a bake-off candidate. Dependency-first; do not vendor source. Pin the exact release if selected.
