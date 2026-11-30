# HyperFrames — preliminary audit

- Repository: https://github.com/heygen-com/hyperframes
- Sources read: README.md, package.json, LICENSE, @hyperframes/engine README and producer README/docs.
- Confidence: high for license/runtime facts; medium for integration suitability; not yet benchmarked on our workflow.

## Findings
- Open-source framework is Apache-2.0. The monorepo uses Bun workspaces; current README requires Node >=22.19. Engine docs require Node >=22, FFmpeg and a pinned chrome-headless-shell.
- @hyperframes/engine uses Puppeteer/Chromium BeginFrame seeking and FFmpeg; Producer handles capture, encode and audio mixing. CPU rendering is possible; GPU is optional. Docker mode documents no GPU acceleration and is intended for deterministic CI.
- No API key is needed for local CLI rendering. Cloud rendering/auth, hosted AI models, Studio Pro features and provider services are out of scope.
- CLI telemetry exists; disable via HYPERFRAMES_NO_TELEMETRY=1 and DO_NOT_TRACK=1 (also CLI telemetry disable command). Make both explicit in CI and verify by source inspection.
- HTML/CSS/JS allows browser Arabic shaping through Chromium and installed fonts; actual RTL/diacritics output must be tested.
- Portrait dimensions are configurable in the capture API; 1080x1920 is technically supported, but performance must be measured.

## Decision
**Keep as leading renderer candidate; dependency, not vendored.** Prefer the Producer/CLI public API over internal Engine APIs. Use local rendering only; disable telemetry; pin package, Chrome and FFmpeg. Exclude Cloud, AI/model integrations and all paid features.

## Risks / open checks
- Read the exact package sub-licenses and transitive dependencies before lock-in.
- Benchmark 1080x1920, 30fps, 45–120s on GitHub ubuntu CPU runners.
- Verify browser Arabic font fallback, shaping, bidi mixed text and repeatable frame capture.
- Confirm telemetry is fully disabled for the chosen invocation.
