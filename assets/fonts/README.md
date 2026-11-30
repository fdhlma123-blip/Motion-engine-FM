# Bake-off fonts

The bake-off requires local fonts so browser rendering does not fetch Google Fonts during capture.

Required files:
- assets/fonts/NotoNaskhArabic[wght].ttf
- assets/fonts/Cairo[wght].ttf
- assets/fonts/Inter[opsz,wght].ttf

Upstream license metadata:
- Noto Naskh Arabic: Google Fonts `ofl/notonaskharabic`, OFL-1.1.
- Cairo: Google Fonts `ofl/cairo`, OFL-1.1.
- Inter: Google Fonts `ofl/inter`, OFL-1.1.

The CI preflight may materialize these exact upstream files into the workspace only if the vendored copies are absent. This is a temporary bootstrap measure; production must commit the binary font files and their original OFL license files under `assets/fonts/` and pin SHA-256 checksums.

