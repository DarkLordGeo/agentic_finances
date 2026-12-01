import { Fragment, type ReactNode } from "react";
import { m } from "motion/react";
import { ArrowDown, ArrowRight, Check, FileText, Hourglass, ShieldCheck, UserRound } from "lucide-react";
import { chairPurchase } from "@/data/scenarios";
import { cn, formatUsd } from "@/lib/format";

const ease = [0.25, 1, 0.5, 1] as const;

function Appear({ i, children, className }: { i: number; children: ReactNode; className?: string }) {
  return (
    <m.div className={className} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.06 * i, ease }}>
      {children}
    </m.div>
  );
}

function Chip({ label, value, tone = "default" }: { label: string; value: string; tone?: "default" | "accent" }) {
  return (
    <div className={cn("rounded-control bg-surface px-3 py-2 shadow-card", tone === "accent" && "shadow-[0_0_0_1px_var(--color-accent)]")}>
      <p className="text-[0.6875rem] text-muted">{label}</p>
      <p className="tnum text-[0.875rem] font-medium">{value}</p>
    </div>
  );
}

function Understand() {
  return (
    <div className="space-y-4">
      <Appear i={0} className="flex items-start gap-2">
        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-surface shadow-card">
          <UserRound className="size-3.5 text-muted" aria-hidden="true" />
        </span>
        <p className="rounded-panel rounded-tl-chip bg-surface px-3.5 py-2.5 text-[0.9375rem] shadow-card">{chairPurchase.request}</p>
      </Appear>
      <Appear i={1} className="flex items-center gap-2 pl-8 font-mono text-[0.75rem] text-muted">
        <ArrowDown className="size-3.5" aria-hidden="true" /> parsed into
      </Appear>
      <div className="grid grid-cols-2 gap-2.5 pl-8">
        {(
          [
            ["Item", "Ergonomic task chair"],
            ["Quantity", "500"],
            ["Budget", "$70,000 incl. freight"],
            ["Deliver by", "Dec 22"],
            ["Warranty", "3 years minimum"],
            ["Missing", "Chair color"],
          ] as const
        ).map(([l, v], i) => (
          <Appear key={l} i={i + 2}>
            <Chip label={l} value={v} tone={l === "Missing" ? "default" : "accent"} />
          </Appear>
        ))}
      </div>
    </div>
  );
}

function Plan() {
  const t = Object.fromEntries(chairPurchase.plan.map((p) => [p.id, p]));
  const columns = [["p1"], ["p2", "p4"], ["p3"], ["p5"], ["p6"]];
  return (
    <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
      {columns.map((col, ci) => (
        <Fragment key={ci}>
          {ci > 0 ? (
            <span className="grid place-items-center text-subtle" aria-hidden="true">
              <ArrowRight className="hidden size-4 sm:block" />
              <ArrowDown className="size-4 sm:hidden" />
            </span>
          ) : null}
          <div className="flex flex-1 flex-col gap-2">
            {col.map((id, i) => (
              <Appear key={id} i={ci * 2 + i}>
                <div className="rounded-control bg-surface p-2.5 shadow-card">
                  <p className="font-mono text-[0.625rem] text-muted">{t[id]?.specialist}</p>
                  <p className="mt-0.5 text-[0.75rem] leading-snug font-medium">{t[id]?.title}</p>
                </div>
              </Appear>
            ))}
          </div>
        </Fragment>
      ))}
    </div>
  );
}

function Coordinate() {
  const specialists = [
    { name: "Procurement", task: "Quotes and PO draft", scope: "suppliers: read, po: draft" },
    { name: "Finance", task: "Budget and cost check", scope: "ledger: read" },
    { name: "Invoices", task: "Idle on this request", scope: "no access granted" },
    { name: "Tax admin", task: "Idle on this request", scope: "no access granted" },
  ];
  return (
    <div className="flex flex-col items-center">
      <Appear i={0} className="rounded-control bg-ink px-4 py-2.5 text-center text-white shadow-card">
        <p className="text-[0.875rem] font-medium">Operations agent</p>
        <p className="font-mono text-[0.6875rem] text-white/70">owns the plan</p>
      </Appear>
      <svg className="h-8 w-full max-w-[28rem] text-line-2" viewBox="0 0 400 32" preserveAspectRatio="none" aria-hidden="true">
        {[50, 150, 250, 350].map((x) => (
          <path key={x} d={`M200 0 C200 16 ${x} 16 ${x} 32`} fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      <div className="grid w-full grid-cols-2 gap-2.5 sm:grid-cols-4">
        {specialists.map((s, i) => {
          const active = i < 2;
          return (
            <Appear key={s.name} i={i + 1}>
              <div className={cn("h-full rounded-control p-2.5", active ? "bg-surface shadow-card" : "bg-sunken")}>
                <p className={cn("text-[0.8125rem] font-medium", !active && "text-muted")}>{s.name}</p>
                <p className="mt-0.5 text-[0.75rem] leading-snug text-muted">{s.task}</p>
                <p className={cn("mt-2 font-mono text-[0.625rem]", active ? "text-accent-ink" : "text-muted")}>{s.scope}</p>
              </div>
            </Appear>
          );
        })}
      </div>
    </div>
  );
}

function Execute() {
  return (
    <div className="rounded-panel bg-surface p-3 shadow-card">
      <ul className="space-y-1 font-mono text-[0.75rem]">
        {chairPurchase.toolCalls.map((c, i) => (
          <Appear key={c.id} i={i}>
            <li className="flex flex-wrap items-center gap-x-2 gap-y-0.5 rounded-chip px-2 py-1.5 odd:bg-canvas">
              <Check className="size-3.5 text-accent" aria-hidden="true" />
              <span className="font-medium">{c.tool}</span>
              <span className="text-muted">{c.input}</span>
              <span className="w-full pl-5.5 text-accent-ink sm:ml-auto sm:w-auto sm:pl-0">{c.result}</span>
            </li>
          </Appear>
        ))}
      </ul>
    </div>
  );
}

function Approve() {
  const a = chairPurchase.approval;
  return (
    <Appear i={0} className="rounded-panel bg-surface p-4 shadow-card">
      <div className="flex items-center gap-2 text-[0.75rem] font-medium text-amber-ink">
        <Hourglass className="size-3.5" aria-hidden="true" /> Waiting for Dana Ortiz
      </div>
      <p className="mt-2 text-[1rem] font-medium">{a.title}</p>
      <p className="tnum mt-1 text-[1.5rem] font-medium tracking-[-0.02em]">{formatUsd(a.amount ?? 0)}</p>
      <ul className="mt-3 space-y-1.5 text-[0.8125rem] leading-snug text-muted">
        {a.consequences.map((c) => (
          <li key={c} className="flex gap-2">
            <span className="mt-[0.45rem] size-1 shrink-0 rounded-full bg-subtle" aria-hidden="true" />
            {c}
          </li>
        ))}
      </ul>
      <a href="#demo" className="mt-4 inline-flex text-[0.875rem] font-medium text-accent-ink underline underline-offset-4 hover:no-underline">
        Approve or decline it yourself in the demo
      </a>
    </Appear>
  );
}

function Verify() {
  return (
    <div className="space-y-2.5">
      {chairPurchase.verification.map((v, i) => (
        <Appear key={v} i={i} className="flex items-center gap-3 rounded-control bg-surface px-3 py-2.5 shadow-card">
          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-accent text-white">
            <Check className="size-3" strokeWidth={3} aria-hidden="true" />
          </span>
          <span className="tnum text-[0.8125rem]">{v}</span>
        </Appear>
      ))}
      <Appear i={5} className="flex items-center gap-2 pl-1 font-mono text-[0.6875rem] text-muted">
        <ShieldCheck className="size-3.5" aria-hidden="true" /> audit A-20931, approved by D. Ortiz at 14:41
      </Appear>
    </div>
  );
}

function Report() {
  const r = chairPurchase.report;
  return (
    <Appear i={0} className="rounded-panel bg-surface p-4 shadow-card">
      <div className="flex items-center gap-2 text-[0.75rem] text-muted">
        <FileText className="size-3.5" aria-hidden="true" /> Run report
      </div>
      <p className="mt-2 text-[1rem] font-medium">{r.headline}</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div>
          <p className="text-[0.75rem] font-medium text-accent-ink">Done</p>
          <ul className="mt-1 space-y-1 text-[0.8125rem] leading-snug text-muted">
            {r.outcomes.slice(1).map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[0.75rem] font-medium text-amber-ink">Still open</p>
          <ul className="mt-1 space-y-1 text-[0.8125rem] leading-snug text-muted">
            {[...r.unresolved, ...r.nextActions.slice(1)].map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </div>
      </div>
    </Appear>
  );
}

const visuals: Record<string, () => ReactNode> = {
  understand: Understand,
  plan: Plan,
  coordinate: Coordinate,
  execute: Execute,
  approve: Approve,
  verify: Verify,
  report: Report,
};

export function StageVisual({ stageId }: { stageId: string }) {
  const V = visuals[stageId];
  return V ? <V /> : null;
}
