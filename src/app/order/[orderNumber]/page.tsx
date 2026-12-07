import type { Metadata } from "next";
import { Suspense } from "react";
import ShopHeader from "@/components/ShopHeader";
import OrderConfirmation from "./OrderConfirmation";

export const metadata: Metadata = { title: "Order placed · The Mart Tools" };

export default function OrderPage({ params }: PageProps<"/order/[orderNumber]">) {
  return (
    <>
      <ShopHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-10 pt-6">
        <Suspense fallback={<p>Loading…</p>}>
          <Confirmation params={params} />
        </Suspense>
      </main>
    </>
  );
}

async function Confirmation({ params }: { params: Promise<{ orderNumber: string }> }) {
  const { orderNumber } = await params;
  return <OrderConfirmation orderNumber={decodeURIComponent(orderNumber)} />;
}
