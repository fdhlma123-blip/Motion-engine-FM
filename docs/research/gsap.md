# GSAP — preliminary audit

- Repository: https://github.com/greensock/GSAP
- Sources read: README.md and current official Webflow/GSAP licensing references.
- Confidence: medium; exact legal terms and distribution rights require a dedicated license review.

## Findings
- Framework-agnostic JavaScript animation/tween and timeline engine; strong sequencing, easing, SVG/CSS/object animation and precise control. Suitable for browser-driven, deterministic frame seeking if every animation is seekable and avoids wall-clock timers.
- README now states the complete toolset is free, including formerly bonus plugins, following Webflow's acquisition. README links the standard license, not a conventional repository LICENSE file.
- GSAP can run in Node/browser environments and does not inherently require GPU. WebGL plugins/effects may use GPU, but core animation can be CPU-rendered by Chromium.

## Decision
**Keep as a candidate animation timeline dependency, not vendored yet.** Use core GSAP only in the first prototype. Do not enable plugins until their current individual licensing and npm distribution terms are recorded in LICENSE_POLICY.md.

## Risks / open checks
- Capture and archive the exact current standard license text and plugin terms at implementation time.
- Confirm whether redistribution/bundling inside our open-source engine is permitted under current terms.
- Benchmark deterministic seeks at exact frame times; no reliance on requestAnimationFrame wall-clock playback.
