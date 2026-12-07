// Secure admin-only password reset for Ponnu's NEET PG Practice Studio.
// Required Supabase Edge Function secrets:
// SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, ADMIN_EMAIL
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const respond = (body: Record<string, unknown>, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  if (req.method !== "POST") return respond({ error: "Method not allowed" }, 405);

  try {
    const url = Deno.env.get("SUPABASE_URL")!;
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const adminEmail = (Deno.env.get("ADMIN_EMAIL") || "").trim().toLowerCase();
    if (!url || !anonKey || !serviceKey || !adminEmail) {
      return respond({ error: "Server configuration is incomplete." }, 500);
    }

    const authHeader = req.headers.get("Authorization") || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
    if (!token) return respond({ error: "Sign in with the authorised admin account first." }, 401);

    const userClient = createClient(url, anonKey, {
      global: { headers: { Authorization: `Bearer ${token}` } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: { user }, error: authError } = await userClient.auth.getUser(token);
    if (authError || !user?.email || user.email.toLowerCase() !== adminEmail) {
      return respond({ error: "You are not authorised to reset account passwords." }, 403);
    }

    const body = await req.json();
    const targetEmail = String(body.targetEmail || "").trim().toLowerCase();
    const newPassword = String(body.newPassword || "");
    if (!targetEmail || !targetEmail.includes("@")) return respond({ error: "Enter the account email to reset." }, 400);
    if (newPassword.length < 8) return respond({ error: "Use a password with at least 8 characters." }, 400);

    const adminClient = createClient(url, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    let page = 1;
    let targetUser = null;
    while (!targetUser) {
      const { data, error } = await adminClient.auth.admin.listUsers({ page, perPage: 1000 });
      if (error) throw error;
      targetUser = data.users.find((candidate) => candidate.email?.toLowerCase() === targetEmail) || null;
      if (targetUser || data.users.length < 1000) break;
      page++;
    }
    if (!targetUser) return respond({ error: "No account was found with that email address." }, 404);

    const { error: updateError } = await adminClient.auth.admin.updateUserById(targetUser.id, { password: newPassword });
    if (updateError) throw updateError;
    return respond({ success: true, message: "Password updated. The user can now sign in with the new password." });
  } catch (error) {
    console.error("admin-password-reset error:", error);
    return respond({ error: error instanceof Error ? error.message : "Password reset failed." }, 500);
  }
});
