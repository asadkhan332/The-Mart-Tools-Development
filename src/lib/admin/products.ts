// Checks the add / edit product form. Shared by the server actions.

export type ProductFormValues = {
  name: string;
  price: string;
  description: string;
  image_url: string;
};

export type ProductFormState = {
  values: ProductFormValues;
  errors: Partial<Record<keyof ProductFormValues | "form", string>>;
};

export type ProductInput = {
  name: string;
  price_pkr: number;
  description: string;
  image_url: string | null;
};

export const NAME_MAX = 120;
export const DESCRIPTION_MAX = 2000;
export const PRICE_MAX = 10_000_000;

export function readProductForm(formData: FormData): ProductFormValues {
  const get = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value : "";
  };
  return {
    name: get("name"),
    price: get("price"),
    description: get("description"),
    image_url: get("image_url"),
  };
}

/** Returns the cleaned product, or the errors to show next to each field. */
export function validateProduct(
  values: ProductFormValues,
): { ok: true; product: ProductInput } | { ok: false; errors: ProductFormState["errors"] } {
  const errors: ProductFormState["errors"] = {};

  const name = values.name.trim();
  if (!name) errors.name = "Enter the product name.";
  else if (name.length > NAME_MAX) errors.name = `Keep the name under ${NAME_MAX} characters.`;

  // Accept "1250", "1,250" or "Rs 1,250". Whole rupees only.
  const priceText = values.price.replace(/rs\.?/i, "").replace(/[,\s]/g, "");
  const price = Number(priceText);
  if (!priceText) errors.price = "Enter the price in rupees.";
  else if (!/^\d+$/.test(priceText) || !Number.isSafeInteger(price))
    errors.price = "Use whole rupees only, for example 1250.";
  else if (price > PRICE_MAX) errors.price = "That price looks too high.";

  const description = values.description.trim();
  if (description.length > DESCRIPTION_MAX)
    errors.description = `Keep the description under ${DESCRIPTION_MAX} characters.`;

  const imageUrl = values.image_url.trim();
  if (imageUrl) {
    let parsed: URL | null = null;
    try {
      parsed = new URL(imageUrl);
    } catch {
      parsed = null;
    }
    if (!parsed || parsed.protocol !== "https:")
      errors.image_url = "Paste a full image link that starts with https://";
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return {
    ok: true,
    product: { name, price_pkr: price, description, image_url: imageUrl || null },
  };
}
