# Production video workflow

Production rendering is integrated into `.github/workflows/unified-engine-ci.yml`, so it works on the existing development branch without requiring a separate workflow to be merged first.

## One video = one project folder

Upload the project JSON and its narration audio together:

```text
projects/
  episode-001/
    project.json
    assets/
      voice.wav
```

In `project.json`:
- Use `"renderer": "browser"` on each scene.
- Set `narration.audioFile` to `assets/voice.wav`.
- Set `narration.durationMs` to the intended duration in milliseconds.
- Give every cue accurate `startMs` and `endMs` values from the narration.
- Set `output.file` to a relative MP4 path such as `out/episode-001.mp4`.

See `examples/browser-short.json` for the complete schema. The audio file must be uploaded into the same project folder; paths are resolved relative to `project.json`.

## Automatic production

When project files are pushed to `main` or `integration/unified-motion-engine`, the existing CI workflow detects every `projects/**/project.json`, renders each project, and uploads MP4, SRT and validation report files as one GitHub Actions artifact. The workflow is already active on the development branch.

## Manual production

In GitHub:
1. Open the repository's **Actions** tab.
2. Select **Unified Engine CI**.
3. Choose **Run workflow** on the branch containing the project.
4. Run it; all existing project folders are rendered.
5. Open the completed run and download its `production-videos` artifact.

A successful render produces:
- MP4 with H.264 video, AAC narration and Arabic captions burned into the frames.
- SRT sidecar with the same cue timings.
- JSON report with ffprobe-validated dimensions, fps, duration and stream codecs.

Do not put real voice recordings into the sample smoke-test fixture. Production output is created from the actual audio file referenced by each project's JSON.
