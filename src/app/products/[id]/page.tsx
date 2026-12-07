import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import AddToCartButton from "@/components/AddToCartButton";
import { ProductImage } from "@/components/ProductImage";
import { SiteHeader } from "@/components/SiteHeader";
import { formatPrice } from "@/lib/format";
import { getProduct, getProducts } from "@/lib/products";

/** Prerender a page for every product that exists at build time. */
export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ id: String(p.id) }));
}

/** "12" -> 12; anything that is not a positive whole number -> null. */
function parseId(raw: string): number | null {
  return /^[1-9]\d*$/.test(raw) ? Number(raw) : null;
}

export async function generateMetadata(
  props: PageProps<"/products/[id]">,
): Promise<Metadata> {
  const id = parseId((await props.params).id);
  const product = id === null ? null : await getProduct(id);
  return { title: product ? `${product.name} | The Mart Tools` : "The Mart Tools" };
}

export default function ProductPage(props: PageProps<"/products/[id]">) {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1">
        <nav className="px-2 py-1">
          <Link
            href="/"
            className="inline-flex h-12 items-center gap-1.5 px-2 text-[15px] font-medium text-primary no-underline"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
            All products
          </Link>
        </nav>
        <Suspense fallback={<ProductDetailsSkeleton />}>
          <ProductDetails params={props.params} />
        </Suspense>
      </main>
    </>
  );
}

async function ProductDetails({
  params,
}: Pick<PageProps<"/products/[id]">, "params">) {
  const id = parseId((await params).id);
  const product = id === null ? null : await getProduct(id);
  if (!product) notFound();

  return (
    <div className="px-4 pb-8 md:grid md:grid-cols-2 md:gap-8">
      <div className="overflow-hidden rounded-2xl">
        <ProductImage src={product.image_url} alt={product.name} large />
      </div>
      <div>
        <section className="flex flex-col gap-2.5 pt-5 md:pt-0">
          <h1 className="text-2xl font-semibold leading-[1.3]">
            {product.name}
          </h1>
          <p className="font-heading text-[28px] font-bold text-accent">
            {formatPrice(product.price_pkr)}
          </p>
          <p className="whitespace-pre-line text-base leading-relaxed">
            {product.description}
          </p>
        </section>
        <div className="pt-6">
          <AddToCartButton productId={product.id} size="large" />
        </div>
      </div>
    </div>
  );
}

function ProductDetailsSkeleton() {
  return (
    <div aria-hidden="true" className="px-4 pb-8">
      <div className="aspect-square w-full animate-pulse rounded-2xl bg-[#EFE9DF] md:w-1/2" />
      <div className="mt-5 h-7 w-3/4 animate-pulse rounded bg-[#EFE9DF]" />
      <div className="mt-3 h-8 w-1/3 animate-pulse rounded bg-[#EFE9DF]" />
    </div>
  );
}
