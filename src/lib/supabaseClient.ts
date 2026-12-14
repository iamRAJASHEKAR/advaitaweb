import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export type ProjectInterestInsert = {
  name: string;
  phone: string;
  email?: string;
  company?: string;
  city?: string;
  project_name?: string;
  project_id?: string;
  /** Optional category display name; empty string when not selected. */
  category?: string;
  /** Optional product display name; empty string when not selected. */
  product?: string;
  message?: string;
  source_page?: string;
};

let client: SupabaseClient | null | undefined;

function getSupabaseAnonKey(): string | undefined {
  return (
    import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
  );
}

export function isSupabaseConfigured(): boolean {
  return Boolean(import.meta.env.VITE_SUPABASE_URL && getSupabaseAnonKey());
}

function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) {
    return null;
  }

  if (client === undefined) {
    // Public website must always insert as anon.
    // Do not reuse an admin Auth session left in localStorage (same localhost origin).
    client = createClient(
      import.meta.env.VITE_SUPABASE_URL as string,
      getSupabaseAnonKey() as string,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
          detectSessionInUrl: false,
          storageKey: "advaitaweb-anon",
        },
      },
    );
  }

  return client;
}

const unavailableMessage =
  "Form submission is temporarily unavailable. Please call or WhatsApp us instead.";

export async function submitProjectInterest(
  payload: ProjectInterestInsert,
): Promise<{ ok: true } | { ok: false; message: string }> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return { ok: false, message: unavailableMessage };
  }

  // Ensure we never send an authenticated user JWT from a leftover admin login.
  try {
    await supabase.auth.signOut({ scope: "local" });
  } catch {
    // ignore
  }

  const { error } = await supabase.from("project_interests").insert({
    ...payload,
    category: payload.category ?? "",
    product: payload.product ?? "",
  });

  if (error) {
    console.error("project_interests insert failed", {
      message: error.message,
      code: error.code,
      details: error.details,
      hint: error.hint,
    });
    return {
      ok: false,
      message: error.message || unavailableMessage,
    };
  }

  return { ok: true };
}
