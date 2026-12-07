import type { CartLine } from "@/lib/types";
import type { CartProduct } from "@/lib/cart-products";

export type PricedLine = {
  product: CartProduct;
  quantity: number;
  lineTotal: number;
};

/**
 * Joins cart lines to products and adds up the total (items only: no
 * delivery charge, tax or discount). Lines for products that no longer
 * exist are left out.
 */
export function priceCart(lines: CartLine[], products: CartProduct[]) {
  const byId = new Map(products.map((p) => [p.id, p]));
  const priced: PricedLine[] = [];
  for (const line of lines) {
    const product = byId.get(line.product_id);
    if (product) {
      priced.push({ product, quantity: line.quantity, lineTotal: product.price_pkr * line.quantity });
    }
  }
  return {
    lines: priced,
    itemCount: priced.reduce((sum, l) => sum + l.quantity, 0),
    total: priced.reduce((sum, l) => sum + l.lineTotal, 0),
    missing: lines.length - priced.length,
  };
}
