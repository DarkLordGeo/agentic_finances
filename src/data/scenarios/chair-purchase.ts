import type { Scenario } from "@/types";

const quantity = 500;

export const chairOffers = [
  {
    supplier: "Kestrel Furnishings",
    unitPrice: 136,
    freight: 0,
    deliveryDays: 12,
    warrantyYears: 5,
    terms: "Net 30, 2% off if paid in 10 days",
    meetsConstraints: true,
    note: "Within budget, delivers inside the 15-day window, freight included.",
  },
  {
    supplier: "Meridian Office Supply",
    unitPrice: 128.5,
    freight: 2400,
    deliveryDays: 26,
    warrantyYears: 3,
    terms: "Net 30",
    meetsConstraints: false,
    note: "Lowest unit price, but 26-day delivery misses the move-in date.",
  },
  {
    supplier: "Atlas Contract Seating",
    unitPrice: 142,
    freight: 0,
    deliveryDays: 9,
    warrantyYears: 5,
    terms: "50% deposit, balance on delivery",
    meetsConstraints: false,
    note: "Fastest, but $71,000 total exceeds the $70,000 budget.",
  },
] as const;

export const chairPurchase: Scenario = {
  id: "office-chairs",
  shortLabel: "Buy 500 office chairs",
  request: "We need to purchase 500 office chairs.",
  interpretation: {
    goal: "Buy 500 ergonomic task chairs for the new office at the lowest total cost that meets the deadline.",
    constraints: [
      "Budget: $70,000 including freight",
      "Delivered within 15 business days (move-in on Dec 22)",
      "Minimum 3-year warranty, per purchasing policy",
    ],
    context: [
      "Two prior chair orders in 2025, both from Kestrel Furnishings",
      "Approved supplier list: 3 seating vendors",
      "Agent spending limit: $5,000 without approval",
    ],
  },
  plan: [
    { id: "p1", title: "Confirm specification and constraints", specialist: "Orchestrator" },
    { id: "p2", title: "Request quotes from approved seating suppliers", specialist: "Procurement", dependsOn: ["p1"] },
    { id: "p3", title: "Normalize offers to total landed cost", specialist: "Finance", dependsOn: ["p2"] },
    { id: "p4", title: "Check budget and remaining Q4 capex", specialist: "Finance", dependsOn: ["p1"] },
    { id: "p5", title: "Recommend supplier and draft purchase order", specialist: "Procurement", dependsOn: ["p3", "p4"] },
    { id: "p6", title: "Request approval from an authorized approver", specialist: "Orchestrator", dependsOn: ["p5"] },
  ],
  toolCalls: [
    {
      id: "t1", task: "p2",
      tool: "suppliers.search",
      specialist: "Procurement",
      input: "category: task seating, approved: true",
      result: "3 approved suppliers found",
      durationMs: 900,
    },
    {
      id: "t2", task: "p2",
      tool: "quotes.request",
      specialist: "Procurement",
      input: `qty: ${quantity}, deliver_by: Dec 22`,
      result: "3 of 3 sample quotes returned",
      durationMs: 1400,
    },
    {
      id: "t3", task: "p4",
      tool: "budget.check",
      specialist: "Finance",
      input: "cost_center: facilities, period: Q4",
      result: "$74,200 remaining in Q4 capex",
      durationMs: 700,
    },
    {
      id: "t4", task: "p3",
      tool: "offers.compare",
      specialist: "Finance",
      input: "normalize: landed_cost, delivery, warranty",
      result: "1 of 3 offers meets every constraint",
      durationMs: 1000,
    },
    {
      id: "t5", task: "p5",
      tool: "po.draft",
      specialist: "Procurement",
      input: "supplier: Kestrel Furnishings",
      result: "Draft PO-2026-0418 for $68,000",
      durationMs: 800,
    },
  ],
  artifact: {
    kind: "supplier-comparison",
    title: "Supplier comparison for 500 task chairs",
    quantity,
    budget: 70000,
    deadlineDays: 15,
    offers: chairOffers,
    recommended: "Kestrel Furnishings",
  },
  approval: {
    title: "Approve purchase order PO-2026-0418",
    action: "Send PO-2026-0418 to Kestrel Furnishings for 500 task chairs",
    amount: 68000,
    consequences: [
      "Commits $68,000 against Q4 facilities capex, leaving $6,200",
      "Supplier delivers in 12 business days; payment due in 30 days",
      "Paying within 10 days saves $1,360 (2% early-payment discount)",
    ],
    approver: "Dana Ortiz, Operations lead",
    approveLabel: "Approve purchase order",
    declineLabel: "Decline",
  },
  verification: [
    "PO total matches quote: 500 × $136.00 = $68,000.00",
    "Supplier is on the approved list",
    "Delivery reminder scheduled for Dec 19",
    "Audit entry recorded with approver and timestamp",
  ],
  report: {
    headline: "Purchase order approved and prepared for sending.",
    outcomes: [
      "Kestrel is the only offer meeting budget, deadline and warranty, and $3,000 below Atlas",
      "Early-payment option worth $1,360 flagged for the finance calendar",
      "Order tracking set up against PO-2026-0418",
    ],
    unresolved: ["Chair color is not specified; Kestrel defaults to graphite"],
    nextActions: ["Confirm chair color with facilities", "Schedule payment before Dec 15 to capture the discount"],
    declinedHeadline: "Purchase order declined. Nothing was sent.",
  },
};
