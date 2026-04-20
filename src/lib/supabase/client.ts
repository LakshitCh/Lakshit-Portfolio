// safe browser client that returns null if supabase isn't configured
// all admin pages should use this instead of directly calling createBrowserClient
import { createBrowserClient } from "@supabase/ssr";

export function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return null;

  return createBrowserClient(url, key);
}
