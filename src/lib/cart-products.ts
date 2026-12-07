import "server-only";
import { connection } from "next/server";
import { createPublicClient } from "@/lib/supabase/public";

/** What the cart and checkout pages need to know about each product. */
export type CartProduct = {
  id: number;
  name: string;
  price_pkr: number;
  image_url: string | null;
};

/**
 * Loads every product's name, price and image, fresh on each visit so a price
 * the admin just changed shows up straight away. The store has a small
 * catalogue, so loading all of them is simpler than filtering by cart ids.
 */
export async function getCartProducts(): Promise<CartProduct[]> {
  await connection();
  const { data, error } = await createPublicClient()
    .from("products")
    .select("id, name, price_pkr, image_url")
    .order("id");
  if (error) throw new Error(`Could not load products: ${error.message}`);
  return data ?? [];
}
