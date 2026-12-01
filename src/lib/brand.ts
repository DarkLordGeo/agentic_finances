/**
 * Single source of truth for brand and site-level copy.
 * Rename the product by editing this file (plus index.html meta and public/ assets).
 */
export const brand = {
  name: "LedgerPilot",
  tagline: "The operations agent for small and mid-sized businesses",
  description:
    "LedgerPilot is a concept for an AI operations agent that plans and coordinates procurement, invoices, expenses and tax paperwork for small businesses, with human approval before anything consequential.",
  repoUrl: "https://github.com/DarkLordGeo/agentic_finances",
  siteUrl: "https://darklordgeo.github.io/agentic_finances/",
  year: 2026,
} as const;

export const navLinks = [
  { label: "Product", href: "#capabilities" },
  { label: "How it works", href: "#workflow" },
  { label: "Solutions", href: "#use-cases" },
  { label: "Security", href: "#security" },
  { label: "About", href: "#about" },
] as const;

export const primaryCta = { label: "Get early access", href: "#early-access" } as const;

/** Status labels used consistently wherever we describe what exists. */
export const availability = {
  demo: "Simulated in this demo",
  planned: "Planned",
  concept: "Concept",
} as const;

export type Availability = keyof typeof availability;
