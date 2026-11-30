# Simple Icons — preliminary audit

- Repository: https://github.com/simple-icons/simple-icons
- Sources read: README.md and LICENSE.md.
- Confidence: high for CC0 file license; high that trademark rights remain a separate issue.

## Findings
- Large set of brand SVGs distributed through npm and direct SVG download. LICENSE.md applies CC0 1.0 Universal to the project work.
- README explicitly asks users to read DISCLAIMER.md. CC0 does not grant trademark endorsement rights or remove brand-owner rights in names/logos under trademark law.
- Technically suitable for SVG compositing and portrait scenes; no API/GPU requirement.

## Decision
**Keep optional, never use as a default decorative icon set.** Use only brand marks necessary to explain a named technology; maintain per-logo provenance and disclaimer/trademark rules. Prefer the package dependency; curated vendoring only with CC0 notice and trademark review.

## Risks / open checks
- Read DISCLAIMER.md and the current individual icon metadata/source before each new logo is approved.
- Avoid implying sponsorship, affiliation or endorsement; do not recolor or distort brand marks contrary to brand guidance.
