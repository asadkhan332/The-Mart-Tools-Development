"use client";

import { useEffect, useState } from "react";
import { addToCart } from "@/lib/cart";

type Props = {
  productId: number;
  /** "card" for the home grid, "large" for the full-width button on the detail page. */
  size?: "card" | "large";
};

/** Orange "Add to cart" button. Shows "Added" for a moment after a tap. */
export default function AddToCartButton({ productId, size = "card" }: Props) {
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1500);
    return () => clearTimeout(timer);
  }, [added]);

  const sizeClasses =
    size === "large" ? "min-h-14 text-lg" : "min-h-12 text-base";

  return (
    <button
      type="button"
      onClick={() => {
        addToCart(productId);
        setAdded(true);
      }}
      className={`${sizeClasses} w-full rounded-xl bg-accent px-4 font-semibold text-foreground transition active:scale-[0.98] hover:brightness-95`}
    >
      <span aria-live="polite">{added ? "Added ✓" : "Add to cart"}</span>
    </button>
  );
}
