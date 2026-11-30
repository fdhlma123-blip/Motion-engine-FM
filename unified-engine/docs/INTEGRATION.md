# Integration strategy

The engine owns the shared project schema, narration timeline, scene planning and output validation. Each upstream project stays isolated under vendor/.

| Project | Integration role |
|---|---|
| Motion Canvas | Primary explanatory vector renderer |
| Remotion | Composition and rendering adapter |
| HyperFrames | HTML/CSS/JS video adapter |
| Opus Motion Library | Reusable motion catalogue |
| GSAP | Web animation utility |
| Manim | Scientific/math scenes |
| givemotion | Agent-assisted authoring |
| Tabler/Lucide/Simple Icons | SVG asset sources |
| MotionForge | Disabled pending audit/license clearance |

Do not install every upstream repository as one dependency. Install only the selected adapter in the cloud render environment.

Arabic text must retain tashkeel and Unicode characters. Subtitle timing is derived from narration timestamps. FFmpeg performs final audio/video assembly.

Preserve every upstream LICENSE, NOTICE and copyright header. Remotion and all other upstream terms must be checked before commercial deployment.
