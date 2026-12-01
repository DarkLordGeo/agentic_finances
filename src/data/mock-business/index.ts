/**
 * Fictional sample business used across the dashboard and hero.
 * Figures are internally consistent with the demo scenarios (see src/data/scenarios).
 */
export const sampleBusiness = {
  name: "Harbor & Pine Interiors",
  descriptor: "Fictional sample business, 48 employees",
} as const;

export const monthlySpend = [
  { month: "Jun", amount: 41280 },
  { month: "Jul", amount: 43950 },
  { month: "Aug", amount: 39870 },
  { month: "Sep", amount: 44610 },
  { month: "Oct", amount: 45140 },
  { month: "Nov", amount: 48620 },
] as const;

export const monthlyBudget = 52000;

export const pendingApprovals = [
  { id: "PO-2026-0418", label: "500 task chairs, Kestrel Furnishings", amount: 68000, kind: "Purchase order", age: "12 min" },
  { id: "B-1206", label: "Payment batch, 4 matched invoices", amount: 24165, kind: "Payment batch", age: "1 h" },
  { id: "RF-0093", label: "Refund request, Cloudnote duplicate", amount: 1188, kind: "Vendor email", age: "3 h" },
] as const;

export const invoiceStatus = [
  { label: "Matched", count: 4, amount: 24165, tone: "ok" },
  { label: "Price mismatch", count: 1, amount: 7350, tone: "warn" },
  { label: "Missing PO", count: 1, amount: 3400, tone: "alert" },
] as const;

export const procurement = {
  openOrders: 5,
  committed: 103400,
  onTimeRate: 94,
  savingsIdentified: 4360,
} as const;

export const supplierScores = [
  { supplier: "Kestrel Furnishings", orders: 7, onTime: 96, avgDays: 11, spend: 118400 },
  { supplier: "Brightline Packaging", orders: 12, onTime: 92, avgDays: 6, spend: 38720 },
  { supplier: "Northgate Logistics", orders: 19, onTime: 84, avgDays: 3, spend: 27310 },
  { supplier: "Meridian Office Supply", orders: 4, onTime: 75, avgDays: 22, spend: 9860 },
] as const;

export const agentActivity = [
  { time: "14:32", text: "Drafted PO-2026-0418 and requested approval", tone: "waiting" },
  { time: "14:05", text: "Matched 4 of 6 supplier invoices", tone: "done" },
  { time: "13:47", text: "Flagged duplicate Cloudnote charge, $1,188", tone: "alert" },
  { time: "11:20", text: "Categorized 209 November transactions", tone: "done" },
  { time: "09:02", text: "Sent reminder for 7 missing receipts", tone: "done" },
] as const;

export const financialSummary = [
  { label: "November spend", value: 48620, delta: "+7.7% vs Oct" },
  { label: "Budget remaining", value: 3380, delta: "of $52,000" },
  { label: "Open payables", value: 34915, delta: "6 invoices" },
  { label: "Committed in POs", value: 103400, delta: "5 open orders" },
] as const;
