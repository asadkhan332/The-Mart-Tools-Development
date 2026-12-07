"use client";

import { useSyncExternalStore } from "react";
import type { CartLine } from "@/lib/types";

/*
  The cart lives in the browser (localStorage), so it survives a page reload
  and needs no login. It only keeps product ids and quantities. Names and
  prices always come from the database, and place_order prices the order
  on the server, so a changed price can never be undercharged.
*/

const STORAGE_KEY = "tmt-cart-v1";
const MAX_QUANTITY = 99;
const EMPTY: CartLine[] = [];

let cache: CartLine[] | null = null;
const listeners = new Set<() => void>();

function clean(value: unknown): CartLine[] {
  if (!Array.isArray(value)) return EMPTY;
  const lines: CartLine[] = [];
  for (const item of value) {
    const id = Number(item?.product_id);
    const qty = Math.floor(Number(item?.quantity));
    if (Number.isInteger(id) && id > 0 && qty > 0) {
      lines.push({ product_id: id, quantity: Math.min(qty, MAX_QUANTITY) });
    }
  }
  return lines;
}

function read(): CartLine[] {
  if (cache) return cache;
  try {
    cache = clean(JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]"));
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(lines: CartLine[]) {
  cache = lines;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  } catch {
    // Storage can be full or blocked; the cart still works for this visit.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Keep several open tabs in step.
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      cache = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** The cart lines. Empty on the server and on the first render. */
export function useCart(): CartLine[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

/** Total number of items (sum of quantities), for the header badge. */
export function useCartCount(): number {
  return useCart().reduce((sum, line) => sum + line.quantity, 0);
}

export function addToCart(productId: number, quantity = 1) {
  const lines = read();
  const existing = lines.find((line) => line.product_id === productId);
  if (existing) {
    setQuantity(productId, existing.quantity + quantity);
  } else {
    write([...lines, { product_id: productId, quantity: Math.min(quantity, MAX_QUANTITY) }]);
  }
}

/** Sets a line's quantity. 0 or less removes the line. */
export function setQuantity(productId: number, quantity: number) {
  const qty = Math.min(Math.floor(quantity), MAX_QUANTITY);
  const lines = read();
  write(
    qty > 0
      ? lines.map((line) =>
          line.product_id === productId ? { ...line, quantity: qty } : line,
        )
      : lines.filter((line) => line.product_id !== productId),
  );
}

export function removeFromCart(productId: number) {
  setQuantity(productId, 0);
}

export function clearCart() {
  write(EMPTY);
}
