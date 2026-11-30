# Headless browser renderer

The browser renderer is the first automated MP4 path. It renders the validated project timeline into a fixed-size Chromium page, captures deterministic frames with cue-timed Arabic subtitles drawn directly in Chromium, streams those frames to FFmpeg, muxes narration audio, and validates the final MP4 with ffprobe.

## Requirements

- Node.js 22.19+
- Chromium installed through Playwright
- An Arabic-capable font; CI uses Noto Sans Arabic from the Noto font packages

Install dependencies:

```bash
npm install
npx playwright install chromium
```

On Ubuntu/Debian, install FFmpeg and fonts:

```bash
sudo apt-get install ffmpeg fonts-noto-core fonts-noto-extra
fc-cache -f
```

## Project setup

Set each scene's renderer to `browser`. The narration file and output file are relative to the directory containing the project JSON:

```json
{
  "narration": {"audioFile": "assets/voice.wav", "durationMs": 12000},
  "scenes": [
    {"id":"intro","title":"البداية","cueIds":["a"],"visual":"title","renderer":"browser"}
  ],
  "output": {"file":"out/episode-001.mp4"}
}
```

The project must include a real narration audio file at the declared path. Set `durationMs` to the intended video duration and ensure the cue timings align with the narration. Subtitles are painted in Chromium at their cue start/end times, while the matching SRT is also saved as a sidecar. Before rendering, FFprobe checks that the narration contains an audio stream and that its duration matches the project duration within one second. A short difference is padded or trimmed; a larger mismatch fails early so the final video does not silently cut off speech or contain a long blank tail.

## Render

From the repository's `unified-engine` directory:

```bash
npm run render -- examples/browser-short.json
```

For the sample above, the renderer writes:

- `out/episode-001.mp4` — H.264 video with AAC narration and burned-in subtitles drawn by Chromium
- `out/episode-001.srt` — source subtitle file, cue-synchronized to narration
- `out/episode-001.report.json` — ffprobe metadata and validation result

The output report is written only after ffprobe confirms the expected dimensions, frame rate, duration, and both audio/video streams. A failed render exits non-zero.

## Visual language

The current browser renderer supports title, diagram, stat, timeline, comparison and outro scene motifs. It is a clean motion-explainer template with animated scene entrances, Arabic RTL headings, a dark technical background, vector diagrams and subtitles at the lower safe area. It is intentionally renderer-independent from the Motion Canvas editor scaffold.

## CI smoke test

The GitHub Actions workflow creates a temporary 12-second silent audio fixture, renders the Arabic sample, checks the MP4 with ffprobe, and uploads the MP4, SRT and JSON report. This validates the production pipeline mechanically; the fixture is not a substitute for the user's real narration or editorial review.
