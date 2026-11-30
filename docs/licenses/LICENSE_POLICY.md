# License policy — draft for Phase 0

**Status:** preliminary policy. This is not legal advice. No third-party code has been vendored in Phase 0. Before release, reconcile this file against exact versions and complete license texts of every dependency, font, icon, audio asset and bundled binary.

## General rules

1. Prefer pinned dependencies over copying source files.
2. Never infer a license from a README badge alone; inspect the exact LICENSE file and package metadata for the selected release.
3. For copied files, keep copyright notices and license text in THIRD_PARTY_NOTICES.md and record source URL, version/commit, file path, license, attribution and modifications in an asset manifest.
4. Do not treat an open-source code license as permission to use a trademark, logo, portrait, dataset, voice or third-party content.
5. Block unknown, conflicting, non-commercial-only or unclear licenses in CI until reviewed.

## License classes

| License | Commercial use | Attribution / notice | Policy |
|---|---|---|---|
| MIT | Generally permitted | Preserve copyright and license text | Allowed as dependency or vendor after exact-file review |
| Apache-2.0 | Generally permitted; includes patent grant | Include license, preserve notices, mark modifications; include NOTICE if supplied | Allowed as dependency or vendor after notice review |
| CC0 1.0 | Copyright/database rights waived to extent possible | Attribution not required by CC0, but record provenance internally | Allowed for the covered work only; does not grant trademark/privacy/publicity rights |
| SIL OFL 1.1 | Permits use, embedding, modification and redistribution subject to OFL | Include OFL text and Reserved Font Name conditions if applicable | Arabic fonts only after checking the exact font release and files |
| ISC | Generally permitted | Preserve copyright and permission notice | Allowed as dependency; preserve any upstream third-party notices |
| Custom / source-available | Depends on exact grant and restrictions | Follow exact terms | No adoption until written review confirms our use case |

## Project-specific decisions

### Remotion

Current upstream LICENSE.md is a custom two-tier license, not MIT. Free eligibility includes individuals, non-profits and for-profit organizations with up to three employees; larger for-profit organizations require a Company License. Free use permits commercial video creation but prohibits copying/modifying Remotion code to sell, rent, license, relicense or sublicense a derivative of Remotion. Therefore Remotion is reference-only and excluded from the core until eligibility and redistribution are separately reviewed.

### GSAP

The current official Standard No Charge GSAP License permits commercial use for websites, web applications and digital interfaces, but restricts use in tools that allow users to build visual animations without code and compete with Webflow's visual animation-building capabilities. Since this repository's JSON scene authoring may approach a no-code animation builder depending on product scope, GSAP is on hold pending written clarification. Do not bundle core or plugins until approved. Record the exact license version/effective date and all plugin terms.

### HyperFrames

Apache-2.0 applies to upstream code, subject to package-level third-party dependencies and notices. Only local open-source rendering features are in scope. No paid Pro features, cloud rendering, model services or HeyGen APIs. Telemetry must be explicitly disabled and verified.

### Icons and brand marks

- Tabler: MIT; preserve notices for vendored SVGs.
- Lucide: ISC overall; the license file includes a separate MIT notice for Feather-derived icons. Preserve both notices where applicable.
- Simple Icons: CC0 covers project artwork as specified by its license; it does not grant rights to use a brand mark as an endorsement or override trademark rules. Read the upstream DISCLAIMER.md and maintain a per-logo record.
- No brand logo may imply sponsorship, partnership or endorsement. Use brand marks only when editorially relevant and do not distort them.

### Fonts

Only exact font files with verified SIL OFL 1.1 licenses may be bundled. Candidate families include Noto Naskh Arabic, Cairo, Tajawal, Amiri and IBM Plex Arabic, but no family is approved until the exact upstream repository/release, license text, copyright and Reserved Font Name rules are recorded. Keep OFL text with font files.

### Music and sound effects

Default to procedurally generated effects using FFmpeg or original code. External audio must be CC0 or carry a license explicitly permitting commercial use, modification and redistribution in rendered video. Record the source URL, creator, exact license/version, attribution text and any restrictions. No unclear or non-commercial audio.

### Generated assets

Procedural SVG/CSS/Canvas graphics created by our own code may be used subject to dependency licenses. AI-generated media must not be assumed rights-cleared automatically; record the generation source/tool, terms applicable at creation time, and any input asset rights. Avoid external model APIs in production.

## CI enforcement

Every dependency and asset must have a machine-readable record containing: name, version_or_commit, source, license, license_file, commercial_use, attribution_required, redistribution_allowed, modified, approved_by, and notes. CI must fail for missing license records, disallowed licenses, missing notices or unapproved brand marks.

## Pending before production

- Verify every exact pinned dependency and transitive dependency license.
- Obtain written review/clarification for GSAP if considered.
- Read Simple Icons DISCLAIMER.md and record the exact brand-logo policy.
- Verify exact OFL licenses for each bundled Arabic font.
- Generate THIRD_PARTY_NOTICES.md from the pinned dependency and asset manifest, including full required license texts.
- Review Chrome/Chromium, FFmpeg, Piper models and any voice model licenses separately.
