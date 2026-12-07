"use client";

import Link from "next/link";
import ProductThumb from "@/components/ProductThumb";
import { removeFromCart, setQuantity, useCart } from "@/lib/cart";
import type { CartProduct } from "@/lib/cart-products";
import { priceCart } from "@/lib/cart-total";
import { formatPrice } from "@/lib/format";
import { useHydrated } from "@/lib/use-hydrated";

export default function CartView({ products }: { products: CartProduct[] }) {
  const hydrated = useHydrated();
  const cart = priceCart(useCart(), products);

  if (!hydrated) return <p className="mt-6">Loading your cart…</p>;

  if (cart.lines.length === 0) {
    return (
      <div className="mt-6 rounded-2xl bg-white p-6 text-center shadow-sm">
        <p className="text-lg">Your cart is empty.</p>
        <Link
          href="/"
          className="mt-4 flex min-h-12 items-center justify-center rounded-xl bg-accent px-4 font-semibold text-foreground"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-4">
      {cart.missing > 0 && (
        <p className="mb-3 rounded-lg bg-white p-3 text-sm" role="status">
          Some items are no longer sold and were left out of your cart.
        </p>
      )}

      <ul className="flex flex-col gap-3">
        {cart.lines.map(({ product, quantity, lineTotal }) => (
          <li key={product.id} className="rounded-2xl bg-white p-3 shadow-sm">
            <div className="flex gap-3">
              <ProductThumb src={product.image_url} alt={product.name} />
              <div className="min-w-0 flex-1">
                <Link href={`/products/${product.id}`} className="font-medium leading-snug">
                  {product.name}
                </Link>
                <p className="mt-1 text-sm">{formatPrice(product.price_pkr)} each</p>
                <p className="mt-1 font-semibold text-accent">{formatPrice(lineTotal)}</p>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between gap-3">
              <div className="flex items-center rounded-xl border border-primary/30">
                <button
                  type="button"
                  aria-label={`One less ${product.name}`}
                  onClick={() => setQuantity(product.id, quantity - 1)}
                  disabled={quantity <= 1}
                  className="flex h-11 w-11 items-center justify-center text-xl font-semibold text-primary disabled:opacity-30"
                >
                  −
                </button>
                <span className="w-8 text-center font-semibold" aria-live="polite" aria-label={`Quantity ${quantity}`}>
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label={`One more ${product.name}`}
                  onClick={() => setQuantity(product.id, quantity + 1)}
                  disabled={quantity >= 99}
                  className="flex h-11 w-11 items-center justify-center text-xl font-semibold text-primary disabled:opacity-30"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={() => removeFromCart(product.id)}
                className="min-h-11 rounded-xl px-3 font-medium text-primary underline underline-offset-4"
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-5 rounded-2xl bg-white p-4 shadow-sm">
        <div className="flex justify-between">
          <span>Items</span>
          <span>{cart.itemCount}</span>
        </div>
        <div className="mt-2 flex justify-between text-lg font-semibold">
          <span>Total</span>
          <span className="text-accent">{formatPrice(cart.total)}</span>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3">
        <Link
          href="/checkout"
          className="flex min-h-14 items-center justify-center rounded-xl bg-accent px-4 text-lg font-semibold text-foreground"
        >
          Place order
        </Link>
        <Link
          href="/"
          className="flex min-h-12 items-center justify-center rounded-xl border-2 border-primary px-4 font-semibold text-primary"
        >
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
