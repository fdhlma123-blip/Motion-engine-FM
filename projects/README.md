# Production projects

Create one directory per video. Upload the real narration audio and a project JSON together.

Example:

```text
projects/
  episode-001/
    project.json
    assets/
      voice.wav
```

Use the schema in `unified-engine/examples/browser-short.json` as a starting point. Set every scene to `"renderer": "browser"`, point `narration.audioFile` to the audio file relative to `project.json`, and choose an output such as `out/episode-001.mp4`.

Pushing a project folder to the development branch or main automatically starts the Unified Engine CI workflow's production-render job. The resulting MP4, SRT and ffprobe report are available in the run's production-videos artifact.
