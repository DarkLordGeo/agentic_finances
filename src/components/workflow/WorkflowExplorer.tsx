import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useInViewOnce } from "@/hooks/useInView";
import { Pause, Play } from "lucide-react";
import { workflowStages, type WorkflowStage } from "@/data/content";
import { Container, Section, SectionHeading } from "@/components/shared/ui";
import { cn } from "@/lib/format";
import { StageVisual } from "./StageVisual";

const stageTone: Record<WorkflowStage["status"], { dot: string; label: string }> = {
  done: { dot: "bg-accent", label: "Completed in the example" },
  running: { dot: "bg-accent", label: "Running" },
  waiting: { dot: "bg-amber", label: "Paused for approval in the example" },
  queued: { dot: "bg-line-2", label: "Runs after approval" },
};

const AUTOPLAY_MS = 4200;

export function WorkflowExplorer() {
  const [selected, setSelected] = useState(0);
  // null until the visitor takes control; until then autoplay follows visibility.
  const [manual, setManual] = useState<boolean | null>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const last = workflowStages.length - 1;
  const reduce = useReducedMotion();
  const [trackRef, inView] = useInViewOnce<HTMLDivElement>("0px 0px -25% 0px");

  // Autoplay only on wide screens: on phones the panel sits inline and moving it would shift the page.
  const [wide] = useState(() => typeof window !== "undefined" && window.matchMedia("(min-width: 64rem)").matches);
  const playing = manual ?? (inView && !reduce && wide);

  // Advance one stage at a time; loop back to the start until someone takes control.
  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => setSelected(selected >= last ? 0 : selected + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [playing, selected, last]);

  const select = (i: number) => {
    setManual(false);
    setSelected(i);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const map: Record<string, number> = {
      ArrowRight: Math.min(i + 1, last),
      ArrowDown: Math.min(i + 1, last),
      ArrowLeft: Math.max(i - 1, 0),
      ArrowUp: Math.max(i - 1, 0),
      Home: 0,
      End: last,
    };
    const next = map[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next);
    buttons.current[next]?.focus();
  };

  const stage = workflowStages[selected];
  if (!stage) return null;
  const progress = (selected / last) * 100;

  return (
    <Section id="workflow" labelledBy="workflow-title" className="py-24 sm:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            id="workflow-title"
            kicker="How it works"
            title="From business goal to completed work."
            intro="Every request moves through the same seven stages. Follow one purchase of 500 office chairs from the first message to the final report, or select any stage."
          />
          <button
            type="button"
            onClick={() => {
              setManual(!playing);
            }}
            className="inline-flex h-10 items-center gap-2 rounded-control bg-surface px-4 text-[0.875rem] font-medium shadow-control hover:bg-sunken"
            aria-pressed={playing}
          >
            {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
            {playing ? "Pause walkthrough" : "Play the walkthrough"}
          </button>
        </div>

        <div ref={trackRef} className="relative mt-14">
          <div className="absolute left-3 right-3 top-[11px] hidden h-0.5 rounded-full bg-line lg:block" aria-hidden="true">
            <div
              className="relative h-full rounded-full bg-accent transition-[width] duration-[900ms] ease-[var(--ease-out-quart)]"
              style={{ width: `${progress}%` }}
            >
              {playing ? <span className="track-comet absolute right-0 top-1/2 h-0.5 w-16 -translate-y-1/2" /> : null}
            </div>
          </div>

          <div className="grid lg:grid-cols-7 lg:gap-x-3">
            {workflowStages.map((s, i) => {
              const active = i === selected;
              const passed = i <= selected;
              return (
                <div key={s.id} className="relative" style={{ order: i * 2 }}>
                  {i < last ? (
                    <span
                      className={cn("absolute left-[11px] top-8 h-[calc(100%-12px)] w-0.5 rounded-full lg:hidden", i < selected ? "bg-accent" : "bg-line")}
                      aria-hidden="true"
                    />
                  ) : null}
                  <button
                    ref={(el) => {
                      buttons.current[i] = el;
                    }}
                    type="button"
                    aria-pressed={active}
                    aria-controls="workflow-stage-panel"
                    onClick={() => select(i)}
                    onKeyDown={(e) => onKeyDown(e, i)}
                    className="group relative flex w-full items-start gap-4 py-3 text-left lg:flex-col lg:gap-3 lg:py-0"
                  >
                    <span
                      className={cn(
                        "relative z-10 grid size-6 shrink-0 place-items-center rounded-full bg-surface shadow-control transition-transform duration-[var(--duration-base)]",
                        active && "scale-110 shadow-[0_0_0_1px_var(--color-accent),0_0_0_5px_var(--color-accent-soft)]",
                      )}
                      aria-hidden="true"
                    >
                      <span className={cn("size-2 rounded-full transition-colors", passed ? "bg-accent" : "bg-line-2")} />
                    </span>
                    <span className="min-w-0">
                      <span className="tnum block font-mono text-[0.6875rem] text-muted">0{i + 1}</span>
                      <span
                        className={cn(
                          "block text-[1.0625rem] font-medium tracking-[-0.015em] transition-colors",
                          active ? "text-ink" : "text-muted group-hover:text-ink",
                        )}
                      >
                        {s.name}
                      </span>
                      <span className="mt-1 hidden text-[0.8125rem] leading-snug text-muted lg:block">{s.output}</span>
                    </span>
                  </button>
                </div>
              );
            })}

            <div
              id="workflow-stage-panel"
              className="order-(--panel-order) col-span-full mb-4 mt-1 lg:order-last lg:mb-0 lg:mt-10"
              style={{ "--panel-order": selected * 2 + 1 } as CSSProperties}
              aria-live="polite"
            >
              <div className="overflow-hidden rounded-frame bg-surface shadow-frame">
                <AnimatePresence mode="wait" initial={false}>
                  <m.div
                    key={stage.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
                  >
                    <div className="p-5 sm:p-8">
                      <p className="font-mono text-[0.75rem] text-muted">
                        Stage {selected + 1} of {last + 1}
                      </p>
                      <h3 className="mt-2 text-h3 font-medium">{stage.name}</h3>
                      <p className="mt-3 text-[1rem] leading-relaxed text-muted">{stage.summary}</p>
                      <ul className="mt-5 space-y-2">
                        {stage.actions.map((a) => (
                          <li key={a} className="flex gap-3 text-[0.9375rem] leading-snug">
                            <span className="mt-[0.5rem] size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                            {a}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-6 border-t border-line pt-4 text-[0.875rem] leading-relaxed text-muted">
                        <span className="font-medium text-ink">In the example: </span>
                        {stage.example}
                      </p>
                      <p className="mt-3 inline-flex items-center gap-2 text-[0.8125rem] text-muted">
                        <span className={cn("size-2 rounded-full", stageTone[stage.status].dot)} aria-hidden="true" />
                        {stageTone[stage.status].label}
                      </p>
                      {playing ? (
                        <div className="mt-5 h-0.5 overflow-hidden rounded-full bg-sunken" aria-hidden="true">
                          <m.div
                            className="h-full origin-left bg-accent"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
                          />
                        </div>
                      ) : null}
                    </div>
                    <div className="dot-grid border-t border-line bg-canvas p-4 sm:p-8 lg:border-l lg:border-t-0">
                      <div className="flex h-full min-h-[15rem] items-center">
                        <div className="w-full">
                          <StageVisual stageId={stage.id} />
                        </div>
                      </div>
                    </div>
                  </m.div>
                </AnimatePresence>
              </div>
              <div className="mt-4 flex justify-between gap-3">
                <button
                  type="button"
                  onClick={() => select(Math.max(selected - 1, 0))}
                  disabled={selected === 0}
                  className="h-9 rounded-control px-3 text-[0.875rem] text-muted hover:bg-surface hover:text-ink disabled:opacity-40"
                >
                  Previous stage
                </button>
                <button
                  type="button"
                  onClick={() => select(Math.min(selected + 1, last))}
                  disabled={selected === last}
                  className="h-9 rounded-control bg-surface px-3 text-[0.875rem] font-medium shadow-control hover:bg-sunken disabled:opacity-40"
                >
                  Next stage
                </button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
