"use server";

import { getCartProducts } from "@/lib/cart-products";
import { createPublicClient } from "@/lib/supabase/public";
import { ORDER_STATUS_PENDING_PAYMENT, type CartLine } from "@/lib/types";

export type OrderInput = {
  name: string;
  phone: string;
  address: string;
  items: CartLine[];
};

export type FieldErrors = Partial<Record<"name" | "phone" | "address", string>>;

/** What the confirmation page shows. Kept in the customer's browser only. */
export type PlacedOrderSummary = {
  orderNumber: string;
  status: string;
  total: number;
  name: string;
  phone: string;
  address: string;
  items: { name: string; quantity: number; unitPrice: number; lineTotal: number }[];
};

export type PlaceOrderResult =
  | { ok: true; order: PlacedOrderSummary }
  | { ok: false; message: string; fieldErrors?: FieldErrors };

/** Pakistani mobile: 03XXXXXXXXX, or +92 / 0092 / 92 followed by 3XXXXXXXXX. */
const PK_MOBILE = /^(?:\+92|0092|92|0)3\d{9}$/;

export async function placeOrder(input: OrderInput): Promise<PlaceOrderResult> {
  const name = String(input?.name ?? "").trim();
  const phone = String(input?.phone ?? "").trim();
  const address = String(input?.address ?? "").trim();

  const fieldErrors: FieldErrors = {};
  if (name.length < 2) fieldErrors.name = "Please enter your full name.";
  else if (name.length > 100) fieldErrors.name = "Please keep your name under 100 characters.";
  if (!PK_MOBILE.test(phone.replace(/[\s-]/g, "")))
    fieldErrors.phone = "Please enter a mobile number like 0300 1234567.";
  if (address.length < 10)
    fieldErrors.address = "Please enter your full address: house, street, area and city.";
  else if (address.length > 500) fieldErrors.address = "Please keep the address under 500 characters.";
  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, message: "Please check the details below.", fieldErrors };
  }

  const items = (Array.isArray(input?.items) ? input.items : [])
    .map((i) => ({ product_id: Number(i?.product_id), quantity: Math.floor(Number(i?.quantity)) }))
    .filter((i) => Number.isInteger(i.product_id) && i.product_id > 0 && i.quantity > 0 && i.quantity <= 99);
  if (items.length === 0) {
    return { ok: false, message: "Your cart is empty. Add something before placing an order." };
  }

  // The database prices the order from the products table, never from the browser.
  const { data, error } = await createPublicClient()
    .rpc("place_order", {
      p_customer_name: name,
      p_phone: phone,
      p_delivery_address: address,
      p_items: items,
    })
    .single<{ order_id: number; order_number: string; total_pkr: number }>();

  if (error || !data) {
    console.error("place_order failed", error);
    const known = error?.message?.includes("no longer exists");
    return {
      ok: false,
      message: known
        ? "A product in your cart is no longer sold. Please go back to your cart and try again."
        : "Sorry, we could not place your order. Please try again in a moment.",
    };
  }

  // Build the summary for the confirmation page from current product data.
  const products = await getCartProducts();
  const byId = new Map(products.map((p) => [p.id, p]));
  const summaryItems = new Map<number, PlacedOrderSummary["items"][number]>();
  for (const item of items) {
    const p = byId.get(item.product_id);
    if (!p) continue;
    const existing = summaryItems.get(p.id);
    const quantity = (existing?.quantity ?? 0) + item.quantity;
    summaryItems.set(p.id, { name: p.name, quantity, unitPrice: p.price_pkr, lineTotal: p.price_pkr * quantity });
  }

  return {
    ok: true,
    order: {
      orderNumber: data.order_number,
      status: ORDER_STATUS_PENDING_PAYMENT,
      total: data.total_pkr,
      name,
      phone,
      address,
      items: [...summaryItems.values()],
    },
  };
}
