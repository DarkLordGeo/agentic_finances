import type { Scenario } from "@/types";
import { chairPurchase } from "./chair-purchase";
import { expenseReview } from "./expense-review";
import { invoiceMatching } from "./invoice-matching";
import { taxPackage } from "./tax-package";

/**
 * Deterministic demo scenarios. Every supplier, amount and document here is fictional.
 * Nothing in these flows contacts a supplier, a bank or an accounting system.
 */
export const scenarios: readonly Scenario[] = [chairPurchase, expenseReview, invoiceMatching, taxPackage];

export { chairPurchase };
