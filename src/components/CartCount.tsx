"use client";

import { useCartCount } from "@/lib/cart";

/**
 * Number of items in the cart, as a small orange badge.
 * Renders nothing when the cart is empty. Place it inside the header's cart link.
 */
export default function CartCount() {
  const count = useCartCount();
  if (count === 0) return null;
  return (
    <span
      aria-label={`${count} ${count === 1 ? "item" : "items"} in cart`}
      className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-xs font-bold text-foreground"
    >
      {count > 99 ? "99+" : count}
    </span>
  );
}
