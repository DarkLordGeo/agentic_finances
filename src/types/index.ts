import type { Availability } from "@/lib/brand";

export type Specialist = "Orchestrator" | "Procurement" | "Finance" | "Invoices" | "Tax admin";

export type StepStatus = "done" | "running" | "waiting" | "queued" | "blocked";

export interface PlanTask {
  id: string;
  title: string;
  specialist: Specialist;
  dependsOn?: readonly string[];
}

export interface ToolCall {
  id: string;
  /** Plan task this call belongs to. */
  task: string;
  tool: string;
  specialist: Specialist;
  input: string;
  result: string;
  /** Simulated duration in ms; scaled to 0 when reduced motion is on. */
  durationMs: number;
}

export interface Money {
  amount: number;
  currency: "USD";
}

export interface SupplierOffer {
  supplier: string;
  unitPrice: number;
  freight: number;
  deliveryDays: number;
  warrantyYears: number;
  terms: string;
  meetsConstraints: boolean;
  note: string;
}

export type ScenarioArtifact =
  | {
      kind: "supplier-comparison";
      title: string;
      quantity: number;
      budget: number;
      deadlineDays: number;
      offers: readonly SupplierOffer[];
      recommended: string;
    }
  | {
      kind: "expense-review";
      title: string;
      period: string;
      total: number;
      transactions: number;
      categories: readonly { name: string; amount: number; change: number }[];
      flags: readonly { label: string; amount: number; reason: string }[];
    }
  | {
      kind: "invoice-match";
      title: string;
      rows: readonly {
        invoice: string;
        supplier: string;
        amount: number;
        po: string | null;
        status: "matched" | "mismatch" | "missing-po";
        note: string;
      }[];
    }
  | {
      kind: "tax-package";
      title: string;
      year: number;
      groups: readonly { name: string; count: number; status: "complete" | "missing" | "review"; note: string }[];
    };

export interface ApprovalRequest {
  title: string;
  action: string;
  amount: number | null;
  consequences: readonly string[];
  approver: string;
  approveLabel: string;
  declineLabel: string;
}

export interface ScenarioReport {
  headline: string;
  outcomes: readonly string[];
  unresolved: readonly string[];
  nextActions: readonly string[];
  declinedHeadline: string;
}

export interface Scenario {
  id: string;
  shortLabel: string;
  request: string;
  interpretation: { goal: string; constraints: readonly string[]; context: readonly string[] };
  plan: readonly PlanTask[];
  toolCalls: readonly ToolCall[];
  artifact: ScenarioArtifact;
  approval: ApprovalRequest;
  verification: readonly string[];
  report: ScenarioReport;
}

export interface Capability {
  id: string;
  name: string;
  summary: string;
  benefit: string;
  availability: Availability;
}
