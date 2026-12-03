# Integration plan

## Stable boundary
The unified project schema is the renderer-independent contract. The planner resolves narration cues into ordered, non-overlapping scene intervals. Adapters must accept a validated project plus planned scenes and return an explicit render result (file, duration, dimensions, fps, diagnostics).

## Adapter order
1. **Motion Canvas** — first authoring-project scaffold is implemented using the upstream 3.17.2 core/2D packages and Vite plugin. It generates scene-type vector motifs, narration references, timeline gaps and synchronized SRT. The official GPLv3 FFmpeg exporter is an explicit opt-in for manual export from the editor; it is not bundled by default.
2. **Remotion** — optional adapter for React compositions and the Opus Motion Library. The vendored version has a custom license; validate eligibility before enabling it.
3. **HyperFrames** — optional HTML/CSS/JS renderer, isolated behind the same adapter contract.
4. **Manim** — optional specialist adapter for equations and mathematical sequences.
5. **GSAP** — utility inside web-based adapters, subject to its standard license terms.
6. **givemotion** — optional authoring assistant; it must emit the unified project schema rather than bypassing the planner.

## Render contract
- Input: project JSON, resolved scene intervals, assets and narration audio.
- Output: rendered visual track plus machine-readable metadata.
- Manual export: Motion Canvas editor with optional GPLv3 FFmpeg exporter.
- Planned cloud path: headless render/export followed by system FFmpeg mux and ffprobe validation.
- RTL: preserve Unicode and diacritics; apply canvas text direction and Arabic shaping using a tested Arabic-capable font.
- Timing: use narration cues as the source of truth; scene durations include transitions without drifting from the narration timeline.

## Remaining work
The generated Motion Canvas project builds in CI. Automated headless MP4 rendering, subtitle burn-in/mux and end-to-end ffprobe validation are not yet implemented. Do not report cloud MP4 rendering as production-ready until a real sample MP4 is exported and probed.
