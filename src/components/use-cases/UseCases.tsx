import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Briefcase, Factory, ShoppingBag, Store, UtensilsCrossed } from "lucide-react";
import { useCases } from "@/data/content";
import { Container, Section, SectionHeading } from "@/components/shared/ui";
import { cn } from "@/lib/format";

const icons = { retail: Store, ecommerce: ShoppingBag, restaurant: UtensilsCrossed, services: Briefcase, manufacturing: Factory } as const;

export function UseCases() {
  const [active, setActive] = useState<string>(useCases[0].id);
  const current = useCases.find((u) => u.id === active) ?? useCases[0];

  return (
    <Section id="use-cases" labelledBy="use-cases-title" className="py-24 sm:py-28">
      <Container>
        <SectionHeading
          id="use-cases-title"
          kicker="Solutions"
          title="Built for businesses without a finance department."
          intro="The same agent adapts to how different small businesses buy, pay and keep records."
        />
        <div className="reveal mt-10 grid gap-4 lg:grid-cols-[16rem_1fr]">
          <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0" role="group" aria-label="Business types">
            {useCases.map((u) => {
              const Icon = icons[u.id];
              const on = u.id === active;
              return (
                <button
                  key={u.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(u.id)}
                  className={cn(
                    "flex shrink-0 items-center gap-3 rounded-control px-3.5 py-2.5 text-left text-[0.9375rem] transition-colors",
                    on ? "bg-surface font-medium shadow-card" : "text-muted hover:bg-surface/70 hover:text-ink",
                  )}
                >
                  <Icon className={cn("size-4", on ? "text-accent-ink" : "")} aria-hidden="true" />
                  {u.name}
                </button>
              );
            })}
          </div>
          <div className="rounded-frame bg-surface shadow-frame">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={current.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="grid gap-6 p-6 sm:p-8 md:grid-cols-2"
                aria-live="polite"
              >
                <div>
                  <h3 className="text-h3 font-medium">{current.name}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{current.situation}</p>
                  <p className="mt-6 text-[0.75rem] text-muted">A typical request</p>
                  <p className="mt-1.5 rounded-panel rounded-tl-chip bg-sunken px-4 py-3 text-[0.9375rem] shadow-inset">“{current.request}”</p>
                </div>
                <div className="rounded-panel bg-canvas p-5">
                  <p className="text-[0.875rem] font-medium">How the agent helps</p>
                  <ul className="mt-3 space-y-3">
                    {current.helps.map((h, i) => (
                      <m.li
                        key={h}
                        initial={{ opacity: 0, x: 6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 * i + 0.1 }}
                        className="flex gap-3 text-[0.9375rem] leading-snug"
                      >
                        <span className="mt-[0.5rem] size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        {h}
                      </m.li>
                    ))}
                  </ul>
                </div>
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </Section>
  );
}
