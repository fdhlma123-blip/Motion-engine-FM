# givemotion — preliminary audit

- Repository: https://github.com/givemotion/givemotion
- Sources read: README.md, package.json, LICENSE, upstream project research/architecture summary.
- Confidence: high for declared MIT license, runtime and documented render pipeline; medium for benchmark claims (upstream-reported, not independently reproduced).

## Findings
- MIT-licensed, independent project. Current package.json read: version 0.1.7, Node >=20, zero npm runtime dependencies. README describes one-file HTML/CSS/JS authoring, local Chrome and FFmpeg rendering, no account, no cloud service and no usage telemetry.
- Pipeline: local server/runtime -> headless Chrome with virtual clock and deterministic frame capture -> FFmpeg workers encode short chunks -> concat and audio mix. It supports word-timed captions or SRT input, portrait shorts, camera paths, charts, shapes, particles and UI demos.
- README reports a CPU-only Linux cloud test at 1080p/30fps/300 frames on a 2-CPU machine. This is an upstream benchmark, not our own result. README also notes heavy 3D/filter pages can be slow without GPU.
- No voice engine built in; documented workflow can consume externally generated voice and word timestamps. Chrome and FFmpeg have separate licenses and are installed separately. Bundled fonts are stated to be OFL and listed in THIRD_PARTY_NOTICES.
- Strong fit for no-API, CPU-only GitHub Actions; unlike HyperFrames, no cloud service or account is required by the documented local renderer.

## Decision
**Promote to leading core-renderer candidate for a small proof-of-concept; keep HyperFrames as the comparison candidate.** Use givemotion as a dependency initially (MIT), not a source-copy, unless the prototype proves its API insufficient. Do not assume its upstream benchmark or deterministic guarantees without reproducing them in our workflow.

## Risks / open checks
- Inspect src/runtime, CLI renderer, worker pool, caption parser and bundled fonts before adopting.
- Reproduce its CPU benchmark on GitHub Actions at 1080x1920/30fps and 45–120 seconds.
- Verify Arabic shaping, RTL, mixed Latin/Arabic and diacritics with local OFL fonts.
- Validate all third-party notices and any generated/packaged browser artifacts.
