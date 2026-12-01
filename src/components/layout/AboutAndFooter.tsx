import { brand, navLinks } from "@/lib/brand";
import { AvailabilityTag, Container, Logo, Section, SectionHeading } from "@/components/shared/ui";

const status = [
  { item: "Marketing site, workflow explorer and dashboard preview", value: "demo" as const, note: "Built and live on this page" },
  { item: "Agent runs, tool calls and approvals", value: "demo" as const, note: "Scripted in the browser with fictional data" },
  { item: "AI backend, orchestration and persistent workflow state", value: "planned" as const, note: "Not connected" },
  { item: "Accounting, banking, supplier and invoicing integrations", value: "planned" as const, note: "None exist yet" },
  { item: "Customers, partners and certifications", value: "planned" as const, note: "None yet. We will not claim any until they are real" },
];

export function About() {
  return (
    <Section id="about" labelledBy="about-title" className="py-24 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-2">
        <SectionHeading
          id="about-title"
          kicker="About"
          title="An honest look at where LedgerPilot is today."
          intro={`${brand.name} is an early-stage product concept for an operations agent that small businesses can actually trust with money-adjacent work. This site shows the intended experience; the list shows what is real.`}
        />
        <ul className="reveal divide-y divide-line rounded-frame bg-surface shadow-card">
          {status.map((s) => (
            <li key={s.item} className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-5">
              <div>
                <p className="text-[0.9375rem] font-medium">{s.item}</p>
                <p className="text-[0.8125rem] text-muted">{s.note}</p>
              </div>
              <AvailabilityTag value={s.value} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative border-t border-line">
      <Container className="grid gap-8 py-12 sm:grid-cols-[1fr_auto]">
        <div>
          <a href="#top" className="inline-flex items-center gap-2.5" aria-label={`${brand.name}, back to top`}>
            <Logo className="size-7" />
            <span className="text-[1.0625rem] font-medium tracking-[-0.02em]">{brand.name}</span>
          </a>
          <p className="mt-3 max-w-[28rem] text-[0.8125rem] leading-relaxed text-muted">
            Concept product site. All companies, people and figures shown are fictional. No real transactions are performed. Not accounting, tax or legal advice.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-[0.875rem]">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-muted hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#demo" className="text-muted hover:text-ink">
                Interactive demo
              </a>
            </li>
            <li>
              <a href={brand.repoUrl} className="text-muted hover:text-ink" rel="noopener">
                Source on GitHub
              </a>
            </li>
          </ul>
        </nav>
      </Container>
      <Container className="border-t border-line py-5 text-[0.75rem] text-muted">© {brand.year} {brand.name}. Provisional name.</Container>
    </footer>
  );
}
