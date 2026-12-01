const usd0 = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const usd2 = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });
const compact = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact", maximumFractionDigits: 1 });
const int = new Intl.NumberFormat("en-US");

export const formatUsd = (n: number) => usd0.format(n);
export const formatUsdCents = (n: number) => usd2.format(n);
export const formatUsdCompact = (n: number) => compact.format(n);
export const formatInt = (n: number) => int.format(n);
export const formatPct = (n: number) => `${n > 0 ? "+" : ""}${n.toFixed(0)}%`;

export function cn(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}
