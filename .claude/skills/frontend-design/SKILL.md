---
name: frontend-design
description: Visual design rules for the LedgerPilot site. Use when adding or restyling any section, component or product mockup so it stays consistent with the light design system.
---

# LedgerPilot frontend design

## System (source of truth: `src/styles/index.css` `@theme`)
- Canvas `#f9f9f9`, raised surfaces `#fff`, sunken wells `#f4f4f3`. Text `ink #262626`, secondary `muted #666` (AA on canvas). `subtle #9a9a9a` is decoration only, never body text.
- One accent: emerald. `accent #12a06e` for fills/dots/bars, `accent-ink #0b7a54` for text and buttons (passes AA on white). Amber = waiting for approval. Alert red = mismatch/anomaly. Do not introduce new hues.
- Depth comes from shadows, not borders: `shadow-card` (1px ring + soft drops) for cards, `shadow-frame` (adds a 10px canvas halo) for product frames only, `shadow-control` for buttons/inputs, `shadow-inset` for wells. Never stack a border and a ring on the same element.
- Radii by hierarchy: chip 6, control 10, panel 14, frame 20.
- Type: Geist Variable, weight 500 for headings with negative tracking (`text-display`, `text-h2`, `text-h3`). Geist Mono only for kickers, timestamps, tool names and IDs. Money always uses `.tnum`.

## Layout
- Every top-level section uses `<Section>` (top rule + cross markers on the page guide lines) and `<Container>` (max 1200px).
- Section openers use `<SectionHeading kicker title intro>`; left-aligned except the hero.
- Product mockups are built from real mock data in `src/data`, never lorem ipsum, and must be internally consistent with the demo scenarios.

## Avoid
- Dark full-bleed sections, purple gradients, glassmorphism, glow effects, emoji, stock photos.
- Decorative buttons. If it looks clickable it must work, or link to where it works.
- Identical card grids: vary spans (see Capabilities bento) or use split layouts.
- Claims that are not true: no customers, logos, certifications or integrations.

## Checklist before merging a visual change
1. Screenshot at 375 and 1440 (see `npm run test:e2e` overflow checks).
2. Text contrast >= 4.5:1; focus ring visible on every control.
3. No new color literals outside `index.css` except one-off rgba shadows.
