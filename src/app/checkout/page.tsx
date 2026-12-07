import type { Metadata } from "next";
import { Suspense } from "react";
import ShopHeader from "@/components/ShopHeader";
import { getCartProducts } from "@/lib/cart-products";
import CheckoutForm from "./CheckoutForm";

export const metadata: Metadata = { title: "Place your order · The Mart Tools" };

export default function CheckoutPage() {
  return (
    <>
      <ShopHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-10 pt-6">
        <h1 className="text-2xl font-semibold">Place your order</h1>
        <Suspense fallback={<p className="mt-6">Loading…</p>}>
          <CheckoutWithProducts />
        </Suspense>
      </main>
    </>
  );
}

async function CheckoutWithProducts() {
  const products = await getCartProducts();
  return <CheckoutForm products={products} />;
}
