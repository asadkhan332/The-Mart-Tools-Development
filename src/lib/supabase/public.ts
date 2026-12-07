import { createClient } from "@supabase/supabase-js";

/**
 * Supabase client with the public (publishable) key.
 * Safe for the storefront: it can read products and call place_order only.
 */
export function createPublicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY. Copy .env.example to .env.local and fill them in.",
    );
  }
  return createClient(url, key, { auth: { persistSession: false } });
}
