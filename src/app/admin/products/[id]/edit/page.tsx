import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/admin/auth";
import type { Product } from "@/lib/types";
import { ProductForm } from "../../product-form";
import { updateProduct } from "../../actions";

async function EditProduct({ params }: { params: PageProps<"/admin/products/[id]/edit">["params"] }) {
  const { id } = await params;
  await requireAdmin();
  await connection(); // always read the latest product
  const productId = Number(id);
  if (!/^\d+$/.test(id) || !Number.isSafeInteger(productId)) notFound();

  const { data, error } = await createAdminClient()
    .from("products")
    .select("id, name, price_pkr, description, image_url")
    .eq("id", productId)
    .maybeSingle();

  if (error) {
    console.error("Loading product failed", error);
    return (
      <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-red-800">
        This product could not be loaded. Please refresh the page.
      </p>
    );
  }
  if (!data) notFound();

  const product = data as Pick<Product, "id" | "name" | "price_pkr" | "description" | "image_url">;
  return (
    <ProductForm
      action={updateProduct.bind(null, product.id)}
      initial={{
        name: product.name,
        price: String(product.price_pkr),
        description: product.description,
        image_url: product.image_url ?? "",
      }}
      submitLabel="Save changes"
    />
  );
}

export default function EditProductPage(props: PageProps<"/admin/products/[id]/edit">) {
  return (
    <>
      <h1 className="mb-4 text-2xl font-semibold">Edit product</h1>
      <Suspense fallback={<p>Loading product…</p>}>
        <EditProduct params={props.params} />
      </Suspense>
    </>
  );
}
