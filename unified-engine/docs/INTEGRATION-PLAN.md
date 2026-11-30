# Integration plan

## Stable boundary
The unified project schema is the renderer-independent contract. The planner resolves narration cues into ordered scene intervals. Adapters must accept a validated project plus planned scenes and return an explicit render result (file, duration, dimensions, fps, diagnostics).

## Adapter order
1. **Motion Canvas** — primary target for 2D vector explainers and voice-over synchronization. Implement as a separate package using the upstream 3.17.2 core/2d packages. Use the Vite plugin for project bundling. Keep the GPLv3 FFmpeg exporter optional; use system FFmpeg in the cloud workflow for final muxing.
2. **Remotion** — optional adapter for React compositions and the Opus Motion Library. The vendored version has a custom license; validate eligibility before enabling it.
3. **HyperFrames** — optional HTML/CSS/JS renderer, isolated behind the same adapter contract.
4. **Manim** — optional specialist adapter for equations and mathematical sequences.
5. **GSAP** — utility inside web-based adapters, subject to its standard license terms.
6. **givemotion** — optional authoring assistant; it must emit the unified project schema rather than bypassing the planner.

## Render contract
- Input: project JSON, resolved scene intervals, assets and narration audio.
- Output: rendered silent/visual track plus machine-readable metadata.
- Final mux: system FFmpeg combines visual track, narration and cue-timed subtitles.
- RTL: preserve Unicode and diacritics; apply bidi and Arabic shaping in the renderer using a tested Arabic-capable font.
- Timing: use narration cues as the source of truth; never estimate subtitle times from character counts.

## Current limitation
The planner and schema exist, but no adapter currently produces a video. Do not report an MP4 render as supported until a cloud smoke test exports and probes a real sample.
