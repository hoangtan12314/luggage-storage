/**
 * Formats VND for display, e.g. 260000 -> "260,000 ₫".
 *
 * Deliberately not `Intl.NumberFormat("vi-VN")`: that renders "260.000 ₫" with
 * dot separators, while the shop's own poster and price list use commas.
 * Matching the printed materials matters more than locale convention here.
 */
export function formatVnd(amount: number): string {
  return `${new Intl.NumberFormat("en-US").format(Math.round(amount))} ₫`;
}

export type Currency = "VND" | "USD";

/** Tours are priced in US dollars, e.g. 29 -> "US$29". */
export function formatUsd(amount: number): string {
  return `US$${new Intl.NumberFormat("en-US").format(amount)}`;
}

export function formatMoney(amount: number, currency: Currency = "VND"): string {
  return currency === "USD" ? formatUsd(amount) : formatVnd(amount);
}
