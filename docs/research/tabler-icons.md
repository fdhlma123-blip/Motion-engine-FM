# Tabler Icons — preliminary audit

- Repository: https://github.com/tabler/tabler-icons
- Sources read: README.md and LICENSE.
- Confidence: high for license and SVG distribution.

## Findings
- Large collection of SVG icons, with official packages for raw SVG, sprites, webfonts and many frameworks.
- Repository license is MIT. SVGs are well suited to direct inclusion in HTML/SVG scenes and 1080x1920 rendering; no GPU or API required.

## Decision
**Keep as preferred UI icon source (dependency or curated asset package).** Import only the icons actually used, pin the version, and preserve MIT copyright/license notices when distributing copied SVG files.

## Risks / open checks
- Verify whether individual icon files have any additional attribution or exceptions.
- Prefer package dependency and tree-shaking; if vendoring SVG files, include the license and source/version manifest.
