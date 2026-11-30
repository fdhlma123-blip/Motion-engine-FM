# Phase 0 — proposed architecture and decision table

**Status:** research-first proposal only. No engine source code or third-party code has been integrated. All recommendations remain subject to a runnable CPU-only proof-of-concept and legal review.

## Preliminary selection matrix

| Repository | Keep? | Integrate? | Vendor? | Dependency? | Reference only? | Reject? | Reason |
|---|---|---|---|---|---|---|---|
| HyperFrames | Yes | Benchmark / fallback renderer | No | Candidate | No | No | Strong HTML→MP4 engine, Apache-2.0; Node 22+, Chrome, FFmpeg; larger stack and telemetry opt-out required |
| GSAP | Hold | Not in core yet | No | Not yet | Yes | No | Excellent timeline, but current standard license has a restriction relevant to visual no-code animation builders; get written legal clearance or use native seekable Web Animations/CSS |
| Opus Motion Library | Yes | Selective independent motions only | Maybe, per-file audit | Maybe | Yes | No | Large MIT catalog; many components tied to Remotion/React/Three.js; select only portable modules |
| Motion Canvas | Yes | Not initially | No | No | Yes | No | MIT, strong scene system, but adds a competing timeline/render pipeline |
| MotionForge | No for now | No | No | No | Yes | No | README says source preview and incomplete audit/license clearance; private Next.js application dependencies |
| Manim Community | Yes | Optional science-only adapter | No | Optional Python extra | No | No | MIT, specialized math/diagram scenes; separate Python/Cairo/ModernGL toolchain |
| Remotion | Yes | No | No | No | Yes | No | Custom license, not MIT; free only for defined eligible users/entities; avoid as core dependency |
| Tabler Icons | Yes | UI icons if selected | Curated only | Yes | No | No | MIT SVG icon set; broad coverage |
| Lucide | Yes | UI icons if selected | Curated only | Yes | No | No | ISC, with Feather-derived MIT subset; lightweight consistent SVG icons |
| Simple Icons | Yes | Brand marks only | Curated only | Optional | No | No | CC0 artwork but trademark rights remain; read disclaimer per brand use |
| givemotion | Yes | Leading prototype candidate | No initially | Yes | No | No | MIT, Node 20+, zero npm runtime deps; local headless Chrome + FFmpeg; virtual-clock frame capture and CPU-capable chunk rendering |

## Proposed component choices

| Role | Proposed choice | Confidence |
|---|---|---|
| Core renderer | givemotion proof-of-concept; HyperFrames as benchmark/fallback | Medium |
| Animation/timeline | Native Web Animations API + CSS keyframes, driven by explicit frame time; revisit GSAP only after legal clearance | Medium |
| Motion library | Curated independent SVG/CSS patterns from Opus after per-file audit | Medium-low |
| Scene specification | Project-owned JSON Schema and scene compiler | High |
| UI icon library | Choose one: Lucide first, Tabler alternative after inventory coverage test | Medium |
| Brand icons | Simple Icons only with explicit trademark policy | High |
| Scientific renderer | Manim optional isolated renderer, not mandatory | Medium |
| 3D/effects | Avoid a dedicated 3D engine in v1; use SVG/CSS and restrained Canvas effects | Medium |
| Voice | Not selected in Phase 0; evaluate Piper and local alternatives in Phase 5 | Not assessed |
| Subtitle engine | Browser-rendered HTML captions with word-level timing; export SRT separately | Medium |
| Encoding | Pinned FFmpeg build | High |

## Why this architecture

1. One HTML/Chromium rendering path keeps Arabic shaping, mixed-direction text, SVG, CSS, typography and UI scenes in one place.
2. A project-owned JSON scene schema prevents the renderer from dictating the content model.
3. The timeline must be absolute-time seekable: rendering frame N computes the exact state at N/fps; no timers, unseeded randomness or playback-speed dependence.
4. Voice duration and word timestamps are authoritative; scene boundaries, cues and captions derive from them.
5. CPU-only baseline avoids WebGL-heavy dependencies and keeps GitHub Actions practical. GPU is an optional optimization, never a requirement.
6. The first release should use one renderer, one animation strategy and one icon family. Scientific rendering is an optional adapter only when needed.

## Stage-zero exit criteria

- [ ] Finish code-level review of selected renderers and their dependency trees.
- [ ] Read HyperFrames telemetry implementation and test explicit opt-out.
- [ ] Inspect givemotion worker/capture/runtime code and reproduce its benchmark on GitHub Actions.
- [ ] Obtain legal review of GSAP restrictions before any use in an authoring engine.
- [ ] Read Simple Icons DISCLAIMER.md and verify font files/individual assets.
- [ ] Run Arabic screenshots: diacritics, connected letters, punctuation, Arabic+English+digits, RTL alignment, subtitles.
- [ ] Only after approval: implement Core Engine.

## Important constraints

No paid APIs, API keys, secrets, cloud render services, paid model calls or SaaS are part of the architecture. GitHub Actions is the execution environment, not a media-generation API. A GitHub-hosted runner may have CPU-only resources; no GPU is assumed.
