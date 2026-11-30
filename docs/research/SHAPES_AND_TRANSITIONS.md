# Shapes and transitions catalog

Implementation rule: CSS/SVG/Web Animations first. No Three.js in v1 unless a concrete scene proves true 3D is required and its exact license/dependency tree is approved.

## 2D components
circle, rounded-card, badge, progress-ring, progress-bar, draw-line, arrow, dashed-line, bezier, node-network, dot-grid, signal-wave, bar-chart, line-chart, donut, area-chart, gauge, phone, app-window, terminal, notification, code-panel, particles, ripple, speech-bubble.

## 2.5D/3D
CSS perspective/transform and layered SVG for rotating phone, card depth, stacked layers, simplified globe, server racks and parallax star fields. All randomness must be seeded.

## Transitions
fade, slide-left, slide-right, slide-up, slide-down, wipe, push, zoom-through, iris, split, mask-reveal, match-cut, morph, flip, cube-rotate, card-stack, depth-zoom, glitch, pixelate, light-sweep, shockwave.

## Rules
Default duration 0.3–0.6s. Do not repeat the same transition on adjacent scenes. RTL-aware horizontal defaults enter from right and leave to left. Glitch/shockwave are reserved for exceptional events.

Each component accepts theme, start, duration, seed, motion and semantic data. It must render deterministically at an absolute timeline time and have a smoke test with a settled frame and an in-motion frame.
