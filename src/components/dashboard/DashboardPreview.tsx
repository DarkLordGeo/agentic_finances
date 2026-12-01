import { m } from "motion/react";
import { Bot, ClipboardList, FileText, LayoutDashboard, Package, Settings, ShieldCheck } from "lucide-react";
import {
  agentActivity,
  financialSummary,
  invoiceStatus,
  monthlyBudget,
  monthlySpend,
  pendingApprovals,
  procurement,
  sampleBusiness,
  supplierScores,
} from "@/data/mock-business";
import { Container, Section, SectionHeading } from "@/components/shared/ui";
import { useInViewOnce } from "@/hooks/useInView";
import { cn, formatUsd, formatUsdCompact } from "@/lib/format";

function SpendChart({ animate }: { animate: boolean }) {
  const max = 56000;
  return (
    <figure>
      <figcaption className="sr-only">
        Monthly spending, June to November 2026: {monthlySpend.map((d) => `${d.month} ${formatUsd(d.amount)}`).join(", ")}. Monthly budget {formatUsd(monthlyBudget)}.
      </figcaption>
      <div className="relative h-40" aria-hidden="true">
        <div className="absolute inset-x-0 border-t border-dashed border-amber" style={{ bottom: `${(monthlyBudget / max) * 100}%` }}>
          <span className="absolute -top-4 right-0 text-[0.625rem] text-amber-ink">Budget {formatUsdCompact(monthlyBudget)}</span>
        </div>
        <div className="flex h-full items-end gap-2 sm:gap-3">
          {monthlySpend.map((d, i) => {
            const latest = i === monthlySpend.length - 1;
            return (
              <div key={d.month} className="flex h-full flex-1 flex-col justify-end">
                <m.div
                  className={cn("w-full origin-bottom rounded-t-[5px]", latest ? "bg-accent" : "bg-accent/25")}
                  style={{ height: `${(d.amount / max) * 100}%` }}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: animate ? 1 : 0 }}
                  transition={{ duration: 0.7, delay: i * 0.07, ease: [0.25, 1, 0.5, 1] }}
                />
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-2 flex gap-2 sm:gap-3" aria-hidden="true">
        {monthlySpend.map((d) => (
          <span key={d.month} className="flex-1 text-center text-[0.6875rem] text-muted">
            {d.month}
          </span>
        ))}
      </div>
    </figure>
  );
}

const invoiceColor = { ok: "bg-accent", warn: "bg-amber", alert: "bg-alert" } as const;
const totalInvoices = invoiceStatus.reduce((s, x) => s + x.amount, 0);

function Card({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-panel bg-surface p-4 shadow-card", className)} aria-label={title}>
      <h3 className="text-[0.8125rem] font-medium">{title}</h3>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export function DashboardPreview() {
  const [ref, inView] = useInViewOnce<HTMLDivElement>("0px 0px -15% 0px");
  return (
    <Section id="dashboard" labelledBy="dashboard-title" className="py-24 sm:py-28">
      <Container>
        <SectionHeading
          id="dashboard-title"
          kicker="Dashboard preview"
          title="Everything the agent touched, on one screen."
          intro="Spending, open orders, approvals and invoices for a fictional 48-person business. The numbers match the demo scenarios."
        />

        <div ref={ref} className="reveal mt-12 overflow-hidden rounded-frame bg-surface shadow-frame">
          <div className="grid md:grid-cols-[13rem_1fr]">
            <nav aria-label="Dashboard preview navigation (illustrative)" className="hidden border-r border-line bg-canvas/60 p-4 md:block">
              <p className="text-[0.8125rem] font-medium">{sampleBusiness.name}</p>
              <p className="text-[0.6875rem] text-muted">{sampleBusiness.descriptor}</p>
              <ul className="mt-5 space-y-0.5 text-[0.8125rem]" aria-hidden="true">
                {[
                  [LayoutDashboard, "Overview", true],
                  [Bot, "Agent runs"],
                  [ClipboardList, "Approvals"],
                  [Package, "Procurement"],
                  [FileText, "Invoices"],
                  [ShieldCheck, "Audit log"],
                  [Settings, "Limits"],
                ].map(([Icon, l, on]) => {
                  const I = Icon as typeof Bot;
                  return (
                    <li key={l as string} className={cn("flex items-center gap-2.5 rounded-chip px-2 py-1.5", on ? "bg-surface font-medium shadow-card" : "text-muted")}>
                      <I className="size-3.5" />
                      {l as string}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="space-y-4 bg-canvas/40 p-3 sm:p-5">
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {financialSummary.map((f) => (
                  <div key={f.label} className="rounded-panel bg-surface p-3.5 shadow-card">
                    <p className="text-[0.75rem] text-muted">{f.label}</p>
                    <p className="tnum mt-1 text-[1.25rem] font-medium tracking-[-0.02em] sm:text-[1.5rem]">{formatUsd(f.value)}</p>
                    <p className="text-[0.6875rem] text-muted">{f.delta}</p>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
                <Card title="Monthly spending">
                  <SpendChart animate={inView} />
                </Card>
                <Card title="Pending approvals">
                  <ul className="space-y-2">
                    {pendingApprovals.map((p) => (
                      <li key={p.id} className="rounded-control bg-amber-soft/70 px-3 py-2.5">
                        <div className="tnum flex items-start justify-between gap-2 text-[0.8125rem]">
                          <span className="font-medium">{p.kind}</span>
                          <span className="font-medium">{formatUsd(p.amount)}</span>
                        </div>
                        <p className="mt-0.5 flex justify-between gap-2 text-[0.75rem] text-muted">
                          <span>{p.label}</span>
                          <span className="shrink-0">{p.age}</span>
                        </p>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>

              <div className="grid gap-4 lg:grid-cols-3">
                <Card title="Invoice status">
                  <div className="flex h-2.5 overflow-hidden rounded-full" aria-hidden="true">
                    {invoiceStatus.map((s) => (
                      <div key={s.label} className={invoiceColor[s.tone]} style={{ width: `${(s.amount / totalInvoices) * 100}%` }} />
                    ))}
                  </div>
                  <ul className="mt-3 space-y-1.5 text-[0.8125rem]">
                    {invoiceStatus.map((s) => (
                      <li key={s.label} className="tnum flex items-center justify-between gap-2">
                        <span className="flex items-center gap-2">
                          <span className={cn("size-2 rounded-full", invoiceColor[s.tone])} aria-hidden="true" />
                          {s.label} ({s.count})
                        </span>
                        <span>{formatUsd(s.amount)}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
                <Card title="Procurement overview">
                  <dl className="tnum grid grid-cols-2 gap-3 text-[0.8125rem]">
                    <div>
                      <dt className="text-muted">Open orders</dt>
                      <dd className="text-[1.125rem] font-medium">{procurement.openOrders}</dd>
                    </div>
                    <div>
                      <dt className="text-muted">Committed</dt>
                      <dd className="text-[1.125rem] font-medium">{formatUsdCompact(procurement.committed)}</dd>
                    </div>
                    <div>
                      <dt className="text-muted">On-time delivery</dt>
                      <dd className="text-[1.125rem] font-medium">{procurement.onTimeRate}%</dd>
                    </div>
                    <div>
                      <dt className="text-muted">Savings found</dt>
                      <dd className="text-[1.125rem] font-medium text-accent-ink">{formatUsd(procurement.savingsIdentified)}</dd>
                    </div>
                  </dl>
                </Card>
                <Card title="Recent agent activity">
                  <ol className="space-y-2 text-[0.8125rem]">
                    {agentActivity.slice(0, 4).map((a) => (
                      <li key={a.time} className="flex gap-2.5">
                        <span className="tnum w-10 shrink-0 font-mono text-[0.6875rem] leading-5 text-muted">{a.time}</span>
                        <span className={cn("mt-1.5 size-1.5 shrink-0 rounded-full", a.tone === "done" ? "bg-accent" : a.tone === "waiting" ? "bg-amber" : "bg-alert")} aria-hidden="true" />
                        <span className="leading-snug">{a.text}</span>
                      </li>
                    ))}
                  </ol>
                </Card>
              </div>

              <Card title="Supplier comparison, last 12 months">
                <div className="overflow-x-auto">
                  <table className="tnum w-full min-w-[30rem] text-left text-[0.8125rem]">
                    <thead className="text-muted">
                      <tr>
                        <th scope="col" className="pb-2 font-normal">Supplier</th>
                        <th scope="col" className="pb-2 text-right font-normal">Orders</th>
                        <th scope="col" className="pb-2 text-right font-normal">On time</th>
                        <th scope="col" className="pb-2 text-right font-normal">Avg. lead time</th>
                        <th scope="col" className="pb-2 text-right font-normal">Spend</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                      {supplierScores.map((s) => (
                        <tr key={s.supplier}>
                          <th scope="row" className="py-2 font-medium">{s.supplier}</th>
                          <td className="py-2 text-right">{s.orders}</td>
                          <td className={cn("py-2 text-right", s.onTime < 85 && "text-amber-ink")}>{s.onTime}%</td>
                          <td className="py-2 text-right">{s.avgDays} days</td>
                          <td className="py-2 text-right">{formatUsd(s.spend)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
