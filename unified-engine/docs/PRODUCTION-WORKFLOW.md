# Production video workflow

The repository now has a production workflow at `.github/workflows/render-project.yml`.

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

When project files are pushed to `main` or `integration/unified-motion-engine`, the workflow finds each `projects/**/project.json`, renders it, and uploads MP4, SRT and validation report files as one GitHub Actions artifact.

## Manual production

In GitHub:
1. Open the repository's **Actions** tab.
2. Select **Render Production Video**.
3. Choose **Run workflow** and the branch containing your project.
4. Enter the project path, for example `projects/episode-001/project.json`.
5. Open the completed run and download its `production-videos` artifact.

A successful render produces:
- MP4 with H.264 video, AAC narration and Arabic captions burned into the frames.
- SRT sidecar with the same cue timings.
- JSON report with ffprobe-validated dimensions, fps, duration and stream codecs.

Do not put real voice recordings into the sample smoke-test fixture. Production output is created from the actual audio file referenced by each project's JSON.
