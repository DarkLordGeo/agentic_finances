import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { Hero } from "@/components/hero/Hero";
import { WorkflowExplorer } from "@/components/workflow/WorkflowExplorer";
import { AgentDemo } from "@/components/agent-demo/AgentDemo";
import { Capabilities } from "@/components/capabilities/Capabilities";
import { DashboardPreview } from "@/components/dashboard/DashboardPreview";
import { Architecture } from "@/components/architecture/Architecture";
import { Security } from "@/components/security/Security";
import { UseCases } from "@/components/use-cases/UseCases";
import { EarlyAccess } from "@/components/cta/EarlyAccess";
import { About, SiteFooter } from "@/components/layout/AboutAndFooter";
import { useRevealOnScroll } from "@/hooks/useReveal";

export function App() {
  useRevealOnScroll();
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <SiteHeader />
        <div className="relative overflow-x-clip">
          {/* Page guide lines framing the content column */}
          <div
            className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-full max-w-[1200px] -translate-x-1/2 border-x border-line md:block"
            aria-hidden="true"
          />
          <main id="main" className="relative">
            <Hero />
            <WorkflowExplorer />
            <AgentDemo />
            <Capabilities />
            <DashboardPreview />
            <Architecture />
            <Security />
            <UseCases />
            <About />
            <EarlyAccess />
          </main>
          <SiteFooter />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
