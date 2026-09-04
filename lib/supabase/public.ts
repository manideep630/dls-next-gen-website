import { createClient as createSupabaseClient } from "@supabase/supabase-js";

// Public client that does NOT read cookies.
// This allows Next.js to statically generate public pages and use ISR (revalidate)
// without bailing out to dynamic rendering on every request.
export function createPublicClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
  );
}
