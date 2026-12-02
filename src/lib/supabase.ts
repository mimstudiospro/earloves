import { createClient } from "@supabase/supabase-js";
import type { SupabaseClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

/** True only when both env vars are set. */
export const supabaseConfigured = Boolean(url && key);

/**
 * Null when unconfigured — the app must not crash, it just shows the
 * request form as unavailable with a clear message.
 *
 * The publishable (anon) key is the only credential and it ships in
 * the client bundle by design. It writes only to the
 * `playlist_requests` table (anon insert), the same table the main
 * site's request form wrote to.
 */
export const supabase: SupabaseClient | null =
  supabaseConfigured && url && key ? createClient(url, key) : null;
