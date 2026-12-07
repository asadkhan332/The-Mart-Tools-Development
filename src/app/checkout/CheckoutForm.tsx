"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { clearCart, useCart } from "@/lib/cart";
import type { CartProduct } from "@/lib/cart-products";
import { priceCart } from "@/lib/cart-total";
import { formatPrice } from "@/lib/format";
import { saveLastOrder } from "@/lib/last-order";
import { useHydrated } from "@/lib/use-hydrated";
import { placeOrder, type FieldErrors } from "./actions";

const inputClass =
  "mt-1 block w-full rounded-xl border border-foreground/25 bg-white px-4 py-3 text-base focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30";

export default function CheckoutForm({ products }: { products: CartProduct[] }) {
  const router = useRouter();
  const hydrated = useHydrated();
  const cartLines = useCart();
  const cart = priceCart(cartLines, products);
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});

  if (!hydrated) return <p className="mt-6">Loading…</p>;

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

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setMessage(null);
    startTransition(async () => {
      const result = await placeOrder({
        name: String(form.get("name") ?? ""),
        phone: String(form.get("phone") ?? ""),
        address: String(form.get("address") ?? ""),
        items: cart.lines.map((l) => ({ product_id: l.product.id, quantity: l.quantity })),
      });
      if (result.ok) {
        saveLastOrder(result.order);
        clearCart();
        router.replace(`/order/${encodeURIComponent(result.order.orderNumber)}`);
      } else {
        setErrors(result.fieldErrors ?? {});
        setMessage(result.message);
      }
    });
  }

  return (
    <div className="mt-4">
      <div className="rounded-2xl bg-white p-4 shadow-sm">
        <div className="flex items-baseline justify-between">
          <span className="font-medium">
            Order total ({cart.itemCount} {cart.itemCount === 1 ? "item" : "items"})
          </span>
          <span className="text-xl font-semibold text-accent">{formatPrice(cart.total)}</span>
        </div>
        <Link href="/cart" className="mt-2 inline-flex min-h-11 items-center text-primary underline underline-offset-4">
          Change cart
        </Link>
      </div>

      <form onSubmit={onSubmit} noValidate className="mt-5 flex flex-col gap-4">
        <div>
          <label htmlFor="name" className="font-medium">Full name</label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={inputClass}
          />
          {errors.name && <p id="name-error" className="mt-1 text-sm text-red-700">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="font-medium">Phone number</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="03XX XXXXXXX"
            required
            maxLength={20}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={inputClass}
          />
          {errors.phone && <p id="phone-error" className="mt-1 text-sm text-red-700">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="address" className="font-medium">Delivery address</label>
          <textarea
            id="address"
            name="address"
            autoComplete="street-address"
            placeholder="House, street, area, city"
            rows={4}
            required
            maxLength={500}
            aria-invalid={!!errors.address}
            aria-describedby={errors.address ? "address-error" : undefined}
            className={inputClass}
          />
          {errors.address && <p id="address-error" className="mt-1 text-sm text-red-700">{errors.address}</p>}
        </div>

        <p className="rounded-xl bg-primary/10 p-3 text-sm text-primary">
          No payment is taken now. Your order will be saved as &ldquo;Pending payment&rdquo;.
        </p>

        {message && (
          <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{message}</p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="min-h-14 rounded-xl bg-accent px-4 text-lg font-semibold text-foreground disabled:opacity-60"
        >
          {pending ? "Placing your order…" : "Confirm order"}
        </button>
      </form>
    </div>
  );
}
