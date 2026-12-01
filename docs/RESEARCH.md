# Research and architecture notes (Dec 2026)

## Market patterns observed
- Ramp, BILL, Brex and Mercury all now market finance "agents" (policy review, invoice coding, W-9 collection, procurement intake, agent cards). Common trust patterns: agents escalate exceptions to humans, controls and audit trails are foregrounded, and product UI screenshots carry the page more than illustration.
- Premium fintech pages lean on: real-looking product frames, restrained palettes, dense but legible data, and explicit control language ("you approve", "limits").
- Takeaway for LedgerPilot: lead with a working product surface, make the approval checkpoint the hero moment, and be explicit about what is simulated.

## Visual direction
- Requested change mid-build: white theme with layered shadows and framed layout, inspired by (not copied from) firecrawl.dev. Adopted: canvas + white raised surfaces, 1px shadow rings with soft drops and a canvas halo on product frames, page guide lines with cross markers, mono kickers. Own identity: emerald accent, LedgerPilot mark, finance-specific UI.

## Stack decisions (versions checked on npm, Dec 1 2026)
- React 19.3, Vite 8.4, Tailwind 4.3, Motion 14.14, Lucide 1.85, Playwright 1.65, ESLint 10.
- TypeScript pinned to 6.0.x: typescript-eslint 8.74 supports `<6.1`, so TS 7 is not yet usable with lint.
- GitHub Pages actions: configure-pages v6, upload-pages-artifact v5, deploy-pages v5, checkout v7, setup-node v7.
- shadcn/ui and Recharts evaluated and skipped for bundle size and simplicity (see README).

## Skills
- skills.sh lists many re-published copies of `frontend-design` and `vercel-react-best-practices` under unrelated publishers; the canonical source is `vercel-labs/agent-skills`. No third-party skills were installed. Five project-specific skills were written in `.claude/skills/`.

## Agent architecture (proposed)
Business owner → orchestrator → planning/state → specialists (skills or sub-agents) → permission-scoped tools → approval layer (enforced outside the model) → execution + verification → append-only audit log. Candidate runtimes: LangGraph (durable execution, interrupts), Vercel AI SDK (tool calling with approval), OpenAI Agents SDK (handoffs, tracing). Choice deferred to prototyping.
