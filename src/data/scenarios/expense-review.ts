import type { Scenario } from "@/types";

export const expenseReview: Scenario = {
  id: "expense-review",
  shortLabel: "Review this month's expenses",
  request: "Review this month's business expenses.",
  interpretation: {
    goal: "Categorize November spending, surface anything unusual and summarize it against October.",
    constraints: ["Period: Nov 1 – Nov 30, 2026", "Use the existing chart of accounts", "Do not change any booked entries"],
    context: ["214 card and bank transactions imported from the sample ledger", "October total: $45,140"],
  },
  plan: [
    { id: "p1", title: "Load November transactions", specialist: "Finance" },
    { id: "p2", title: "Categorize against the chart of accounts", specialist: "Finance", dependsOn: ["p1"] },
    { id: "p3", title: "Detect duplicates and outliers", specialist: "Finance", dependsOn: ["p2"] },
    { id: "p4", title: "Draft summary and dispute request", specialist: "Orchestrator", dependsOn: ["p3"] },
    { id: "p5", title: "Request approval to contact the vendor", specialist: "Orchestrator", dependsOn: ["p4"] },
  ],
  toolCalls: [
    { id: "t1", task: "p1", tool: "ledger.transactions", specialist: "Finance", input: "period: 2026-11", result: "214 transactions, $48,620", durationMs: 900 },
    { id: "t2", task: "p2", tool: "categorize.batch", specialist: "Finance", input: "chart: standard-smb", result: "209 categorized, 5 need review", durationMs: 1300 },
    { id: "t3", task: "p3", tool: "anomaly.scan", specialist: "Finance", input: "rules: duplicates, >2σ", result: "2 flags raised", durationMs: 1000 },
    { id: "t4", task: "p4", tool: "report.compare", specialist: "Finance", input: "baseline: 2026-10", result: "Spending up 7.7% month on month", durationMs: 700 },
  ],
  artifact: {
    kind: "expense-review",
    title: "November 2026 expense review",
    period: "November 2026",
    total: 48620,
    transactions: 214,
    categories: [
      { name: "Inventory & materials", amount: 21480, change: 4 },
      { name: "Payroll services", amount: 9850, change: 0 },
      { name: "Shipping & freight", amount: 6230, change: 38 },
      { name: "Software", amount: 4370, change: 37 },
      { name: "Rent & utilities", amount: 4100, change: 2 },
      { name: "Other", amount: 2590, change: -11 },
    ],
    flags: [
      { label: "Cloudnote annual plan charged twice", amount: 1188, reason: "Identical amount and merchant on Nov 3 and Nov 4" },
      { label: "Shipping & freight up 38%", amount: 1720, reason: "Three expedited shipments from one carrier" },
    ],
  },
  approval: {
    title: "Send a refund request to Cloudnote",
    action: "Email Cloudnote billing to request a refund of the duplicate $1,188 charge",
    amount: 1188,
    consequences: [
      "Sends one email from billing@ your domain, using the drafted text",
      "Marks both transactions as under dispute in the review",
      "No payment, refund or ledger entry is made by the agent",
    ],
    approver: "Sam Patel, Finance",
    approveLabel: "Approve and send request",
    declineLabel: "Decline",
  },
  verification: ["Refund request logged with reference", "Duplicate tagged in both transactions", "5 uncategorized items routed to Finance"],
  report: {
    headline: "November reviewed: $48,620 across 214 transactions.",
    outcomes: [
      "209 of 214 transactions categorized automatically",
      "$1,188 duplicate charge identified and a refund requested",
      "Expedited shipping identified as the main cost increase",
    ],
    unresolved: ["5 transactions need a human category decision"],
    nextActions: ["Review the 5 open transactions", "Compare carrier rates before December's restock"],
    declinedHeadline: "Refund request declined. The duplicate remains flagged for review.",
  },
};
