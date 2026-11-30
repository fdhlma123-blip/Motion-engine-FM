# HyperFrames — verified audit

Files inspected: root README.md, LICENSE, packages/engine/package.json, packages/engine/README.md, packages/producer/package.json, packages/producer/README.md.

## Verified
- Repository LICENSE is Apache-2.0.
- Engine version inspected is 0.10.2 and requires Node >=22.19.
- Producer documentation describes HTML-to-video using Chrome BeginFrame capture, FFmpeg encoding and audio mixing.
- Engine documentation explicitly says it is framework-agnostic and works with GSAP, Lottie, Three.js, CSS animations or content implementing the window.__hf seek protocol.
- **Correction:** HyperFrames does not appear to require GSAP as a core dependency. It supports GSAP as one possible animation framework.
- Producer requires Node >=22.19, FFmpeg and a pinned chrome-headless-shell.
- Authored canvas dimensions are configurable, so 1080x1920 is technically supported.

## Not proven yet
- GitHub Actions CPU-only render time and peak memory: **غير مقاس**.
- Arabic shaping/RTL/diacritics: **غير مقاس**.
- Exact telemetry behavior for the selected invocation: **غير مؤكد** until the relevant source/runtime is inspected.
- Full transitive license inventory: **غير مكتمل**.
- Byte-identical final MP4 across clean runs: **غير مقاس**.

## Decision
Keep as the second bake-off candidate. Use the producer/high-level API if adopted. Dependency-first; do not vendor.
