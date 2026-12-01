import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { Check, CircleSlash, FastForward, RotateCcw, ShieldCheck, UserRound } from "lucide-react";
import type { Scenario } from "@/types";
import { phaseReached, useAgentRun, type RunPhase } from "@/hooks/useAgentRun";
import { phaseLabel, taskStatuses, toolStatus } from "@/lib/runModel";
import { cn, formatUsd } from "@/lib/format";
import { Button, StatusIcon } from "@/components/shared/ui";
import { statusLabel } from "@/lib/status";
import { ArtifactView } from "./Artifacts";

const ease = [0.25, 1, 0.5, 1] as const;

function Block({ title, children, aside }: { title: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <m.section
      layout="position"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease }}
      className="border-t border-line pt-5"
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-[0.875rem] font-medium">{title}</h3>
        {aside}
      </div>
      {children}
    </m.section>
  );
}

const timeline: { phase: RunPhase; label: string }[] = [
  { phase: "received", label: "Request received" },
  { phase: "interpreting", label: "Understand" },
  { phase: "planning", label: "Plan" },
  { phase: "executing", label: "Run tools" },
  { phase: "awaiting-approval", label: "Your approval" },
  { phase: "verifying", label: "Verify" },
  { phase: "complete", label: "Report" },
];

const order: RunPhase[] = ["received", "interpreting", "planning", "executing", "awaiting-approval", "verifying", "complete"];

function timelineStatus(current: RunPhase, target: RunPhase) {
  if (current === "declined") {
    if (target === "awaiting-approval") return "blocked";
    return order.indexOf(target) < order.indexOf("awaiting-approval") ? "done" : "queued";
  }
  const ci = order.indexOf(current);
  const ti = order.indexOf(target);
  if (ti < ci || current === "complete") return "done";
  if (ti === ci) return current === "awaiting-approval" ? "waiting" : "running";
  return "queued";
}

export function DemoRun({ scenario, onRestart }: { scenario: Scenario; onRestart: () => void }) {
  const reduce = useReducedMotion();
  const [fast, setFast] = useState(false);
  const { state, approve, decline } = useAgentRun(scenario, { speed: reduce || fast ? 0 : 1, autoStart: true });
  const statuses = taskStatuses(scenario, state);
  const scroller = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const { phase } = state;

  // Keep the newest step in view inside the scrolling log (desktop only; phones scroll the page).
  useEffect(() => {
    const el = scroller.current;
    if (!el || el.scrollHeight <= el.clientHeight + 4) return;
    el.scrollTo({ top: el.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [phase, state.toolsDone, reduce]);

  useEffect(() => {
    if (phase === "complete" || phase === "declined") resultRef.current?.focus({ preventScroll: true });
  }, [phase]);

  const finished = phase === "complete" || phase === "declined";

  return (
    <div className="grid lg:grid-cols-[13rem_1fr]">
      {/* Run timeline */}
      <aside className="border-b border-line p-4 lg:border-b-0 lg:border-r lg:p-5" aria-label="Run progress">
        <p className="sr-only" aria-live="polite">
          {phaseLabel[phase]}
        </p>
        <ol className="flex gap-3 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
          {timeline.map((t) => {
            const s = timelineStatus(phase, t.phase);
            return (
              <li key={t.phase} className="flex shrink-0 items-center gap-2.5 text-[0.8125rem] lg:py-1.5">
                <StatusIcon status={s} />
                <span className={cn(s === "queued" ? "text-muted" : "text-ink", s === "waiting" && "font-medium text-amber-ink")}>{t.label}</span>
              </li>
            );
          })}
        </ol>
        <div className="mt-4 hidden gap-2 lg:flex lg:flex-col">
          {!finished && phase !== "awaiting-approval" ? (
            <button type="button" onClick={() => setFast(true)} disabled={fast} className="inline-flex items-center gap-1.5 text-[0.8125rem] text-muted hover:text-ink disabled:opacity-50">
              <FastForward className="size-3.5" aria-hidden="true" /> Skip to the next decision
            </button>
          ) : null}
          <button type="button" onClick={onRestart} className="inline-flex items-center gap-1.5 text-[0.8125rem] text-muted hover:text-ink">
            <RotateCcw className="size-3.5" aria-hidden="true" /> Choose another request
          </button>
        </div>
      </aside>

      {/* Transcript */}
      <div ref={scroller} className="max-h-none space-y-5 p-4 sm:p-6 lg:max-h-[40rem] lg:overflow-y-auto">
        <div className="flex items-start gap-2.5">
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-sunken">
            <UserRound className="size-3.5 text-muted" aria-hidden="true" />
          </span>
          <p className="rounded-panel rounded-tl-chip bg-sunken px-4 py-2.5 text-[0.9375rem] shadow-inset">{scenario.request}</p>
        </div>

        <AnimatePresence initial={false}>
          {phaseReached(phase, "interpreting") ? (
            <Block key="interp" title="What the agent understood">
              <p className="text-[0.9375rem]">{scenario.interpretation.goal}</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div className="rounded-control bg-canvas p-3">
                  <p className="text-[0.75rem] font-medium text-muted">Constraints</p>
                  <ul className="mt-1.5 space-y-1 text-[0.8125rem]">
                    {scenario.interpretation.constraints.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-control bg-canvas p-3">
                  <p className="text-[0.75rem] font-medium text-muted">Context used</p>
                  <ul className="mt-1.5 space-y-1 text-[0.8125rem]">
                    {scenario.interpretation.context.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Block>
          ) : null}

          {phaseReached(phase, "planning") ? (
            <Block key="plan" title="Execution plan">
              <ol className="space-y-1">
                {scenario.plan.map((t, i) => {
                  const s = statuses[t.id] ?? "queued";
                  return (
                    <li key={t.id} className="flex items-center gap-3 rounded-chip px-2 py-1.5 text-[0.875rem] odd:bg-canvas">
                      <span className="tnum w-4 font-mono text-[0.6875rem] text-muted">{i + 1}</span>
                      <StatusIcon status={s} />
                      <span className={cn("flex-1", s === "queued" && "text-muted")}>
                        {t.title}
                        <span className="sr-only">, {statusLabel[s]}</span>
                      </span>
                      <span className="hidden rounded-chip bg-surface px-1.5 py-0.5 text-[0.6875rem] text-muted shadow-control sm:inline">{t.specialist}</span>
                    </li>
                  );
                })}
              </ol>
            </Block>
          ) : null}

          {phaseReached(phase, "executing") ? (
            <Block key="tools" title="Tool calls" aside={<span className="font-mono text-[0.6875rem] text-muted">simulated, no network</span>}>
              <ul className="space-y-1.5 rounded-control bg-canvas p-2.5 font-mono text-[0.75rem] shadow-inset">
                {scenario.toolCalls.slice(0, state.toolsDone + 1).map((c, i) => {
                  const s = toolStatus(i, state);
                  return (
                    <li key={c.id} className="flex flex-wrap items-center gap-x-2 gap-y-0.5 px-1.5 py-1">
                      <StatusIcon status={s} className="size-3.5" />
                      <span className="font-medium">{c.tool}</span>
                      <span className="text-muted">({c.input})</span>
                      <span className={cn("w-full pl-5.5 sm:ml-auto sm:w-auto sm:pl-0", s === "done" ? "text-accent-ink" : "text-muted")}>
                        {s === "done" ? c.result : "running…"}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </Block>
          ) : null}

          {phaseReached(phase, "awaiting-approval") ? (
            <Block key="artifact" title={scenario.artifact.title}>
              <ArtifactView artifact={scenario.artifact} />
            </Block>
          ) : null}

          {phaseReached(phase, "awaiting-approval") ? (
            <Block key="approval" title="Approval request">
              <div
                className={cn(
                  "rounded-panel p-4 sm:p-5",
                  phase === "awaiting-approval" ? "bg-amber-soft shadow-[0_0_0_1px_rgb(227_148_31/0.4)]" : "bg-canvas shadow-[0_0_0_1px_var(--color-line)]",
                )}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-[1rem] font-medium">{scenario.approval.title}</p>
                    <p className="mt-0.5 text-[0.8125rem] text-muted">{scenario.approval.action}</p>
                  </div>
                  {scenario.approval.amount !== null ? (
                    <p className="tnum text-[1.5rem] font-medium tracking-[-0.02em]">{formatUsd(scenario.approval.amount)}</p>
                  ) : null}
                </div>
                <ul className="mt-3 space-y-1.5 text-[0.8125rem]">
                  {scenario.approval.consequences.map((c) => (
                    <li key={c} className="flex gap-2">
                      <span className="mt-[0.45rem] size-1 shrink-0 rounded-full bg-amber-ink" aria-hidden="true" />
                      {c}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[0.75rem] text-muted">Requested approver: {scenario.approval.approver}. In this demo, you decide.</p>
                {phase === "awaiting-approval" ? (
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <Button onClick={approve} className="h-10">
                      <Check className="size-4" aria-hidden="true" />
                      {scenario.approval.approveLabel}
                    </Button>
                    <Button onClick={decline} variant="secondary" className="h-10">
                      {scenario.approval.declineLabel}
                    </Button>
                  </div>
                ) : (
                  <p className={cn("mt-4 inline-flex items-center gap-2 text-[0.875rem] font-medium", phase === "declined" ? "text-alert-ink" : "text-accent-ink")}>
                    {phase === "declined" ? <CircleSlash className="size-4" aria-hidden="true" /> : <ShieldCheck className="size-4" aria-hidden="true" />}
                    {phase === "declined" ? "Declined by you" : "Approved by you (simulated)"}
                  </p>
                )}
              </div>
            </Block>
          ) : null}

          {phaseReached(phase, "verifying") && phase !== "declined" ? (
            <Block key="verify" title="Verification">
              <ul className="space-y-1.5">
                {scenario.verification.map((v, i) => (
                  <li key={v} className="flex items-center gap-2.5 text-[0.875rem]">
                    <StatusIcon status={phase === "complete" || i === 0 ? "done" : "running"} />
                    {v}
                  </li>
                ))}
              </ul>
            </Block>
          ) : null}

          {finished ? (
            <Block key="report" title="Report">
              <div ref={resultRef} tabIndex={-1} className="rounded-panel bg-surface p-4 shadow-card outline-none sm:p-5">
                <p className="text-[1.0625rem] font-medium">{phase === "declined" ? scenario.report.declinedHeadline : scenario.report.headline}</p>
                {phase === "complete" ? (
                  <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    {(
                      [
                        ["Outcomes", scenario.report.outcomes, "text-accent-ink"],
                        ["Unresolved", scenario.report.unresolved, "text-amber-ink"],
                        ["Recommended next", scenario.report.nextActions, "text-ink"],
                      ] as const
                    ).map(([label, items, cls]) => (
                      <div key={label}>
                        <p className={cn("text-[0.75rem] font-medium", cls)}>{label}</p>
                        <ul className="mt-1.5 space-y-1.5 text-[0.8125rem] leading-snug text-muted">
                          {items.map((x) => (
                            <li key={x}>{x}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 text-[0.875rem] text-muted">The run stopped at the approval checkpoint. The decision is recorded in the audit log.</p>
                )}
                <p className="mt-4 border-t border-line pt-3 text-[0.75rem] text-muted">
                  Simulation only. No supplier, bank, email or accounting system was contacted.
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <Button onClick={onRestart} variant="secondary" className="h-10">
                    <RotateCcw className="size-4" aria-hidden="true" /> Try another request
                  </Button>
                </div>
              </div>
            </Block>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
