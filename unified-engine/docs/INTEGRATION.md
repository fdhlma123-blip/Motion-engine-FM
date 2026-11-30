# Integration strategy

The engine owns the shared project schema, narration timeline, scene planning and output validation. Each upstream project stays isolated under vendor/.

| Project | Integration role |
|---|---|
| Motion Canvas | First authoring-project scaffold adapter; intended primary explanatory vector renderer |
| Remotion | Optional future composition and rendering adapter |
| HyperFrames | Optional HTML/CSS/JS video adapter |
| Opus Motion Library | Reusable motion catalogue |
| GSAP | Web animation utility |
| Manim | Scientific/math scenes |
| givemotion | Agent-assisted authoring |
| Tabler/Lucide/Simple Icons | SVG asset sources |
| MotionForge | Disabled pending audit/license clearance |

Do not install every upstream repository as one dependency. Install only the selected adapter in the cloud render environment.

## Current Motion Canvas path

The unified planner can generate a standalone Motion Canvas 3.17.2 project from the JSON contract:

```bash
cd unified-engine
npm install
npm run scaffold -- examples/arabic-short.json ../generated/my-video
cd ../generated/my-video
npm install
npm run dev
```

The generated project includes separate editable scenes, blank timeline-gap scenes, the narration reference and an SRT subtitle file based on the cue timestamps. Set resolution and FPS in Motion Canvas project settings to match the source JSON.

This is currently a project-scaffold adapter, not an automated headless MP4 renderer. The official Motion Canvas FFmpeg exporter is GPLv3 and can be enabled explicitly with `--with-ffmpeg-exporter`; it is not included by default. That opt-in provides manual MP4 export from the Motion Canvas editor. Automated cloud export, subtitle burn-in/mux and ffprobe validation remain future work; do not label the cloud renderer operational until an actual MP4 is generated and probed.

Arabic text must retain tashkeel and Unicode characters. The generated project uses an Arabic font-family preference and RTL document direction, but the rendering host must have a suitable Arabic font installed. Subtitle timing is derived from narration timestamps.

Preserve every upstream LICENSE, NOTICE and copyright header. Remotion and all other upstream terms must be checked before commercial deployment.
