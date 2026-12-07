/** Formats whole rupees the way the brief asks: 1250 -> "Rs 1,250". */
export function formatPrice(pkr: number): string {
  return `Rs ${Math.round(pkr).toLocaleString("en-US")}`;
}
