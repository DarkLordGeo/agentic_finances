import { m } from "motion/react";
import { architectureLayers } from "@/data/content";
import { AvailabilityTag, Container, Section, SectionHeading } from "@/components/shared/ui";
import { useInViewOnce } from "@/hooks/useInView";
import { cn } from "@/lib/format";

export function Architecture() {
  const [ref, inView] = useInViewOnce<HTMLOListElement>("0px 0px -20% 0px");
  return (
    <Section id="architecture" labelledBy="architecture-title" className="py-24 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <SectionHeading
            id="architecture-title"
            kicker="Architecture"
            title="One agent in charge. Narrow tools underneath."
            intro="A single orchestrator owns the plan and the conversation. Specialists do focused work with limited access, and every consequential step passes a human approval layer that the model cannot bypass."
          />
          <div className="reveal mt-8 rounded-panel bg-surface p-5 text-[0.875rem] leading-relaxed text-muted shadow-card">
            <p className="font-medium text-ink">Proposed design, not a running system</p>
            <p className="mt-2">
              Today this site simulates the approval and verification steps in your browser. The orchestrator, specialists, integrations and audit store are the
              planned architecture. Whether each specialist becomes a skill or a sub-agent will be decided by testing, not assumed.
            </p>
          </div>
        </div>

        <ol ref={ref} className="relative" aria-label="Architecture layers, top to bottom">
          {architectureLayers.map((l, i) => (
            <li key={l.id} className="relative pb-3 pl-10 last:pb-0">
              {i < architectureLayers.length - 1 ? (
                <span className="absolute left-[13px] top-7 h-[calc(100%-4px)] w-0.5 overflow-hidden rounded-full bg-line" aria-hidden="true">
                  <m.span
                    className="block h-full w-full origin-top bg-accent"
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: inView ? 1 : 0 }}
                    transition={{ duration: 0.35, delay: 0.15 + i * 0.18, ease: "easeOut" }}
                  />
                </span>
              ) : null}
              <m.span
                className={cn(
                  "absolute left-0 top-3 grid size-7 place-items-center rounded-full font-mono text-[0.6875rem] shadow-control",
                  l.id === "approval" ? "bg-amber-soft text-amber-ink" : "bg-surface text-muted",
                )}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : {}}
                transition={{ duration: 0.3, delay: i * 0.18 }}
                aria-hidden="true"
              >
                {i + 1}
              </m.span>
              <m.div
                className={cn("rounded-panel bg-surface p-4 shadow-card", l.id === "approval" && "shadow-[0_0_0_1px_rgb(227_148_31/0.45)]")}
                initial={{ opacity: 0, x: 10 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.18, ease: [0.25, 1, 0.5, 1] }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[1rem] font-medium">{l.name}</h3>
                  <AvailabilityTag value={l.status} />
                </div>
                <p className="mt-0.5 text-[0.8125rem] font-medium text-accent-ink">{l.role}</p>
                <p className="mt-1.5 text-[0.875rem] leading-relaxed text-muted">{l.detail}</p>
              </m.div>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
