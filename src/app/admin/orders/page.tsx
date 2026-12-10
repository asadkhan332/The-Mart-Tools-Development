import { connection } from "next/server";
import { Suspense } from "react";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/admin/auth";
import { formatPrice } from "@/lib/format";
import { formatOrderDate } from "@/lib/admin/format";
import type { Order, OrderItem } from "@/lib/types";

type OrderWithItems = Order & {
  order_items: Pick<OrderItem, "id" | "product_name" | "quantity" | "line_total_pkr">[];
};

async function OrdersList() {
  await requireAdmin();
  await connection(); // always read fresh orders
  const { data, error } = await createAdminClient()
    .from("orders")
    .select("*, order_items(id, product_name, quantity, line_total_pkr)")
    .order("created_at", { ascending: false })
    .order("id", { ascending: true, referencedTable: "order_items" });

  if (error) {
    console.error("Loading orders failed", error);
    return (
      <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-red-800">
        Orders could not be loaded. Please refresh the page.
      </p>
    );
  }

  const orders = (data ?? []) as OrderWithItems[];
  if (orders.length === 0) {
    return <p className="rounded-xl bg-white p-6 text-center">No orders yet.</p>;
  }

  return (
    <>
      <p className="mb-4 text-black/70">
        {orders.length} {orders.length === 1 ? "order" : "orders"}, newest first
      </p>
      <ul className="flex flex-col gap-4">
        {orders.map((order) => {
          const itemCount = order.order_items.reduce((n, i) => n + i.quantity, 0);
          return (
            <li key={order.id} className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-black/5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="text-lg font-semibold">{order.order_number}</h2>
                  <p className="text-sm text-black/70">{formatOrderDate(order.created_at)}</p>
                </div>
                <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-900">
                  {order.status}
                </span>
              </div>

              <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
                <dt className="text-black/70">Name</dt>
                <dd className="font-medium">{order.customer_name}</dd>
                <dt className="text-black/70">Phone</dt>
                <dd>
                  <a href={`tel:${order.phone.replace(/[^\d+]/g, "")}`} className="font-medium text-primary underline">
                    {order.phone}
                  </a>
                </dd>
                <dt className="text-black/70">Address</dt>
                <dd className="whitespace-pre-line">{order.delivery_address}</dd>
              </dl>

              <ul className="mt-3 border-t border-black/10 pt-3 text-sm">
                {order.order_items.map((item) => (
                  <li key={item.id} className="flex justify-between gap-3 py-0.5">
                    <span>
                      {item.quantity} × {item.product_name}
                    </span>
                    <span>{formatPrice(item.line_total_pkr)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-3 flex items-center justify-between border-t border-black/10 pt-3">
                <span className="text-black/70">
                  {itemCount} {itemCount === 1 ? "item" : "items"}
                </span>
                <span className="text-lg font-semibold">Total {formatPrice(order.total_pkr)}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default function OrdersPage() {
  return (
    <>
      <h1 className="mb-2 text-2xl font-semibold">Orders</h1>
      <Suspense fallback={<p>Loading orders…</p>}>
        <OrdersList />
      </Suspense>
    </>
  );
}
