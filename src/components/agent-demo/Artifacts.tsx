import { Check, CircleAlert, FileWarning, TriangleAlert } from "lucide-react";
import type { ScenarioArtifact } from "@/types";
import { cn, formatInt, formatPct, formatUsd, formatUsdCents } from "@/lib/format";

function SupplierComparison({ a }: { a: Extract<ScenarioArtifact, { kind: "supplier-comparison" }> }) {
  const rows = a.offers.map((o) => ({ ...o, total: o.unitPrice * a.quantity + o.freight }));
  return (
    <div>
      <p className="text-[0.8125rem] text-muted">
        {formatInt(a.quantity)} units, budget {formatUsd(a.budget)}, delivery within {a.deadlineDays} business days
      </p>
      {/* Table on wider screens */}
      <div className="mt-3 hidden overflow-hidden rounded-control shadow-card sm:block">
        <table className="tnum w-full text-left text-[0.8125rem]">
          <caption className="sr-only">{a.title}</caption>
          <thead className="bg-canvas text-muted">
            <tr>
              <th scope="col" className="px-3 py-2 font-medium">Supplier</th>
              <th scope="col" className="px-3 py-2 text-right font-medium">Unit price</th>
              <th scope="col" className="px-3 py-2 text-right font-medium">Freight</th>
              <th scope="col" className="px-3 py-2 text-right font-medium">Total</th>
              <th scope="col" className="px-3 py-2 text-right font-medium">Delivery</th>
              <th scope="col" className="px-3 py-2 text-right font-medium">Warranty</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line bg-surface">
            {rows.map((r) => {
              const rec = r.supplier === a.recommended;
              return (
                <tr key={r.supplier} className={rec ? "bg-accent-soft/60" : undefined}>
                  <th scope="row" className="px-3 py-2.5 font-medium">
                    <span className="flex items-center gap-2">
                      {r.supplier}
                      {rec ? <span className="rounded-full bg-accent-ink px-2 py-0.5 text-[0.6875rem] text-white">Recommended</span> : null}
                    </span>
                    <span className="block text-[0.75rem] font-normal text-muted">{r.note}</span>
                  </th>
                  <td className="px-3 py-2.5 text-right">{formatUsdCents(r.unitPrice)}</td>
                  <td className="px-3 py-2.5 text-right">{r.freight ? formatUsd(r.freight) : "Included"}</td>
                  <td className={cn("px-3 py-2.5 text-right font-medium", r.total > a.budget && "text-alert-ink")}>{formatUsd(r.total)}</td>
                  <td className={cn("px-3 py-2.5 text-right", r.deliveryDays > a.deadlineDays && "text-alert-ink")}>{r.deliveryDays} days</td>
                  <td className="px-3 py-2.5 text-right">{r.warrantyYears} yr</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {/* Stacked rows on phones */}
      <ul className="mt-3 space-y-2 sm:hidden">
        {rows.map((r) => {
          const rec = r.supplier === a.recommended;
          return (
            <li key={r.supplier} className={cn("rounded-control p-3 shadow-card", rec ? "bg-accent-soft/60" : "bg-surface")}>
              <p className="flex flex-wrap items-center gap-2 text-[0.875rem] font-medium">
                {r.supplier}
                {rec ? <span className="rounded-full bg-accent-ink px-2 py-0.5 text-[0.6875rem] text-white">Recommended</span> : null}
              </p>
              <dl className="tnum mt-2 grid grid-cols-3 gap-2 text-[0.75rem]">
                <div>
                  <dt className="text-muted">Total</dt>
                  <dd className={cn("font-medium", r.total > a.budget && "text-alert-ink")}>{formatUsd(r.total)}</dd>
                </div>
                <div>
                  <dt className="text-muted">Delivery</dt>
                  <dd className={cn(r.deliveryDays > a.deadlineDays && "text-alert-ink")}>{r.deliveryDays} days</dd>
                </div>
                <div>
                  <dt className="text-muted">Unit</dt>
                  <dd>{formatUsdCents(r.unitPrice)}</dd>
                </div>
              </dl>
              <p className="mt-2 text-[0.75rem] text-muted">{r.note}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ExpenseReview({ a }: { a: Extract<ScenarioArtifact, { kind: "expense-review" }> }) {
  const max = Math.max(...a.categories.map((c) => c.amount));
  return (
    <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
      <div className="rounded-control bg-surface p-4 shadow-card">
        <p className="tnum text-[0.8125rem] text-muted">
          {a.period}: <span className="font-medium text-ink">{formatUsd(a.total)}</span> across {a.transactions} transactions
        </p>
        <ul className="mt-3 space-y-2.5">
          {a.categories.map((c) => (
            <li key={c.name} className="text-[0.8125rem]">
              <div className="tnum flex justify-between gap-2">
                <span>{c.name}</span>
                <span>
                  {formatUsd(c.amount)}{" "}
                  <span className={cn("ml-1", c.change >= 30 ? "text-alert-ink" : "text-muted")}>{formatPct(c.change)}</span>
                </span>
              </div>
              <div className="mt-1 h-1.5 rounded-full bg-sunken">
                <div className={cn("h-full rounded-full", c.change >= 30 ? "bg-amber" : "bg-accent")} style={{ width: `${(c.amount / max) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
      <ul className="space-y-2.5">
        {a.flags.map((f) => (
          <li key={f.label} className="rounded-control bg-surface p-3.5 shadow-card">
            <p className="flex items-start gap-2 text-[0.875rem] font-medium">
              <TriangleAlert className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden="true" />
              {f.label}
            </p>
            <p className="tnum mt-1 pl-6 text-[0.8125rem] text-muted">
              {formatUsd(f.amount)}. {f.reason}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

const invoiceTone = {
  matched: { icon: Check, cls: "text-accent-ink", label: "Matched" },
  mismatch: { icon: CircleAlert, cls: "text-amber-ink", label: "Price mismatch" },
  "missing-po": { icon: FileWarning, cls: "text-alert-ink", label: "Missing PO" },
} as const;

function InvoiceMatch({ a }: { a: Extract<ScenarioArtifact, { kind: "invoice-match" }> }) {
  return (
    <ul className="divide-y divide-line overflow-hidden rounded-control bg-surface shadow-card">
      {a.rows.map((r) => {
        const t = invoiceTone[r.status];
        const Icon = t.icon;
        return (
          <li key={r.invoice} className="tnum grid grid-cols-[1fr_auto] gap-x-3 gap-y-0.5 px-3.5 py-2.5 text-[0.8125rem] sm:grid-cols-[7rem_1fr_6rem_8rem]">
            <span className="font-mono text-[0.75rem] text-muted sm:self-center">{r.invoice}</span>
            <span className="order-3 col-span-2 sm:order-none sm:col-span-1">
              <span className="font-medium">{r.supplier}</span>
              <span className="block text-[0.75rem] text-muted">
                {r.po ?? "No PO"}. {r.note}
              </span>
            </span>
            <span className="text-right font-medium sm:self-center">{formatUsd(r.amount)}</span>
            <span className={cn("order-4 col-span-2 flex items-center gap-1.5 sm:order-none sm:col-span-1 sm:justify-end sm:self-center", t.cls)}>
              <Icon className="size-3.5" aria-hidden="true" />
              {t.label}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

const taxTone = {
  complete: "bg-accent-soft text-accent-ink",
  missing: "bg-alert-soft text-alert-ink",
  review: "bg-amber-soft text-amber-ink",
} as const;
const taxLabel = { complete: "Complete", missing: "Missing items", review: "Accountant to review" } as const;

function TaxPackage({ a }: { a: Extract<ScenarioArtifact, { kind: "tax-package" }> }) {
  return (
    <div>
      <ul className="grid gap-2 sm:grid-cols-2">
        {a.groups.map((g) => (
          <li key={g.name} className="rounded-control bg-surface p-3 shadow-card">
            <div className="flex items-start justify-between gap-2">
              <p className="text-[0.8125rem] font-medium">{g.name}</p>
              <span className="tnum text-[0.8125rem] text-muted">{g.count}</span>
            </div>
            <p className="mt-1 text-[0.75rem] text-muted">{g.note}</p>
            <span className={cn("mt-2 inline-flex rounded-full px-2 py-0.5 text-[0.6875rem] font-medium", taxTone[g.status])}>{taxLabel[g.status]}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[0.75rem] text-muted">
        Organizing documents is administrative help only. Tax treatment depends on your jurisdiction and is decided by your accountant.
      </p>
    </div>
  );
}

export function ArtifactView({ artifact }: { artifact: ScenarioArtifact }) {
  switch (artifact.kind) {
    case "supplier-comparison":
      return <SupplierComparison a={artifact} />;
    case "expense-review":
      return <ExpenseReview a={artifact} />;
    case "invoice-match":
      return <InvoiceMatch a={artifact} />;
    case "tax-package":
      return <TaxPackage a={artifact} />;
  }
}
