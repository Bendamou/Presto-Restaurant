import { createClient } from "@/lib/supabase/client";

export async function requestPublication() {
  const { data, error } = await createClient().auth.getSession();
  if (error || !data.session) {
    throw new Error("Session administrateur expirée.");
  }

  const response = await fetch("/api/admin/deploy", {
    method: "POST",
    headers: { Authorization: `Bearer ${data.session.access_token}` },
    cache: "no-store",
  });

  if (!response.ok) {
    const result = await response.json().catch(() => null);
    throw new Error(result?.error || "Impossible de démarrer la publication.");
  }
}
