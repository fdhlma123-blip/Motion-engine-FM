# Third-party license and usage notes

This file records a preliminary review of the license metadata and notices present in the imported upstream snapshots. It is not legal advice. Re-check the exact files and upstream terms before distributing a combined binary or product.

| Component | Imported notice / metadata | Integration rule |
|---|---|---|
| Motion Canvas core and 2D | MIT in package metadata | Suitable as the first renderer candidate; preserve upstream notices. |
| Motion Canvas Vite plugin | MIT in package metadata | Optional development/build integration. |
| Motion Canvas FFmpeg exporter | GPLv3 in package metadata | Keep optional and isolated; do not bundle into the default core until distribution obligations are reviewed. |
| Manim Community | MIT in vendored LICENSE | Optional specialist renderer; preserve notice and review its Python dependency tree. |
| HyperFrames | Apache-2.0 in vendored LICENSE | Optional isolated adapter; preserve license and NOTICE requirements where applicable. |
| Opus Motion Library | MIT in vendored LICENSE | Reusable motion catalogue; preserve copyright/license notice. |
| givemotion | MIT in vendored LICENSE | Treat as an authoring integration, not a required runtime dependency. |
| Tabler Icons | MIT | Preserve copyright and license notice. |
| Lucide | ISC, with inherited Feather icons under MIT as stated in its license file | Preserve both license sections/notices. |
| Simple Icons | CC0 1.0 for icon artwork | CC0 does not grant trademark rights; read the upstream DISCLAIMER before using brand marks. |
| Remotion | Custom Free License / Company License in vendor/remotion/LICENSE.md | Not an MIT/Apache dependency. Check eligibility and the current license for the user's organization before enabling the adapter commercially. |
| GSAP | Standard "no charge" license URL in package metadata | Review the linked current terms; do not assume this is an OSI-approved permissive license. |
| MotionForge | MIT file exists in snapshot | Still quarantined pending source, dependency, provenance and security review. |

## Runtime policy

1. Keep upstream snapshots in `vendor/`; do not copy their source into the unified core.
2. Add dependencies only to the adapter that needs them.
3. Preserve each upstream LICENSE, NOTICE, copyright and attribution file.
4. Keep GPL/custom-license components opt-in and clearly documented.
5. Brand icons are artwork, not permission to imply endorsement or use a company's trademark without authorization.
6. Re-run this review when updating any upstream snapshot.
