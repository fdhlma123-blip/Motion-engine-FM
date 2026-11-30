# GSAP — corrected audit

Source inspected: current README.md and the official Standard No Charge License linked by the README.

GSAP is **not suspended from consideration**. Its current Standard No Charge license permits commercial use while restricting certain no-code visual animation-building tools that compete with Webflow.

Our intended product is a JSON-to-video production engine, not a general drag-and-drop visual animation editor. Therefore GSAP is an acceptable candidate for the animation layer. If the product later becomes a general visual no-code editor, stop and re-review the license boundary.

Important HyperFrames clarification: HyperFrames is framework-agnostic and can work with GSAP, Lottie, Three.js, CSS animations or other seekable web content. GSAP is a supported integration, not a required HyperFrames dependency.

Proposed use: use GSAP if the bake-off or later motion tests show measurable benefit over native CSS/Web Animations. Pin the exact version, keep it as a dependency, and document plugin terms before enabling plugins. Do not vendor GSAP source.
