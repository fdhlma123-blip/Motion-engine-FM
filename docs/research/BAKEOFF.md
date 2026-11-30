# Renderer Bake-off

## Status
Prepared, not executed. No render time, memory, Arabic screenshot score, determinism hash, or codec result is claimed here.

## Candidates
- HyperFrames
- givemotion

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
All fields remain **غير مقاس** until an actual GitHub Actions run completes. Record wall time, peak RSS, frame count, ffprobe codec/size/fps, SHA-256 of normalized frame sequence, Arabic reference image hashes, and cue timing.

## Decision rule
The winner must pass gates 1, 2 and 3. Among passers, choose the lower-complexity pipeline. The loser remains the fallback. If neither passes Arabic/RTL or determinism, stop and do not proceed to voice.
