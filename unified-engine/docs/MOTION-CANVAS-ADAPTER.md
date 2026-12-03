# Motion Canvas adapter

The adapter converts the validated, renderer-independent project plan into a standalone Motion Canvas 3.17.2 project.

## Generate a preview project

From the `unified-engine` directory:

```bash
npm install
npm run scaffold -- examples/arabic-short.json ../generated/arabic-short
cd ../generated/arabic-short
npm install
npm run dev
```

The generated project contains one scene per planned scene, explicit blank scenes for gaps in the narration timeline, the narration track reference, and a synchronized SRT subtitle file. Scene visuals vary by type: diagram nodes, timeline markers, comparison panels, a stat accent, or title/outro accents. Scene animation time is deducted from the wait period so each generated scene stays aligned to its cue interval. Arabic cue strings are passed through unchanged after NFC normalization; both the document and Motion Canvas canvas text use RTL direction.

## Enable MP4 export (optional)

The official Motion Canvas FFmpeg exporter is GPLv3. It is not installed by default. To explicitly opt into it:

```bash
cd unified-engine
npm run scaffold -- examples/arabic-short.json ../generated/arabic-short --with-ffmpeg-exporter
cd ../generated/arabic-short
npm install
npm run dev
```

Open the Motion Canvas editor's Export panel and choose the FFmpeg video exporter. The generated Vite exporter uses the output directory and base filename from `output.file` in the project JSON (the sample uses `out/arabic-short-001.mp4`). Review the exporter GPLv3 terms before redistributing the generated project, build environment or exporter-based tooling. The unified engine core and Motion Canvas core/2D packages remain separate from this optional exporter.

Set the generated Motion Canvas project's resolution and frame rate in project settings to match the input JSON (for example, 1080x1920 at 30 fps). Install or bundle a licensed Arabic font such as Noto Sans Arabic on the rendering host.


## Burn in the synchronized subtitles

The generated SRT is cue-synchronized but is not burned into the Motion Canvas export automatically. If your FFmpeg build includes the `subtitles` filter (libass), install a font with Arabic glyphs such as Noto Sans Arabic and run this from the generated project directory:

```bash
ffmpeg -i out/arabic-short-001.mp4 -vf "subtitles=subtitles.srt" -c:v libx264 -crf 20 -preset veryfast -c:a copy out/arabic-short-001-subtitled.mp4
```

Change the input/output paths to match `output.file` in your JSON. This is a separate post-processing step; the CI build does not yet execute it.

## Export boundary and known limits

The adapter generates a Motion Canvas project and can optionally enable its official interactive FFmpeg exporter. It does not yet provide a fully automated headless GitHub Actions render or an end-to-end MP4 smoke test.

Subtitle cue times are emitted exactly to SRT milliseconds, but subtitles are not yet animated word-by-word inside the scenes. The SRT can be burned into or muxed with the exported video as a separate post-processing step. Font availability depends on the rendering host.
