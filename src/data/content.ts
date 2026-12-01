import type { Capability } from "@/types";
import type { Availability } from "@/lib/brand";

export interface WorkflowStage {
  id: string;
  name: string;
  summary: string;
  actions: readonly string[];
  example: string;
  output: string;
  status: "done" | "running" | "waiting" | "queued";
}

/** The seven-stage lifecycle. `example` follows the 500-chair purchase end to end. */
export const workflowStages: readonly WorkflowStage[] = [
  {
    id: "understand",
    name: "Understand",
    summary: "You describe the outcome in plain language. The agent works out what done looks like.",
    actions: ["Identifies the goal and the people affected", "Pulls context: policies, past orders, budgets", "Asks for anything missing before starting"],
    example: "“500 chairs” becomes: ergonomic task chairs, delivered by Dec 22, under $70,000 including freight.",
    output: "Goal, constraints and context",
    status: "done",
  },
  {
    id: "plan",
    name: "Plan",
    summary: "The goal is broken into tasks with owners, dependencies and limits.",
    actions: ["Splits work into ordered tasks", "Chooses which tools each task needs", "Estimates cost and checks spending limits"],
    example: "6 tasks: confirm spec, request quotes, normalize costs, check budget, draft PO, request approval.",
    output: "Execution plan with dependencies",
    status: "done",
  },
  {
    id: "coordinate",
    name: "Coordinate",
    summary: "Each task goes to the specialist suited to it, with only the access that task needs.",
    actions: ["Procurement handles suppliers and quotes", "Finance checks budgets and costs", "Invoices and Tax admin handle documents"],
    example: "Procurement requests quotes while Finance checks Q4 capex in parallel.",
    output: "Assigned tasks with scoped permissions",
    status: "done",
  },
  {
    id: "execute",
    name: "Execute",
    summary: "Specialists call connected tools, and every result is written to the workflow record.",
    actions: ["Searches approved suppliers", "Compares landed cost, delivery and warranty", "Prepares documents and drafts transactions"],
    example: "3 quotes compared on total cost. Only Kestrel meets budget, deadline and warranty.",
    output: "Results, drafts and a recommendation",
    status: "done",
  },
  {
    id: "approve",
    name: "Request approval",
    summary: "Anything that spends money, contacts someone or shares data stops here and waits for you.",
    actions: ["Shows the exact action and amount", "Explains consequences and alternatives", "Waits for an authorized person, with no timeout to auto-approve"],
    example: "PO-2026-0418 for $68,000 sent to Dana Ortiz for approval, above the agent's $5,000 limit.",
    output: "A signed decision: approved or declined",
    status: "waiting",
  },
  {
    id: "verify",
    name: "Verify",
    summary: "After execution, results are checked against what was approved.",
    actions: ["Confirms totals and recipients match", "Detects failed or partial steps and retries safely", "Records who approved what, and when"],
    example: "PO total equals 500 × $136.00. Audit entry stored with approver and timestamp.",
    output: "Verified result and audit entry",
    status: "queued",
  },
  {
    id: "report",
    name: "Report",
    summary: "You get a short summary of what changed, what is still open and what to do next.",
    actions: ["Summarizes completed work and outcomes", "Lists unresolved items honestly", "Recommends next actions"],
    example: "Order placed, $1,360 early-payment discount flagged, chair color still to confirm.",
    output: "Report with open items",
    status: "queued",
  },
];

export const capabilities: readonly Capability[] = [
  {
    id: "procurement",
    name: "Intelligent procurement",
    summary: "Turns a request like “we need 500 chairs” into a specification, a supplier shortlist and a draft order.",
    benefit: "Purchases start from your policy and budget, not from a blank email.",
    availability: "demo",
  },
  {
    id: "supplier-comparison",
    name: "Supplier comparison",
    summary: "Normalizes quotes to total landed cost, delivery time and warranty so offers compare fairly.",
    benefit: "The cheapest unit price stops hiding freight and late delivery.",
    availability: "demo",
  },
  {
    id: "bulk",
    name: "Bulk purchasing",
    summary: "Finds quantity price breaks and checks whether a larger order actually saves money after storage and cash impact.",
    benefit: "Order sizes are chosen on numbers, not habit.",
    availability: "planned",
  },
  {
    id: "invoices",
    name: "Invoice management",
    summary: "Reads invoices, matches them to purchase orders and receipts, and holds anything that does not match.",
    benefit: "Overbilling is caught before payment, not at year end.",
    availability: "demo",
  },
  {
    id: "expenses",
    name: "Expense management",
    summary: "Categorizes card and bank transactions and flags duplicates and unusual spikes.",
    benefit: "Month-end review becomes a short list of exceptions.",
    availability: "demo",
  },
  {
    id: "tax",
    name: "Tax administration assistance",
    summary: "Organizes documents by your accountant's checklist and lists missing receipts. Your accountant makes every tax decision.",
    benefit: "Your accountant gets a complete, indexed package instead of a shoebox.",
    availability: "demo",
  },
  {
    id: "intelligence",
    name: "Business intelligence",
    summary: "Tracks spending by category and supplier over time and explains what changed and why.",
    benefit: "You see cost drift while you can still act on it.",
    availability: "planned",
  },
  {
    id: "workflows",
    name: "Automated workflows",
    summary: "Runs multi-step processes with dependencies, retries and approval checkpoints, and keeps a full record.",
    benefit: "Recurring admin runs the same way every time, with a trail.",
    availability: "planned",
  },
];

export interface ArchitectureLayer {
  id: string;
  name: string;
  role: string;
  detail: string;
  status: Availability;
}

export const architectureLayers: readonly ArchitectureLayer[] = [
  { id: "owner", name: "Business owner", role: "Sets goals, limits and approvers", detail: "Describes outcomes in plain language and configures who can approve what.", status: "concept" },
  { id: "orchestrator", name: "Central operations agent", role: "One point of contact", detail: "A single orchestrator owns the conversation and the plan, so there is always one accountable thread.", status: "concept" },
  { id: "planning", name: "Planning and orchestration", role: "Tasks, dependencies, state", detail: "Plans are stored as persistent workflow state, so a run can pause for days at an approval and resume exactly where it stopped.", status: "planned" },
  { id: "specialists", name: "Specialized capabilities", role: "Procurement, Finance, Invoices, Tax admin", detail: "Specialists can be skills or sub-agents with narrow instructions and narrow tool access. Which form each takes is an implementation choice, not a promise of many autonomous agents.", status: "planned" },
  { id: "tools", name: "Tools and integrations", role: "Accounting, banking data, suppliers, documents", detail: "Each integration is permission-scoped and read-only by default. None are connected today.", status: "planned" },
  { id: "approval", name: "Approval layer", role: "Human decision on consequential actions", detail: "Spending, messaging and sharing actions are paused until an authorized person approves. Limits are enforced outside the model.", status: "demo" },
  { id: "execution", name: "Execution and verification", role: "Do exactly what was approved, then check", detail: "Executed actions are compared against the approved request. Mismatches stop the run and alert a person.", status: "demo" },
  { id: "audit", name: "Audit log and reporting", role: "Who, what, when, why", detail: "Every tool call, approval and result is appended to an audit log that the agent cannot edit.", status: "planned" },
];

export const securityPrinciples = [
  { title: "Human approval for sensitive actions", body: "Payments, orders, vendor messages and document sharing always wait for an authorized person." },
  { title: "No silent financial transactions", body: "The agent never moves money on its own. Payment release stays in your bank, under your existing controls." },
  { title: "Explicit spending limits", body: "Per-agent, per-supplier and per-category limits are enforced in code, outside the model, and cannot be negotiated in chat." },
  { title: "Permission-based integrations", body: "Each connection gets the narrowest scope that works, read-only by default, and can be revoked at any time." },
  { title: "Clear action history", body: "Every step shows what the agent did, which tool it used, what came back and who approved it." },
  { title: "Auditability", body: "Records are append-only and exportable, so your accountant or auditor can trace any number back to its source." },
  { title: "Data minimization", body: "Specialists receive only the fields a task needs. Documents are not used to train models." },
  { title: "Secure credential handling", body: "Credentials stay in a managed secrets store and are never placed in prompts, logs or the browser." },
  { title: "Failure handling", body: "Failed or partial steps stop the run, roll back drafts where possible and tell you exactly what happened." },
] as const;

export const useCases = [
  {
    id: "retail",
    name: "Small retail",
    situation: "Two shops, seasonal stock, suppliers who invoice by email.",
    request: "Reorder our ten best sellers before the holiday rush.",
    helps: [
      "Compares reorder quotes against last season's prices",
      "Matches supplier invoices to deliveries before payment",
      "Shows margin impact of each supplier change",
    ],
  },
  {
    id: "ecommerce",
    name: "E-commerce",
    situation: "High transaction volume across payment processors, ad platforms and shipping carriers.",
    request: "Why did our costs per order go up last month?",
    helps: ["Categorizes thousands of small transactions", "Separates shipping, ad and platform fees per order", "Flags carrier surcharges and duplicate subscriptions"],
  },
  {
    id: "restaurant",
    name: "Restaurant",
    situation: "Daily food deliveries, tight margins, invoices that change weekly.",
    request: "Check this week's produce invoices against what we ordered.",
    helps: ["Catches price changes between order and invoice", "Tracks supplier price trends for key ingredients", "Organizes receipts for the accountant each month"],
  },
  {
    id: "services",
    name: "Professional services",
    situation: "A team of consultants with travel, software and subcontractor costs.",
    request: "Get our expenses ready for the quarterly close.",
    helps: ["Categorizes travel and software spend by client", "Lists missing receipts with the person responsible", "Prepares a close summary for review"],
  },
  {
    id: "manufacturing",
    name: "Small manufacturing",
    situation: "Raw materials bought in bulk, long lead times, quantity price breaks.",
    request: "Should we order six months of aluminum now or monthly?",
    helps: ["Models bulk price breaks against cash and storage", "Compares supplier lead times and reliability", "Drafts the purchase order for approval"],
  },
] as const;
