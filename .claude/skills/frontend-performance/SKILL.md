---
name: frontend-performance
description: Performance budget and techniques for this Vite + React site. Use when adding dependencies, animations, images, fonts or large components.
---

# Frontend performance

## Budget (measure with `npm run build` output and Lighthouse mobile)
- JS gzip total <= 150 KB (current: react ~66 KB, motion ~36 KB, app ~35 KB).
- CSS gzip <= 12 KB. Fonts: latin subsets only are requested by the browser via unicode-range.
- Lighthouse mobile targets: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 90+. Verify, never claim.

## Rules
- Motion: always `m` components inside the app-level `LazyMotion features={domAnimation} strict`. Never import `motion` (the full component) — `strict` will throw.
- Simple hovers/reveals use CSS transitions; scroll reveal uses the single shared IntersectionObserver in `useRevealOnScroll` (unobserves after first hit). No scroll listeners.
- Loops: only `setTimeout` chains driven by state (demo runner, workflow autoplay). No `requestAnimationFrame` loops, no `setInterval`.
- Animate only `transform` and `opacity` (bar widths are the exception: short, one-off transitions).
- Charts are hand-built SVG/CSS from `src/data/mock-business`. Do not add Recharts or another chart lib for fewer than ~3 complex charts.
- Images: SVG for marks; any raster goes through `public/` at its display size, WebP/AVIF preferred, with width/height set to avoid CLS.
- New dependency? Check its gzip cost (`npx vite build` diff) and justify it in the PR.

## Checks
`npm run build` and compare chunk sizes; run Lighthouse against `npx vite preview`.
