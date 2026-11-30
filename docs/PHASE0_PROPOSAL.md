# Phase 0 — corrected decision table

The bake-off, not documentation alone, decides the renderer.

| Repository | Keep | Integrate | Vendor | Dependency | Reference only | Reject |
|---|---|---|---|---|---|---|
| HyperFrames | Yes | Bake-off candidate | No | Candidate | No | No |
| givemotion | Yes | Bake-off candidate | No | Candidate | No | No |
| GSAP | Yes | Candidate animation layer | No | Candidate | No | No |
| Opus Motion Library | Yes | Selective components after per-file audit | No initially | Maybe | Yes | No |
| Motion Canvas | Yes | Not initially | No | No | Yes | No |
| MotionForge | No | No | No | No | Yes | No |
| Manim Community | Yes | Optional science adapter | No | Optional | No | No |
| Remotion | Yes | No | No | No | Yes | No |
| Tabler Icons | Yes | Candidate | No initially | Yes | No | No |
| Lucide | Yes | Candidate | No initially | Yes | No | No |
| Simple Icons | Yes | Brand marks only | Curated only | Optional | No | No |

## Current renderer hypothesis

HyperFrames and givemotion are both candidates. No final winner has been selected.

## GSAP

GSAP remains eligible for the animation layer. HyperFrames does not require GSAP; its engine is framework-agnostic. The intended JSON-to-video pipeline is within the current GSAP use case as presently understood. A future conversion into a general visual no-code editor requires license review.

## Exit criteria
- [x] Confirm Phase 0 files on main.
- [x] Re-read givemotion LICENSE/package.json/source.
- [x] Correct HyperFrames/GSAP relationship.
- [ ] Execute CPU-only bake-off.
- [ ] Complete transitive license inventory for the selected renderer.
- [ ] Execute Arabic/RTL screenshot suite.
- [ ] Select the core renderer only after gates pass.
