import { Suspense } from "react";
import { ProductCard } from "@/components/ProductCard";
import { SiteHeader } from "@/components/SiteHeader";
import { getProducts } from "@/lib/products";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1">
        <Suspense fallback={<ProductGridSkeleton />}>
          <ProductGrid />
        </Suspense>
      </main>
    </>
  );
}

async function ProductGrid() {
  const products = await getProducts();

  return (
    <>
      <section className="flex flex-col gap-1 px-4 pb-4 pt-6">
        <h1 className="text-[26px] font-semibold leading-tight">
          Kitchen gadgets
        </h1>
        <p className="text-[15px] text-[#5A5A5A]">
          {products.length} {products.length === 1 ? "product" : "products"}
        </p>
      </section>
      {products.length === 0 ? (
        <p className="px-4 pb-8">No products yet. Please check back soon.</p>
      ) : (
        <div className="grid grid-cols-2 gap-3 px-4 pb-8 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </>
  );
}

function ProductGridSkeleton() {
  return (
    <>
      <section className="flex flex-col gap-1 px-4 pb-4 pt-6">
        <h1 className="text-[26px] font-semibold leading-tight">
          Kitchen gadgets
        </h1>
        <p className="text-[15px] text-[#5A5A5A]">Loading products…</p>
      </section>
      <div
        aria-hidden="true"
        className="grid grid-cols-2 gap-3 px-4 pb-8 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4"
      >
        {Array.from({ length: 6 }, (_, i) => (
          <div
            key={i}
            className="aspect-[3/4] animate-pulse rounded-[14px] bg-[#EFE9DF]"
          />
        ))}
      </div>
    </>
  );
}
