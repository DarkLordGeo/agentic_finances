import type { Scenario } from "@/types";

export const taxPackage: Scenario = {
  id: "tax-package",
  shortLabel: "Prepare tax documents",
  request: "Prepare our tax documents for accountant review.",
  interpretation: {
    goal: "Assemble 2026 documents into an organized package your accountant can review, and list what is missing.",
    constraints: [
      "The accountant makes every tax determination",
      "Categories follow the accountant's checklist, not tax advice",
      "Share only with the accountant on file",
    ],
    context: ["405 documents across receipts, invoices and statements", "Accountant: J. Rivera, CPA (on file)"],
  },
  plan: [
    { id: "p1", title: "Collect 2026 documents", specialist: "Tax admin" },
    { id: "p2", title: "Group by the accountant's checklist", specialist: "Tax admin", dependsOn: ["p1"] },
    { id: "p3", title: "Find gaps and inconsistencies", specialist: "Finance", dependsOn: ["p2"] },
    { id: "p4", title: "Assemble the review package", specialist: "Tax admin", dependsOn: ["p3"] },
    { id: "p5", title: "Request approval to share", specialist: "Orchestrator", dependsOn: ["p4"] },
  ],
  toolCalls: [
    { id: "t1", task: "p1", tool: "documents.collect", specialist: "Tax admin", input: "year: 2026", result: "405 documents", durationMs: 1000 },
    { id: "t2", task: "p2", tool: "documents.classify", specialist: "Tax admin", input: "checklist: accountant v2", result: "405 grouped, 7 expected receipts missing", durationMs: 1300 },
    { id: "t3", task: "p3", tool: "consistency.check", specialist: "Finance", input: "ledger vs documents", result: "3 items for review", durationMs: 900 },
    { id: "t4", task: "p4", tool: "package.build", specialist: "Tax admin", input: "format: indexed folders + summary", result: "Package ready, 405 files", durationMs: 700 },
  ],
  artifact: {
    kind: "tax-package",
    title: "2026 accountant review package",
    year: 2026,
    groups: [
      { name: "Income statements & sales reports", count: 24, status: "complete", note: "All 12 months present" },
      { name: "Supplier invoices", count: 186, status: "complete", note: "Matched to ledger" },
      { name: "Expense receipts", count: 143, status: "missing", note: "7 receipts over $75 missing" },
      { name: "Bank & card statements", count: 36, status: "complete", note: "3 accounts × 12 months" },
      { name: "Asset purchases", count: 9, status: "review", note: "3 items: expense or asset? Accountant to decide" },
      { name: "Payroll summaries", count: 7, status: "complete", note: "From payroll provider export" },
    ],
  },
  approval: {
    title: "Share the package with your accountant",
    action: "Share the 2026 review package with J. Rivera, CPA",
    amount: null,
    consequences: [
      "Grants read-only access to 405 files for 60 days",
      "Includes a summary of the 7 missing receipts and 3 review items",
      "Access can be revoked at any time",
    ],
    approver: "Dana Ortiz, Owner",
    approveLabel: "Approve sharing",
    declineLabel: "Decline",
  },
  verification: ["Share link limited to the accountant's address", "Access expiry set for 60 days", "Missing-receipt reminders scheduled"],
  report: {
    headline: "Review package shared with your accountant.",
    outcomes: ["All 405 documents organized by the accountant's checklist", "7 missing receipts identified with dates and amounts"],
    unresolved: ["3 asset purchases need the accountant's classification", "7 receipts still to upload"],
    nextActions: ["Upload missing receipts from the reminder list", "Book a review call with your accountant"],
    declinedHeadline: "Sharing declined. The package stays private.",
  },
};
