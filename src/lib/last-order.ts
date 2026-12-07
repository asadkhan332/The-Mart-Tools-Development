"use client";

import type { PlacedOrderSummary } from "@/app/checkout/actions";

/*
  The confirmation page reads the order from this browser's sessionStorage,
  not from the database. Orders hold names, phones and addresses, and the
  public must not be able to look any order up by guessing its number.
*/
const KEY = "tmt-last-order";

export function saveLastOrder(order: PlacedOrderSummary) {
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(order));
  } catch {
    // The confirmation page still shows the order number from the address bar.
  }
}

export function readLastOrder(orderNumber: string): PlacedOrderSummary | null {
  try {
    const order = JSON.parse(window.sessionStorage.getItem(KEY) ?? "null");
    return order?.orderNumber === orderNumber ? order : null;
  } catch {
    return null;
  }
}
