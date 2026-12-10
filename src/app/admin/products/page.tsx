import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/admin/auth";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

async function SavedNotice({ searchParams }: { searchParams: PageProps<"/admin/products">["searchParams"] }) {
  const { saved } = await searchParams;
  if (saved !== "added" && saved !== "updated") return null;
  return (
    <p role="status" className="mb-4 rounded-lg bg-primary/10 px-4 py-3 font-medium text-primary">
      {saved === "added" ? "Product added." : "Changes saved."}
    </p>
  );
}

async function ProductsList() {
  await requireAdmin();
  await connection();
  const { data, error } = await createAdminClient()
    .from("products")
    .select("id, name, price_pkr, image_url")
    .order("id", { ascending: true });

  if (error) {
    console.error("Loading products failed", error);
    return (
      <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-red-800">
        Products could not be loaded. Please refresh the page.
      </p>
    );
  }

  const products = (data ?? []) as Pick<Product, "id" | "name" | "price_pkr" | "image_url">[];
  if (products.length === 0) {
    return <p className="rounded-xl bg-white p-6 text-center">No products yet.</p>;
  }

  return (
    <ul className="flex flex-col gap-3">
      {products.map((product) => (
        <li
          key={product.id}
          className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm ring-1 ring-black/5"
        >
          {product.image_url ? (
            // Admin thumbnail only; plain <img> so any https image link works.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={product.image_url} alt="" className="size-14 shrink-0 rounded-lg object-cover" />
          ) : (
            <div
              aria-hidden="true"
              className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-black/5 text-center text-[10px] leading-tight text-black/60"
            >
              Product photo
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="font-medium">{product.name}</p>
            <p className="font-semibold">{formatPrice(product.price_pkr)}</p>
          </div>
          <Link
            href={`/admin/products/${product.id}/edit`}
            aria-label={`Edit ${product.name}`}
            className="flex min-h-11 items-center rounded-lg border-2 border-primary px-4 font-semibold text-primary"
          >
            Edit
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function ProductsPage(props: PageProps<"/admin/products">) {
  return (
    <>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Products</h1>
        <Link
          href="/admin/products/new"
          className="flex min-h-12 items-center rounded-lg bg-accent px-5 font-semibold text-foreground"
        >
          Add product
        </Link>
      </div>
      <Suspense fallback={null}>
        <SavedNotice searchParams={props.searchParams} />
      </Suspense>
      <Suspense fallback={<p>Loading products…</p>}>
        <ProductsList />
      </Suspense>
    </>
  );
}
