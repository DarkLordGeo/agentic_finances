import { Ban, Eye, FileLock2, Gauge, History, KeyRound, ListChecks, LifeBuoy, UserCheck } from "lucide-react";
import { securityPrinciples } from "@/data/content";
import { Container, Section, SectionHeading } from "@/components/shared/ui";

const icons = [UserCheck, Ban, Gauge, KeyRound, History, ListChecks, Eye, FileLock2, LifeBuoy];

export function Security() {
  return (
    <Section id="security" labelledBy="security-title" className="py-24 sm:py-28">
      <Container>
        <SectionHeading
          id="security-title"
          kicker="Security and trust"
          title="It asks before it acts. Every time."
          intro="These are the design principles the product is being built on. They are commitments for the product, not claims about certifications or audits, which do not exist yet."
        />
        <ul className="mt-12 grid overflow-hidden rounded-frame bg-surface shadow-card sm:grid-cols-2 lg:grid-cols-3">
          {securityPrinciples.map((p, i) => {
            const Icon = icons[i] ?? UserCheck;
            return (
              <li key={p.title} className="reveal border-b border-line p-6 sm:border-r sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0">
                <span className="grid size-9 place-items-center rounded-control bg-canvas text-accent-ink shadow-control">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-[1rem] font-medium">{p.title}</h3>
                <p className="mt-1.5 text-[0.875rem] leading-relaxed text-muted">{p.body}</p>
              </li>
            );
          })}
        </ul>
        <p className="reveal mt-6 max-w-[48rem] rounded-control bg-amber-soft px-4 py-3 text-[0.875rem] leading-relaxed text-amber-ink">
          LedgerPilot assists with financial and tax administration. It does not replace professional accounting, tax or legal advice, and it does not guarantee
          tax compliance. Tax rules depend on your jurisdiction and should be verified by a qualified professional.
        </p>
      </Container>
    </Section>
  );
}
