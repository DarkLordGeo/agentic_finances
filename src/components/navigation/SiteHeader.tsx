import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { brand, navLinks, primaryCta } from "@/lib/brand";
import { ButtonLink, Container, Logo } from "@/components/shared/ui";
import { cn } from "@/lib/format";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 64rem)");
    const onResize = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onResize);
    document.documentElement.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onResize);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/85 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-chip focus:bg-surface focus:px-3 focus:py-2 focus:text-ink focus:shadow-control"
      >
        Skip to content
      </a>
      <Container className="flex h-16 items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-2.5 text-ink" aria-label={`${brand.name} home`}>
          <Logo className="size-7" />
          <span className="text-[1.0625rem] font-semibold tracking-[-0.02em]">{brand.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-chip px-3 py-2 text-[0.9375rem] text-muted transition-colors duration-[var(--duration-fast)] hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden sm:block">
            <ButtonLink href={primaryCta.href} variant="primary" className="h-10 px-4 text-[0.875rem]">
              {primaryCta.label}
            </ButtonLink>
          </span>
          <button
            ref={toggleRef}
            type="button"
            className="grid size-10 place-items-center rounded-control text-ink hover:bg-sunken lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </Container>

      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className={cn("lg:hidden border-t border-line bg-canvas", open && "h-[calc(100dvh-4rem)] overflow-y-auto")}
      >
        <nav aria-label="Mobile">
          <Container className="py-4">
            <ul className="divide-y divide-line">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={() => setOpen(false)} className="block py-4 text-[1.375rem] font-medium tracking-[-0.02em] text-ink">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <ButtonLink href={primaryCta.href} variant="primary" className="mt-6 w-full" onClick={() => setOpen(false)}>
              {primaryCta.label}
            </ButtonLink>
          </Container>
        </nav>
      </div>
    </header>
  );
}
