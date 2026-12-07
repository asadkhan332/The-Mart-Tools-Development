import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Supabase client with the secret key. It bypasses Row Level Security, so it
 * must only be used in server code (admin pages, server actions).
 * The "server-only" import makes the build fail if it reaches the browser.
 */
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SECRET_KEY. Copy .env.example to .env.local and fill them in.",
    );
  }
  return createClient(url, key, { auth: { persistSession: false } });
}
