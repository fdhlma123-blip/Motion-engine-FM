# Remotion — preliminary audit

- Repository: https://github.com/remotion-dev/remotion
- Sources read: README.md and current LICENSE.md.
- Confidence: high for the current license text read; medium for technical comparison.

## Findings
- React-based programmatic video framework with extensive docs, player, rendering APIs and ecosystem.
- Current LICENSE.md is a custom two-tier license, not MIT. Individuals, nonprofits and for-profit organizations with up to 3 employees qualify for free use; larger for-profit organizations need a Company License. The free grant allows commercial video creation but prohibits copying/modifying Remotion to sell, rent, license, relicense or sublicense a derivative of Remotion.
- Technically suitable for portrait video and CI rendering, but licensing is incompatible with assuming unrestricted redistribution in an open-source engine.

## Decision
**Reference only. Do not include in core dependencies or vendor.** Opus Motion Library's Remotion-specific parts inherit this integration risk even though Opus itself declares MIT; evaluate non-Remotion exports separately.

## Risks / open checks
- Re-check LICENSE.md and license FAQ before any future use; rules can change between major versions.
- Confirm all optional rendering and cloud paths are excluded from our no-service architecture.
