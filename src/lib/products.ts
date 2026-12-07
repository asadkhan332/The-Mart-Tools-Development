import { cacheLife, cacheTag } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import type { Product } from "@/lib/types";

/**
 * Cache tag for product data. After the admin adds or edits a product, call
 * updateTag(PRODUCTS_TAG) (or revalidateTag) so the shop shows the change
 * at once. Without that, the shop picks up changes within about a minute.
 */
export const PRODUCTS_TAG = "products";

const PRODUCT_COLUMNS =
  "id, name, description, price_pkr, image_url, category, stock, created_at, updated_at";

/** All products, oldest first (so the 10 sample products keep their order). */
export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(PRODUCTS_TAG);

  const { data, error } = await createPublicClient()
    .from("products")
    .select(PRODUCT_COLUMNS)
    .order("id", { ascending: true });

  if (error) throw new Error(`Could not load products: ${error.message}`);
  return (data ?? []) as Product[];
}

/** One product by id, or null if there is no such product. */
export async function getProduct(id: number): Promise<Product | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag(PRODUCTS_TAG);

  const { data, error } = await createPublicClient()
    .from("products")
    .select(PRODUCT_COLUMNS)
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(`Could not load product ${id}: ${error.message}`);
  return (data as Product | null) ?? null;
}
