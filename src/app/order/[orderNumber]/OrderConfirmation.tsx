"use client";

import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { readLastOrder } from "@/lib/last-order";
import { ORDER_STATUS_PENDING_PAYMENT } from "@/lib/types";
import { useHydrated } from "@/lib/use-hydrated";

export default function OrderConfirmation({ orderNumber }: { orderNumber: string }) {
  const hydrated = useHydrated();
  if (!hydrated) return <p>Loading…</p>;

  // Details are only shown in the browser that placed the order.
  const order = readLastOrder(orderNumber);

  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white">
          <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </div>
        <h1 className="mt-4 text-2xl font-semibold">Thank you, your order is placed</h1>
        <p className="mt-4 text-sm">Order number</p>
        <p className="font-heading text-3xl font-bold text-primary">{orderNumber}</p>
        <p className="mt-3 inline-block rounded-full bg-accent/20 px-3 py-1 text-sm font-semibold">
          {order?.status ?? ORDER_STATUS_PENDING_PAYMENT}
        </p>
        <p className="mt-3 text-sm">Please keep your order number. No payment has been taken.</p>
      </div>

      {order && (
        <>
          <section className="rounded-2xl bg-white p-4 shadow-sm">
            <h2 className="text-lg font-semibold">Order summary</h2>
            <ul className="mt-3 flex flex-col gap-2">
              {order.items.map((item) => (
                <li key={item.name} className="flex justify-between gap-3">
                  <span>
                    {item.name} <span className="whitespace-nowrap">× {item.quantity}</span>
                  </span>
                  <span className="whitespace-nowrap">{formatPrice(item.lineTotal)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex justify-between border-t border-foreground/10 pt-3 text-lg font-semibold">
              <span>Total</span>
              <span className="text-accent">{formatPrice(order.total)}</span>
            </div>
          </section>

          <section className="rounded-2xl bg-white p-4 shadow-sm">
            <h2 className="text-lg font-semibold">Delivery details</h2>
            <p className="mt-2 font-medium">{order.name}</p>
            <p>{order.phone}</p>
            <p className="whitespace-pre-line">{order.address}</p>
          </section>
        </>
      )}

      <Link
        href="/"
        className="flex min-h-14 items-center justify-center rounded-xl bg-accent px-4 text-lg font-semibold text-foreground"
      >
        Back to shop
      </Link>
    </div>
  );
}
