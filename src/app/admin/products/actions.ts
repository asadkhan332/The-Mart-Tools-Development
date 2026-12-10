"use server";

// Server actions for adding and editing products. They run on the server with
// the secret key (see src/lib/supabase/admin.ts). Nothing here deletes data.
//
// Each action checks the admin sign-in first (requireAdmin), because server
// actions can be called directly, not only from the admin pages.

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/admin/auth";
import {
  readProductForm,
  validateProduct,
  type ProductFormState,
} from "@/lib/admin/products";

// The storefront caches its product reads under this tag (Catalog thread,
// src/lib/products.ts). Expiring it makes changes show in the shop at once.
const PRODUCTS_CACHE_TAG = "products";

function refreshStore() {
  updateTag(PRODUCTS_CACHE_TAG);
  revalidatePath("/admin/products");
}

export async function createProduct(
  _prev: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  await requireAdmin();
  const values = readProductForm(formData);
  const result = validateProduct(values);
  if (!result.ok) return { values, errors: result.errors };

  const { error } = await createAdminClient().from("products").insert(result.product);
  if (error) {
    console.error("createProduct failed", error);
    return { values, errors: { form: "The product could not be saved. Please try again." } };
  }

  refreshStore();
  redirect("/admin/products?saved=added");
}

export async function updateProduct(
  productId: number,
  _prev: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  await requireAdmin();
  const values = readProductForm(formData);
  if (!Number.isSafeInteger(productId) || productId <= 0) {
    return { values, errors: { form: "This product could not be found." } };
  }
  const result = validateProduct(values);
  if (!result.ok) return { values, errors: result.errors };

  const { data, error } = await createAdminClient()
    .from("products")
    .update(result.product)
    .eq("id", productId)
    .select("id");
  if (error) {
    console.error("updateProduct failed", error);
    return { values, errors: { form: "The changes could not be saved. Please try again." } };
  }
  if (!data || data.length === 0) {
    return { values, errors: { form: "This product could not be found." } };
  }

  refreshStore();
  redirect("/admin/products?saved=updated");
}
