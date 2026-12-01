import type { ReactNode } from "react";
import { Check, Clock3, FileCheck2, Layers3, TriangleAlert } from "lucide-react";
import { capabilities } from "@/data/content";
import { chairOffers } from "@/data/scenarios/chair-purchase";
import { monthlySpend } from "@/data/mock-business";
import { AvailabilityTag, Container, Section, SectionHeading } from "@/components/shared/ui";
import { cn, formatUsd, formatUsdCompact } from "@/lib/format";

/* Small product fragments, one per capability. Data comes from the same mock set as the demo. */
const visuals: Record<string, ReactNode> = {
  procurement: (
    <div className="space-y-2">
      <p className="rounded-control bg-surface px-3 py-2 text-[0.8125rem] shadow-card">“We need 500 office chairs.”</p>
      <div className="flex flex-wrap gap-1.5">
        {["500 units", "≤ $70,000", "by Dec 22", "3-yr warranty", "approved vendors"].map((c) => (
          <span key={c} className="rounded-full bg-accent-soft px-2.5 py-1 text-[0.75rem] text-accent-ink">
            {c}
          </span>
        ))}
      </div>
    </div>
  ),
  "supplier-comparison": (
    <ul className="space-y-2">
      {chairOffers.map((o, i) => {
        const total = o.unitPrice * 500 + o.freight;
        return (
          <li key={o.supplier} className="text-[0.75rem]">
            <div className="tnum flex justify-between">
              <span className={cn(i === 0 && "font-medium")}>{o.supplier}</span>
              <span>{formatUsd(total)}</span>
            </div>
            <div className="mt-1 h-1.5 rounded-full bg-sunken">
              <div className={cn("h-full rounded-full", o.meetsConstraints ? "bg-accent" : "bg-line-2")} style={{ width: `${(total / 72000) * 100}%` }} />
            </div>
          </li>
        );
      })}
    </ul>
  ),
  bulk: (
    <table className="tnum w-full text-[0.75rem]">
      <caption className="sr-only">Sample price breaks</caption>
      <thead className="text-muted">
        <tr>
          <th className="pb-1 text-left font-normal">Quantity</th>
          <th className="pb-1 text-right font-normal">Unit</th>
          <th className="pb-1 text-right font-normal">Saving</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-line">
        {[
          ["100", "$148.00", ""],
          ["250", "$141.00", "4.7%"],
          ["500", "$136.00", "8.1%"],
        ].map(([q, u, sv]) => (
          <tr key={q}>
            <td className="py-1.5">{q}</td>
            <td className="py-1.5 text-right">{u}</td>
            <td className="py-1.5 text-right text-accent-ink">{sv}</td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
  invoices: (
    <ul className="space-y-1.5 text-[0.75rem]">
      {[
        ["INV-88120", "PO-0391", true],
        ["INV-4471", "PO-0402", true],
        ["INV-3318", "PO-0399", false],
      ].map(([inv, po, ok]) => (
        <li key={inv as string} className="flex items-center justify-between rounded-chip bg-surface px-2.5 py-1.5 shadow-card">
          <span className="font-mono">{inv}</span>
          <span className="text-muted">{po}</span>
          {ok ? <Check className="size-3.5 text-accent" aria-label="Matched" /> : <TriangleAlert className="size-3.5 text-amber" aria-label="Mismatch" />}
        </li>
      ))}
    </ul>
  ),
  expenses: (
    <div className="space-y-1.5 text-[0.75rem]">
      {[
        ["Software", "$4,370", false],
        ["Cloudnote, charged twice", "$1,188", true],
        ["Shipping & freight", "$6,230", false],
      ].map(([l, v, flag]) => (
        <div key={l as string} className={cn("tnum flex justify-between rounded-chip px-2.5 py-1.5", flag ? "bg-amber-soft text-amber-ink" : "bg-surface shadow-card")}>
          <span>{l}</span>
          <span>{v}</span>
        </div>
      ))}
    </div>
  ),
  tax: (
    <ul className="space-y-1.5 text-[0.75rem]">
      {[
        ["Supplier invoices", "186", "ok"],
        ["Expense receipts", "7 missing", "miss"],
        ["Asset purchases", "3 to review", "rev"],
      ].map(([l, v, t]) => (
        <li key={l} className="flex items-center justify-between rounded-chip bg-surface px-2.5 py-1.5 shadow-card">
          <span className="flex items-center gap-2">
            <FileCheck2 className={cn("size-3.5", t === "ok" ? "text-accent" : t === "miss" ? "text-alert" : "text-amber")} aria-hidden="true" />
            {l}
          </span>
          <span className="text-muted">{v}</span>
        </li>
      ))}
    </ul>
  ),
  intelligence: (
    <svg viewBox="0 0 200 64" className="h-16 w-full" role="img" aria-label="Spending trend, June to November">
      <polyline
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="2"
        strokeLinejoin="round"
        points={monthlySpend.map((d, i) => `${i * 40},${64 - ((d.amount - 38000) / 12000) * 56}`).join(" ")}
      />
      {monthlySpend.map((d, i) => (
        <circle key={d.month} cx={i * 40} cy={64 - ((d.amount - 38000) / 12000) * 56} r="2.5" fill="var(--color-accent-ink)" />
      ))}
      <text x="198" y="10" textAnchor="end" fontSize="10" fill="var(--color-muted)">
        {formatUsdCompact(48620)} Nov
      </text>
    </svg>
  ),
  workflows: (
    <div className="flex items-center gap-1.5 text-[0.6875rem]">
      {[
        [Layers3, "Plan"],
        [Clock3, "Run"],
        [TriangleAlert, "Approve"],
        [Check, "Log"],
      ].map(([Icon, l], i) => {
        const I = Icon as typeof Check;
        return (
          <div key={l as string} className="flex flex-1 items-center gap-1.5">
            <span className="flex flex-1 flex-col items-center gap-1 rounded-control bg-surface py-2 shadow-card">
              <I className={cn("size-3.5", i === 2 ? "text-amber" : "text-accent-ink")} aria-hidden="true" />
              {l as string}
            </span>
            {i < 3 ? <span className="h-px w-2 bg-line-2" aria-hidden="true" /> : null}
          </div>
        );
      })}
    </div>
  ),
};

const wide = new Set(["procurement", "invoices", "intelligence", "workflows"]);

export function Capabilities() {
  return (
    <Section id="capabilities" labelledBy="capabilities-title" className="py-24 sm:py-28">
      <Container>
        <SectionHeading
          id="capabilities-title"
          kicker="Product"
          title="The administrative work, handled in one place."
          intro="Eight capabilities share one plan, one approval flow and one audit log. Each is marked as simulated in the demo or planned."
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((c) => (
            <li key={c.id} className={cn("reveal flex flex-col rounded-frame bg-surface p-2 shadow-card", wide.has(c.id) && "lg:col-span-2")}>
              <div className="dot-grid flex min-h-[9.5rem] items-center rounded-[14px] bg-canvas p-4" aria-hidden={c.id === "intelligence" ? undefined : true}>
                <div className="w-full">{visuals[c.id]}</div>
              </div>
              <div className="flex flex-1 flex-col p-3 pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[1.0625rem] font-medium tracking-[-0.015em]">{c.name}</h3>
                  <AvailabilityTag value={c.availability} />
                </div>
                <p className="mt-2 text-[0.875rem] leading-relaxed text-muted">{c.summary}</p>
                <p className="mt-auto pt-4 text-[0.875rem] font-medium text-accent-ink">{c.benefit}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
