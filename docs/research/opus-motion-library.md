# Opus Motion Library — preliminary audit

- Repository: https://github.com/GovinduSasanka/opus-motion-library
- Sources read: README.md, LICENSE and current GitHub project overview.
- Confidence: high for README/license claims; medium for component-level reuse until individual files are reviewed.

## Findings
- README describes 616 parameterized motions, 97 transitions, 148 styles and 33 recipes, with JSON props and portrait format support. Code is MIT; Node 20+ and FFmpeg required.
- Stack is Remotion 4, React 19, TypeScript, SVG and Three.js / React Three Fiber; optional Python for Qwen3-TTS, Whisper and librosa. Its direct storyboard path includes voice, word alignment, beat timing, captions and rendering.
- It can export clips for plain HTML and other platforms; library is not simply a lightweight standalone preset pack. Some pathways depend on Remotion.

## Decision
**Keep as a source of design patterns and selectively reusable MIT components; do not adopt the whole runtime yet.** Prefer reviewing individual pure-function SVG/CSS/Canvas motions and porting only selected original components after checking their own headers and dependencies. Avoid Remotion-bound modules until license eligibility is confirmed.

## Risks / open checks
- Inspect package.json, props-schema.json, transitions.json, THIRD_PARTY_NOTICES.md, CLI direct renderer and source family directories.
- Identify which motions are independent of Remotion/React and which bring Three.js or other heavy dependencies.
- Verify all sub-assets, fonts, example images and generated sample-film assets have compatible rights.
