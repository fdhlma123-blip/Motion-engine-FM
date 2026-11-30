# Renderer bake-off

The fixed fixture is a 10-second 1080x1920 30fps composition for HyperFrames 0.10.2 and givemotion 0.1.7.

The fixture is renderer-neutral. It tests Arabic with diacritics, mixed English/digits, RTL subtitles, SVG, card, line drawing, counter, camera motion and a scene change. timeline.json contains the required word cue.

The workflow uses no secrets and no paid API. It generates test audio locally with espeak-ng. The render adapters must bind the cue to a visible network event; if a renderer cannot do this without renderer-specific authoring, record the complexity penalty.

A successful workflow is not final production approval. Arabic screenshot comparison, deterministic hashes and transitive dependency/license audit remain gates.
