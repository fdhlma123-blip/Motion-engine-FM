# Motion Canvas adapter

The adapter converts the validated, renderer-independent project plan into a standalone Motion Canvas 3.17.2 project scaffold.

## Generate

From the `unified-engine` directory:

```bash
npm install
npm run scaffold -- examples/arabic-short.json ../generated/arabic-short
cd ../generated/arabic-short
npm install
npm run dev
```

The generated project contains one scene per planned scene, explicit blank scenes for gaps in the narration timeline, the narration track reference, and a synchronized SRT subtitle file. Arabic cue strings are passed through unchanged after NFC normalization; the generated page uses RTL document direction and an Arabic-capable font family.

Set the generated Motion Canvas project's resolution and frame rate in its project settings to the values in the input JSON. The scaffold prints the requested values in its README.

## Export boundary

This adapter currently generates and type-checks the Motion Canvas authoring project; it does not claim to render an MP4. The upstream Motion Canvas FFmpeg exporter package is GPLv3, while Motion Canvas core and 2D packages are MIT. It is intentionally not installed or bundled by this adapter. A deployment that chooses that exporter must review and satisfy its license obligations. The SRT can be burned into or muxed with the exported video in a separate FFmpeg post-processing stage.

## Known limits

- Subtitle cue times are emitted exactly to SRT milliseconds, but text is not yet animated word-by-word inside the scene.
- Font availability depends on the rendering host; install or bundle a licensed Arabic font such as Noto Sans Arabic.
- The generated preview requires Node.js 22+, network access for npm dependencies, and a Motion Canvas-compatible browser.
- A successful scaffold build is not an end-to-end MP4 render test.
