import { useRef, useState } from "react";
import { FileStack, PackageSearch, ReceiptText, ScrollText } from "lucide-react";
import { scenarios } from "@/data/scenarios";
import { Container, DemoNotice, Section, SectionHeading } from "@/components/shared/ui";
import { cn } from "@/lib/format";
import { DemoRun } from "./DemoRun";

const icons = { "office-chairs": PackageSearch, "expense-review": ReceiptText, "invoice-matching": FileStack, "tax-package": ScrollText } as const;

export function AgentDemo() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [runKey, setRunKey] = useState(0);
  const pickerRef = useRef<HTMLDivElement>(null);
  const active = scenarios.find((s) => s.id === activeId) ?? null;

  const choose = (id: string) => {
    setActiveId(id);
    setRunKey((k) => k + 1);
  };
  const restart = () => {
    setActiveId(null);
    pickerRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
  };

  return (
    <Section id="demo" labelledBy="demo-title" className="py-24 sm:py-28">
      <Container>
        <SectionHeading
          id="demo-title"
          kicker="Interactive demo"
          title="Give the agent a request."
          intro="Pick a request and watch the agent interpret it, plan, call tools and stop for your approval. You make the final call."
        />
        <DemoNotice className="reveal mt-6">
          Interactive product demonstration with fictional data. Nothing is purchased, sent or paid, and no real records are accessed.
        </DemoNotice>

        <div className="mt-10 overflow-hidden rounded-frame bg-surface shadow-frame">
          <div ref={pickerRef} className="border-b border-line p-3 sm:p-4" role="group" aria-label="Sample requests">
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {scenarios.map((s) => {
                const Icon = icons[s.id as keyof typeof icons] ?? PackageSearch;
                const on = s.id === activeId;
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => choose(s.id)}
                    className={cn(
                      "flex items-start gap-3 rounded-control p-3 text-left transition-[background-color,box-shadow] duration-[var(--duration-fast)]",
                      on ? "bg-accent-soft shadow-[0_0_0_1px_var(--color-accent)]" : "bg-canvas hover:bg-sunken",
                    )}
                  >
                    <span className={cn("grid size-8 shrink-0 place-items-center rounded-chip shadow-control", on ? "bg-accent-ink text-white" : "bg-surface text-muted")}>
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-[0.875rem] font-medium">{s.shortLabel}</span>
                      <span className="mt-0.5 block text-[0.75rem] leading-snug text-muted">“{s.request}”</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {active ? (
            <DemoRun key={`${active.id}-${runKey}`} scenario={active} onRestart={restart} />
          ) : (
            <div className="dot-grid grid min-h-[22rem] place-items-center p-8 text-center">
              <div>
                <p className="text-[1.0625rem] font-medium">Choose a request above to start a run.</p>
                <p className="mx-auto mt-2 max-w-[28rem] text-[0.875rem] text-muted">
                  Each run is scripted and deterministic, so you see the same steps every time. The 500-chair purchase includes a full supplier comparison.
                </p>
              </div>
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
}
