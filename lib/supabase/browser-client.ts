"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

export function getSupabaseBrowserClient(): SupabaseClient {
  if (typeof window !== "undefined") {
    if ((window as any).__supabase) {
      return (window as any).__supabase;
    }
  }

  client = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      auth: {
        persistSession: true,      // ✅ KEEP USER LOGGED IN
        autoRefreshToken: true,    // ✅ REFRESH TOKEN SILENTLY
        detectSessionInUrl: true,  // ✅ HANDLE REDIRECT LOGINS
      },
      realtime: {
        params: {
          eventsPerSecond: 10,
        },
      },
    }
  );

  if (typeof window !== "undefined") {
    (window as any).__supabase = client;
  }

  return client;
}
