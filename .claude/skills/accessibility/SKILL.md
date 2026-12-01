---
name: accessibility
description: Accessibility requirements for LedgerPilot UI. Use for any new control, interactive mockup, animation or form.
---

# Accessibility

- Semantic structure: one `h1` (hero); each section has an `h2` referenced by `aria-labelledby` via `<Section labelledBy>`. Lists are `ul/ol`, tables have `caption`/`scope`.
- Controls are real `<button>`/`<a>`. Toggle-style selectors (workflow stages, scenarios, use cases) use `aria-pressed`; selectors that drive a panel also set `aria-controls`. Workflow stages support Arrow/Home/End keys.
- Live updates: the demo announces phase changes through an `sr-only` `aria-live="polite"` region; finished reports receive focus (`tabIndex=-1`) without scrolling.
- Status is never color-only: every status icon has an `sr-only` text label (`src/lib/status.ts`).
- Forms: visible `<label>`, `aria-invalid` + `aria-describedby` on errors, focus moves to the first invalid field, success uses `role="status"`.
- Mobile menu: `aria-expanded`/`aria-controls`, Escape closes and returns focus to the toggle, page scroll locked while open.
- Contrast: body text uses `ink`/`muted` (>= 4.5:1). `subtle` and `accent` (non-ink) are decoration only.
- Motion: respect `prefers-reduced-motion` — CSS block in `index.css`, `MotionConfig reducedMotion="user"`, demo runs instantly, workflow autoplay disabled.
- Verify: keyboard-only pass through the page, Lighthouse accessibility >= 95, Playwright role-based selectors (if a test cannot find it by role/label, neither can a screen reader).
