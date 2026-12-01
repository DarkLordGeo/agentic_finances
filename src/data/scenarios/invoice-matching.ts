import type { Scenario } from "@/types";

export const invoiceMatching: Scenario = {
  id: "invoice-matching",
  shortLabel: "Organize supplier invoices",
  request: "Organize outstanding supplier invoices.",
  interpretation: {
    goal: "Match every open supplier invoice to a purchase order and receipt, then prepare the ones that are ready to pay.",
    constraints: ["Only invoices with a matching PO and receipt can be scheduled", "Amount tolerance: 1% or $50"],
    context: ["6 open invoices in the sample inbox, $34,915 total", "14 purchase orders open in the last 90 days"],
  },
  plan: [
    { id: "p1", title: "Extract fields from invoice PDFs", specialist: "Invoices" },
    { id: "p2", title: "Match invoices to POs and receipts", specialist: "Invoices", dependsOn: ["p1"] },
    { id: "p3", title: "Check due dates and cash position", specialist: "Finance", dependsOn: ["p2"] },
    { id: "p4", title: "Draft payment batch for matched invoices", specialist: "Finance", dependsOn: ["p3"] },
    { id: "p5", title: "Request approval for the batch", specialist: "Orchestrator", dependsOn: ["p4"] },
  ],
  toolCalls: [
    { id: "t1", task: "p1", tool: "documents.extract", specialist: "Invoices", input: "source: invoices inbox", result: "6 invoices parsed", durationMs: 1100 },
    { id: "t2", task: "p2", tool: "match.three_way", specialist: "Invoices", input: "tolerance: 1% / $50", result: "4 matched, 1 mismatch, 1 missing PO", durationMs: 1300 },
    { id: "t3", task: "p3", tool: "cash.position", specialist: "Finance", input: "horizon: 14 days", result: "Covers matched batch with $41k margin", durationMs: 700 },
    { id: "t4", task: "p4", tool: "payments.draft_batch", specialist: "Finance", input: "invoices: 4, date: Dec 12", result: "Batch B-1206 drafted, $24,165", durationMs: 800 },
  ],
  artifact: {
    kind: "invoice-match",
    title: "Open supplier invoices",
    rows: [
      { invoice: "INV-88120", supplier: "Kestrel Furnishings", amount: 9800, po: "PO-2026-0391", status: "matched", note: "Receipt confirmed Nov 18" },
      { invoice: "INV-4471", supplier: "Brightline Packaging", amount: 6240, po: "PO-2026-0402", status: "matched", note: "Receipt confirmed Nov 21" },
      { invoice: "INV-20931", supplier: "Northgate Logistics", amount: 5175, po: "PO-2026-0396", status: "matched", note: "Within tolerance" },
      { invoice: "INV-0077", supplier: "Fieldstone Print", amount: 2950, po: "PO-2026-0409", status: "matched", note: "Receipt confirmed Nov 25" },
      { invoice: "INV-3318", supplier: "Harbor Electrical", amount: 7350, po: "PO-2026-0399", status: "mismatch", note: "Billed $7,350 vs PO $6,900" },
      { invoice: "INV-1150", supplier: "Copperleaf Cleaning", amount: 3400, po: null, status: "missing-po", note: "No PO on file" },
    ],
  },
  approval: {
    title: "Approve payment batch B-1206",
    action: "Schedule 4 matched invoices for payment on Dec 12",
    amount: 24165,
    consequences: [
      "Queues $24,165 for payment on Dec 12 in your banking tool",
      "Payment still requires release in the bank under your normal controls",
      "The 2 unmatched invoices stay on hold until resolved",
    ],
    approver: "Sam Patel, Finance",
    approveLabel: "Approve payment batch",
    declineLabel: "Decline",
  },
  verification: ["Batch total equals sum of 4 matched invoices", "Every invoice has a PO and receipt", "Hold reasons logged for 2 invoices"],
  report: {
    headline: "4 of 6 invoices matched and scheduled for Dec 12.",
    outcomes: ["$24,165 scheduled with complete documentation", "$450 overbilling caught on INV-3318 before payment"],
    unresolved: ["INV-3318 price mismatch needs supplier confirmation", "INV-1150 has no purchase order"],
    nextActions: ["Ask Harbor Electrical for a corrected invoice", "Decide whether to raise a retroactive PO for Copperleaf"],
    declinedHeadline: "Payment batch declined. No invoices were scheduled.",
  },
};
