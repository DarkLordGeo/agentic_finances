import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Check, CircleDashed, Hourglass, LoaderCircle, TriangleAlert } from "lucide-react";
import { availability, type Availability } from "@/lib/brand";
import { cn } from "@/lib/format";
import type { StepStatus } from "@/types";

type Variant = "primary" | "secondary" | "dark";

const variants: Record<Variant, string> = {
  primary: "bg-accent-ink text-white shadow-accent hover:brightness-110",
  secondary: "bg-surface text-ink shadow-control hover:bg-sunken",
  dark: "bg-ink text-white shadow-control hover:bg-black",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-control px-5 h-11 text-[0.9375rem] font-medium tracking-[-0.01em] transition-[background-color,filter,transform] duration-[var(--duration-fast)] active:translate-y-px disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap select-none";

export function ButtonLink({ variant = "primary", className, children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant }) {
  return (
    <a className={cn(base, variants[variant], className)} {...props}>
      {children}
    </a>
  );
}

export function Button({
  variant = "primary",
  className,
  children,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button type={type} className={cn(base, variants[variant], className)} {...props}>
      {children}
    </button>
  );
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1200px] px-5 sm:px-8", className)}>{children}</div>;
}

/** Small cross marker drawn where a section rule meets the page guide lines. */
function Cross({ side }: { side: "left" | "right" }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute -top-[5px] hidden size-[9px] md:block",
        side === "left" ? "-left-[4.5px]" : "-right-[4.5px]",
        "before:absolute before:left-1/2 before:top-0 before:h-full before:w-px before:-translate-x-1/2 before:bg-subtle",
        "after:absolute after:left-0 after:top-1/2 after:h-px after:w-full after:-translate-y-1/2 after:bg-subtle",
      )}
    />
  );
}

/** A page section framed by a top rule with cross markers on the guide lines. */
export function Section({
  id,
  labelledBy,
  children,
  className,
}: {
  id?: string;
  labelledBy: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("relative border-t border-line", className)}>
      <div className="pointer-events-none absolute inset-x-0 top-0">
        <div className="relative mx-auto max-w-[1200px]">
          <Cross side="left" />
          <Cross side="right" />
        </div>
      </div>
      {children}
    </section>
  );
}

/** Small numbered marker for genuinely sequential sections of the page. */
export function Kicker({ children }: { children: ReactNode }) {
  return <p className="mb-5 font-mono text-[0.75rem] text-muted">{children}</p>;
}

export function SectionHeading({
  id,
  kicker,
  title,
  intro,
  className,
  center = false,
}: {
  id: string;
  kicker?: string;
  title: string;
  intro?: ReactNode;
  className?: string;
  center?: boolean;
}) {
  return (
    <div className={cn("reveal max-w-[44rem]", center && "mx-auto text-center", className)}>
      {kicker ? <Kicker>{kicker}</Kicker> : null}
      <h2 id={id} className="text-h2 font-medium text-ink text-balance">
        {title}
      </h2>
      {intro ? <p className={cn("mt-5 text-lede text-muted text-pretty", center ? "mx-auto max-w-[36rem]" : "max-w-[38rem]")}>{intro}</p> : null}
    </div>
  );
}

export function AvailabilityTag({ value }: { value: Availability }) {
  const tone = value === "demo" ? "text-accent-ink bg-accent-soft" : "text-muted bg-sunken";
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.75rem] font-medium whitespace-nowrap", tone)}>
      <span className={cn("size-1.5 rounded-full", value === "demo" ? "bg-accent" : "bg-subtle")} aria-hidden="true" />
      {availability[value]}
    </span>
  );
}

export function StatusIcon({ status, className }: { status: StepStatus; className?: string }) {
  const size = cn("size-4 shrink-0", className);
  switch (status) {
    case "done":
      return (
        <span className={cn("grid size-4 shrink-0 place-items-center rounded-full bg-accent text-white", className)} aria-hidden="true">
          <Check className="size-2.5" strokeWidth={3.5} />
        </span>
      );
    case "running":
      return <LoaderCircle className={cn(size, "spin text-accent-ink")} aria-hidden="true" />;
    case "waiting":
      return <Hourglass className={cn(size, "text-amber")} aria-hidden="true" />;
    case "blocked":
      return <TriangleAlert className={cn(size, "text-alert")} aria-hidden="true" />;
    default:
      return <CircleDashed className={cn(size, "text-subtle")} aria-hidden="true" />;
  }
}


export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" className={className} aria-hidden="true" focusable="false">
      <rect width="28" height="28" rx="7" fill="var(--color-accent-ink)" />
      <path d="M7 9h14M7 14h10M7 19h6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="19.5" cy="19" r="2.3" fill="#fff" />
    </svg>
  );
}

export function DemoNotice({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("inline-flex items-start gap-2 rounded-control bg-amber-soft px-3 py-2 text-[0.8125rem] leading-snug text-amber-ink", className)}>
      {children}
    </p>
  );
}

/** White raised panel used for product UI frames. `halo` adds the canvas-colored outer ring. */
export function Frame({ children, className, halo = true }: { children: ReactNode; className?: string; halo?: boolean }) {
  return <div className={cn("relative rounded-frame bg-surface", halo ? "shadow-frame" : "shadow-card", className)}>{children}</div>;
}
