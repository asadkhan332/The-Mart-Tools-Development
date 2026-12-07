import type { Metadata } from "next";
import { Suspense } from "react";
import ShopHeader from "@/components/ShopHeader";
import { getCartProducts } from "@/lib/cart-products";
import CartView from "./CartView";

export const metadata: Metadata = { title: "Your cart · The Mart Tools" };

export default function CartPage() {
  return (
    <>
      <ShopHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-10 pt-6">
        <h1 className="text-2xl font-semibold">Your cart</h1>
        <Suspense fallback={<p className="mt-6">Loading your cart…</p>}>
          <CartWithProducts />
        </Suspense>
      </main>
    </>
  );
}

async function CartWithProducts() {
  const products = await getCartProducts();
  return <CartView products={products} />;
}
