import { ButtonLink, Container } from "@/components/shared/ui";
import { brand } from "@/lib/brand";
import { HeroConsole } from "./HeroConsole";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pb-20 pt-14 sm:pt-20">
      <Container className="relative">
        <div className="mx-auto max-w-[50rem] text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1 text-[0.8125rem] text-muted shadow-control">
            <span className="pulse-dot size-1.5 rounded-full bg-accent" aria-hidden="true" />
            In early development, now taking early-access requests
          </p>
          <h1 id="hero-title" className="mt-7 text-display font-medium text-ink">
            <span className="block">Your business operations.</span>
            <span className="block text-accent-ink">One intelligent agent.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[36rem] text-lede text-muted text-pretty">
            From bulk purchasing to invoices and financial administration, one AI agent coordinates the work behind your business.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="#demo">Explore the agent</ButtonLink>
            <ButtonLink href="#workflow" variant="secondary">
              See how it works
            </ButtonLink>
          </div>
        </div>

        <div className="relative mt-14 sm:mt-16">
          <div
            className="dot-grid pointer-events-none absolute -inset-x-6 -inset-y-8 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]"
            aria-hidden="true"
          />
          <HeroConsole />
          <p className="relative mt-6 text-center text-[0.8125rem] text-muted">
            {brand.name} is a concept. The preview above is a scripted run on fictional data; nothing is purchased.
          </p>
        </div>
      </Container>
    </section>
  );
}
