# Renderer Bake-off

## Status
Prepared for an actual GitHub Actions run. The previous run stopped at npm install because `givemotion@0.1.7` was not available from npm. No render measurement is carried over from that failed attempt.

## Package source audit

### givemotion
- npm package request: `givemotion@0.1.7`
- Result: **not installable from npm in the bake-off environment**; the previous workflow failed with `npm ERR! ETARGET No matching version found for givemotion@0.1.7`.
- Source used for the corrected bake-off: GitHub repository `givemotion/givemotion`
- Pinned commit: `39ebedfb175d6474eb1c3c9a20e4702460e895a0`
- Code read at that exact commit: `package.json` reports version `0.1.7`, MIT license, Node `>=20`.
- Install form: `npm install github:givemotion/givemotion#39ebedfb175d6474eb1c3c9a20e4702460e895a0`
- Moving branch references such as `main` are not used.

### HyperFrames
- npm package: `hyperframes`
- Requested/pinned version: `0.10.2`
- Current npm evidence: the package is published and npm lists version `0.10.2`; the CLI requires Node `>=22.19` and FFmpeg.
- Direct `@hyperframes/*` packages are not direct dependencies of this bake-off; the CLI resolves its internal packages. The workflow nevertheless records npm version queries for `@hyperframes/core`, `@hyperframes/engine`, and `@hyperframes/producer` for provenance.
- Current public npm evidence found during preparation: `@hyperframes/core` 0.9.107 on one npm page, while `@hyperframes/engine` and `@hyperframes/producer` expose 0.10.2 in their current package metadata. The authoritative values for this run are the exact `npm view ... version` outputs printed by GitHub Actions.

## Required npm registry evidence

The workflow prints the actual outputs of:
- `npm view givemotion versions --json`
- `npm view hyperframes versions --json`
- `npm view @hyperframes/core versions --json`
- `npm view @hyperframes/engine versions --json`
- `npm view @hyperframes/producer versions --json`

If a registry query returns an error, the workflow records the command, exit status, stdout and stderr rather than hiding it.

## Fixture
10 seconds, 1080x1920, 30 FPS. Two scenes with a transition. Arabic with diacritics, mixed English and digits, RTL captions, SVG icon, card, drawn line, counter and camera movement.

## Gates
1. GitHub Actions completes without secrets or paid services.
2. Arabic/RTL visual fixture passes reference comparison.
3. Two independent renders are byte-identical or produce identical frame hashes after documented normalization.
4. No missing/stalled frames.
5. Cue from timeline.json controls a visible motion event.
6. Dependency/license report is complete.
7. FFmpeg output is H.264 + AAC.

## Measurements
All render measurements remain **غير مقاس** until the corrected workflow actually runs. Record wall time, peak RSS, frame count, ffprobe codec/size/fps, SHA-256 of normalized frame sequence, Arabic reference image hashes, and cue timing.

## Version gate
After installation the workflow prints the installed package versions and fails explicitly if:
- givemotion package version is not `0.1.7`
- givemotion source is not the pinned GitHub commit
- HyperFrames CLI version is not `0.10.2`

## Decision rule
The winner must pass gates 1, 2 and 3. Among passers, choose the lower-complexity pipeline. The loser remains the fallback. If neither passes Arabic/RTL or determinism, stop and do not proceed to voice.
