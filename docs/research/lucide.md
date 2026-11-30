# Lucide — preliminary audit

- Repository: https://github.com/lucide-icons/lucide
- Sources read: README.md and LICENSE.
- Confidence: high for core license; medium for icon-by-icon provenance details.

## Findings
- Open-source SVG icon toolkit with packages for plain JS, React, Vue, Svelte and static SVG. Repository license is ISC.
- License file separately identifies a subset of icons derived from Feather and includes the MIT license for those icons. Lucide intentionally does not accept brand logos.
- SVG icons are lightweight, vector and suitable for browser rendering, with no GPU/API requirement.

## Decision
**Keep as alternative UI icon source; choose one UI icon library, not both Lucide and Tabler in the core.** Initial preference: Lucide if the project values a compact, consistent icon set; Tabler if broader coverage is more important. Make the final choice after testing the required icon inventory.

## Risks / open checks
- Preserve ISC and the Feather-derived MIT notice for any copied affected SVGs.
- Never use Lucide as a source for company logos; use Simple Icons under a separate trademark policy.
