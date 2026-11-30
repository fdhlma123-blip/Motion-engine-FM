# Manim Community — preliminary audit

- Repository: https://github.com/ManimCommunity/manim
- Sources read: README.md, pyproject.toml and README license statement.
- Confidence: high for Python dependencies and MIT statement; medium for render performance.

## Findings
- Python animation engine for explanatory mathematics, maintained as Manim Community Edition (not the original 3Blue1Brown repository).
- pyproject.toml currently identifies version 0.22.1, Python >=3.11 and MIT license files. Dependencies include ManimPango, Cairo, NumPy, Pillow, ModernGL, SciPy and others.
- Best suited to mathematical/scientific vector diagrams and equations. It is a separate rendering system from HTML/GSAP and can add substantial installation/render overhead. CPU rendering paths exist, while OpenGL/ModernGL paths may rely on graphics capabilities.

## Decision
**Keep as optional isolated scientific renderer, not the default scene engine.** Use only when a scene genuinely needs mathematical transformations or equations; render transparent/solid-background clips and composite with FFmpeg if experiments prove practical.

## Risks / open checks
- Confirm Cairo vs OpenGL renderer choices and headless CPU runner setup.
- Test Arabic/RTL in Pango/Manim; do not assume Arabic text is shaped correctly in all renderers.
- Benchmark render time and binary dependencies on ubuntu-latest.
