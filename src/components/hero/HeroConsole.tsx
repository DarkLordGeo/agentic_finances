import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { RotateCcw, UserRound } from "lucide-react";
import { chairPurchase } from "@/data/scenarios";
import { chairOffers } from "@/data/scenarios/chair-purchase";
import { phaseReached, useAgentRun } from "@/hooks/useAgentRun";
import { phaseLabel, taskStatuses, toolStatus } from "@/lib/runModel";
import { cn, formatUsd } from "@/lib/format";
import { Frame, StatusIcon } from "@/components/shared/ui";
import { statusLabel } from "@/lib/status";

const scenario = chairPurchase;
const recommended = chairOffers[0];
const capexRemaining = 74200;
const ease = [0.25, 1, 0.5, 1] as const;

export function HeroConsole() {
  const reduce = useReducedMotion();
  const { state, start } = useAgentRun(scenario, { speed: reduce ? 0 : 1, autoStart: true });
  const statuses = taskStatuses(scenario, state);
  const showResults = phaseReached(state.phase, "awaiting-approval");
  const waiting = state.phase === "awaiting-approval";
  const recentTools = scenario.toolCalls.slice(0, Math.min(state.toolsDone + 1, scenario.toolCalls.length));
  const committed = showResults ? (scenario.approval.amount ?? 0) : 0;

  return (
    <Frame className="text-left" >
      <div role="group" aria-label="Scripted product preview: the agent preparing a purchase of 500 office chairs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
          <div className="flex items-center gap-3">
            <span className="flex gap-1.5" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-line-2" />
              <span className="size-2.5 rounded-full bg-line-2" />
              <span className="size-2.5 rounded-full bg-line-2" />
            </span>
            <span className="text-[0.875rem] font-medium">Operations agent</span>
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.75rem] font-medium",
                waiting ? "bg-amber-soft text-amber-ink" : "bg-accent-soft text-accent-ink",
              )}
              aria-live="polite"
            >
              <span className={cn("size-1.5 rounded-full", waiting ? "bg-amber" : "bg-accent pulse-dot")} aria-hidden="true" />
              {phaseLabel[state.phase]}
            </span>
          </div>
          <div className="flex items-center gap-3 text-[0.75rem] text-muted">
            <span className="hidden font-mono sm:inline">sample data</span>
            <button type="button" onClick={start} className="inline-flex items-center gap-1.5 rounded-chip px-2 py-1 hover:bg-sunken hover:text-ink">
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Replay
            </button>
          </div>
        </div>

        <div className="grid divide-y divide-line lg:grid-cols-[1fr_1.3fr_1fr] lg:divide-x lg:divide-y-0">
          <section className="p-4 sm:p-5" aria-label="Request">
            <div className="flex items-center gap-2 text-[0.75rem] text-muted">
              <span className="grid size-5 place-items-center rounded-full bg-sunken">
                <UserRound className="size-3" aria-hidden="true" />
              </span>
              Dana Ortiz, Operations
            </div>
            <p className="mt-2.5 rounded-panel rounded-tl-chip bg-sunken px-3.5 py-3 text-[0.9375rem] leading-snug shadow-inset">{scenario.request}</p>
            <p className="mt-5 text-[0.8125rem] font-medium">Agent's understanding</p>
            <ul className="mt-2 space-y-1.5 text-[0.8125rem] leading-snug text-muted">
              {scenario.interpretation.constraints.map((c, i) => (
                <li
                  key={c}
                  className={cn("flex gap-2 transition-opacity duration-[var(--duration-slow)]", phaseReached(state.phase, "interpreting") ? "opacity-100" : "opacity-0")}
                  style={{ transitionDelay: `${i * 120}ms` }}
                >
                  <span className="mt-[0.45rem] h-px w-2.5 shrink-0 bg-subtle" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </section>

          <section className="p-4 sm:p-5" aria-label="Execution plan">
            <p className="text-[0.8125rem] font-medium">Execution plan</p>
            <ol className="mt-3 space-y-0.5">
              {scenario.plan.map((task) => {
                const status = statuses[task.id] ?? "queued";
                return (
                  <li key={task.id} className="flex items-center gap-3 py-1.5">
                    <StatusIcon status={status} />
                    <span className={cn("flex-1 text-[0.8125rem] leading-snug", status === "queued" ? "text-muted" : "text-ink")}>
                      {task.title}
                      <span className="sr-only">, {statusLabel[status]}</span>
                    </span>
                    <span className="hidden rounded-chip bg-sunken px-1.5 py-0.5 text-[0.6875rem] text-muted sm:inline">{task.specialist}</span>
                  </li>
                );
              })}
            </ol>
            <ul className="mt-4 hidden min-h-[4.5rem] space-y-1 rounded-control bg-sunken p-3 font-mono text-[0.6875rem] leading-relaxed shadow-inset sm:block" aria-hidden="true">
              {phaseReached(state.phase, "executing")
                ? recentTools.slice(-3).map((call) => {
                    const s = toolStatus(scenario.toolCalls.indexOf(call), state);
                    return (
                      <li key={call.id} className="flex gap-2 truncate">
                        <span className={s === "running" ? "text-accent-ink" : "text-ink"}>{call.tool}</span>
                        <span className="truncate text-muted">{s === "done" ? `→ ${call.result}` : "running…"}</span>
                      </li>
                    );
                  })
                : <li className="text-muted">waiting for plan…</li>}
            </ul>
          </section>

          <section className="flex flex-col gap-3 bg-canvas/60 p-4 sm:p-5" aria-label="Recommendation and approval">
            <div className="rounded-panel bg-surface p-3.5 shadow-card">
              <p className="text-[0.75rem] text-muted">Q4 facilities capex</p>
              <p className="tnum mt-1 text-[1.375rem] font-medium tracking-[-0.02em]">
                {formatUsd(capexRemaining - committed)}
                <span className="ml-1.5 text-[0.75rem] font-normal text-muted">{committed ? "after this order" : "remaining"}</span>
              </p>
              <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-sunken">
                <div
                  className="h-full rounded-full bg-accent transition-[width] duration-[900ms] ease-[var(--ease-out-quart)]"
                  style={{ width: `${((capexRemaining - committed) / capexRemaining) * 100}%` }}
                />
              </div>
            </div>
            <AnimatePresence initial={false}>
              {showResults ? (
                <m.div key="rec" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease }} className="rounded-panel bg-surface p-3.5 shadow-card">
                  <p className="text-[0.75rem] text-muted">Recommended supplier</p>
                  <p className="mt-1 text-[0.9375rem] font-medium">{recommended.supplier}</p>
                  <dl className="tnum mt-2 grid grid-cols-3 gap-2 text-[0.75rem]">
                    <div>
                      <dt className="text-muted">Total</dt>
                      <dd>{formatUsd(recommended.unitPrice * 500)}</dd>
                    </div>
                    <div>
                      <dt className="text-muted">Delivery</dt>
                      <dd>{recommended.deliveryDays} days</dd>
                    </div>
                    <div>
                      <dt className="text-muted">Warranty</dt>
                      <dd>{recommended.warrantyYears} years</dd>
                    </div>
                  </dl>
                </m.div>
              ) : null}
              {waiting ? (
                <m.div
                  key="approval"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.15, ease }}
                  className="rounded-panel bg-amber-soft p-3.5 shadow-[0_0_0_1px_rgb(227_148_31/0.35)]"
                >
                  <p className="text-[0.75rem] font-medium text-amber-ink">Approval needed</p>
                  <p className="tnum mt-1 text-[0.875rem] leading-snug">PO-2026-0418, {formatUsd(scenario.approval.amount ?? 0)}</p>
                  <a href="#demo" className="mt-2 inline-flex text-[0.8125rem] font-medium text-accent-ink underline underline-offset-4 hover:no-underline">
                    Review it in the interactive demo
                  </a>
                </m.div>
              ) : null}
            </AnimatePresence>
          </section>
        </div>
      </div>
    </Frame>
  );
}
