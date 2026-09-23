import { createClient } from "@supabase/supabase-js";

export async function POST(request: Request) {
  const token = request.headers.get("authorization")?.match(/^Bearer (.+)$/)?.[1];
  if (!token) {
    return Response.json({ error: "Session requise." }, { status: 401 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const deployHook = process.env.VERCEL_DEPLOY_HOOK_URL;

  if (!supabaseUrl || !supabaseKey || !adminEmail || !deployHook) {
    return Response.json({ error: "Publication automatique non configurée." }, { status: 503 });
  }

  const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await supabase.auth.getUser(token);

  if (error || !data.user) {
    return Response.json({ error: "Session invalide." }, { status: 401 });
  }
  if (data.user.email?.toLowerCase() !== adminEmail) {
    return Response.json({ error: "Accès refusé." }, { status: 403 });
  }

  try {
    const url = new URL(deployHook);
    if (url.protocol !== "https:" || url.hostname !== "api.vercel.com" || !url.pathname.startsWith("/v1/integrations/deploy/")) {
      throw new Error("Invalid deploy hook URL");
    }

    const response = await fetch(url, { method: "POST", cache: "no-store" });
    if (!response.ok) {
      console.error("Vercel deploy hook failed:", response.status);
      return Response.json({ error: "Vercel a refusé la publication." }, { status: 502 });
    }
  } catch (error) {
    console.error("Could not trigger Vercel deployment:", error);
    return Response.json({ error: "Impossible de démarrer la publication." }, { status: 502 });
  }

  return Response.json({ queued: true });
}
