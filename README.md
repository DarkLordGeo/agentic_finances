# LedgerPilot: business operations agent (concept site)

A marketing and product-demonstration website for **LedgerPilot** (provisional name), a concept AI operations agent for small and medium-sized businesses. The agent is designed to plan and coordinate procurement, invoice matching, expense review and tax-document preparation, and to stop for human approval before anything consequential.

**Live site:** https://darklordgeo.github.io/agentic_finances/

> This is a concept. No AI backend, integrations, customers or certifications exist. Every company, person and number on the site is fictional, and the interactive demo runs a scripted simulation in the browser.

## Features

| Area | What it does | Status |
| --- | --- | --- |
| Hero agent console | Scripted run of a 500-chair purchase: understanding, plan, tool calls, recommendation, pending approval | Simulated |
| Workflow explorer | Seven stages (Understand → Report) with a custom visual per stage, autoplay walkthrough on desktop, keyboard navigation | Built |
| Interactive demo | Four scenarios (chairs, expenses, invoices, tax package). Interpretation, plan, tool calls, artifact, working **Approve / Decline**, verification, report | Simulated |
| Capabilities | Eight capabilities, each with a UI fragment, a benefit and an honest status tag | Built |
| Dashboard preview | KPIs, animated spend chart, approvals, invoice status, procurement, activity, supplier table. Figures match the scenarios | Built |
| Architecture | Orchestrator → specialists → tools → approval → verification → audit, each marked concept/planned/simulated | Built |
| Security, use cases, about | Design principles, five business types, a "what is real" status list | Built |
| Early-access form | Client-side validation and a clearly labelled demo confirmation. Nothing is sent | Demo only |

## Tech stack

- React 19, TypeScript 6 (strict, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`), Vite 8
- Tailwind CSS 4 with design tokens in `@theme` (`src/styles/index.css`)
- Motion for React 14 (`LazyMotion` + `m`, `domAnimation` features only) for user-triggered transitions; CSS for everything else
- Lucide React icons, self-hosted Geist / Geist Mono variable fonts
- Playwright for end-to-end tests, ESLint 10 + typescript-eslint, GitHub Actions + GitHub Pages

Deliberately not used: **shadcn/ui** and **Recharts**. The site needs a handful of buttons, toggles and two simple charts; hand-built primitives (`src/components/shared/ui.tsx`) and SVG/CSS charts avoid Radix and ~100 KB of chart code. React Router is not used because the site is a single page.

## Project structure

```
src/
  app/App.tsx                 page composition
  components/
    navigation/  hero/  workflow/  agent-demo/  capabilities/
    dashboard/  architecture/  security/  use-cases/  cta/  layout/  shared/
  data/
    scenarios/                deterministic demo scenarios (fictional)
    mock-business/            dashboard data, consistent with scenarios
    content.ts                workflow stages, capabilities, architecture, security, use cases
  hooks/                      useAgentRun (run state machine), useInViewOnce, useRevealOnScroll
  lib/                        brand.ts (name, URLs, nav), runModel, format, status, earlyAccess
  styles/index.css            design tokens
  types/
tests/site.spec.ts            Playwright suite (desktop + mobile projects)
.claude/skills/               project skills: frontend-design, frontend-performance, agent-workflows, accessibility, github-deployment
.github/workflows/deploy.yml  CI + Pages deployment
```

Rename the product by editing `src/lib/brand.ts`, the meta tags in `index.html`, `public/favicon.svg` and `public/og-image.png`.

## Local development

```bash
npm ci
npm run dev          # http://localhost:5173/agentic_finances/
```

## Checks and build

```bash
npm run typecheck
npm run lint
npm run build        # outputs dist/
npx playwright install chromium   # once
npm run test:e2e     # builds must exist; starts vite preview automatically
```

If Playwright cannot download browsers in your environment, point it at an installed Chrome: `PW_CHROME_PATH=/path/to/chrome npm run test:e2e`.

## Deployment

Pushes to `main` run `.github/workflows/deploy.yml`: install → typecheck → lint → build → Playwright → upload artifact → deploy with the official Pages actions. The repository's **Settings → Pages → Source** must be set to **GitHub Actions** once.

The Vite `base` is `/agentic_finances/`. For another host, build with `BASE_PATH=/ npm run build`.

## Current implementation status

- Implemented: the complete website, all interactions, scripted agent simulation with a working approval step, form validation, tests and CI deployment.
- Not implemented: any AI model calls, persistent workflow state, integrations, authentication, data storage, form submission backend.

## Planned capabilities

Bulk-purchase optimization, business intelligence over time, and generic automated workflows are marked **Planned** on the site. Integrations with accounting software, banking data providers, supplier systems and invoicing tools are planned and none exist today.

## What remains before connecting a real AI backend

1. Orchestrator service with durable workflow state (for example LangGraph checkpointers/interrupts, or the Vercel AI SDK / OpenAI Agents SDK with tool approval and a durable runner).
2. Approval service enforced outside the model, with per-agent, per-supplier and per-category spending limits.
3. Tool layer: permission-scoped connectors (MCP or direct APIs) with idempotency keys and redaction.
4. Append-only audit store and run tracing.
5. Auth, roles (requester vs approver), secrets management, and data-retention policy.
6. A real early-access endpoint (form service or API) with spam protection and a privacy notice.
7. Evaluation suites for each scenario before any real money or data is involved.

## Honest limitations

- All data is fictional; supplier names, people and figures are invented for illustration.
- The demo is deterministic and cannot handle free-text requests.
- Security section describes design principles, not audited controls. No compliance certifications exist.
- LedgerPilot does not provide accounting, tax or legal advice and does not guarantee tax compliance.
