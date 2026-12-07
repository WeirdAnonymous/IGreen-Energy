import { getCookie, setCookie, deleteCookie } from "@tanstack/react-start/server";

export { sameOrigin } from "@/lib/request-origin";

const cookieName = "sol_session";
const maxConversations = 50;

export async function hashToken(token: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function getSessionHash() {
  const token = getCookie(cookieName);
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return null;
  return hashToken(token);
}

function toSummary(conversation: {
  id: string;
  title: string;
  updated_at: string;
  last_message_at: string | null;
  busy_until: string | null;
  generation_id: string | null;
}) {
  const busy = Boolean(
    conversation.busy_until && new Date(conversation.busy_until).getTime() > Date.now(),
  );
  return {
    id: conversation.id,
    title: conversation.title,
    updatedAt: conversation.updated_at,
    lastMessageAt: conversation.last_message_at,
    busy,
    generationId: busy ? conversation.generation_id : null,
  };
}

export async function listConversations() {
  const tokenHash = await getSessionHash();
  if (!tokenHash) return [];
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("sol_conversations")
    .select("id,title,updated_at,last_message_at,busy_until,generation_id")
    .eq("token_hash", tokenHash)
    .gt("expires_at", new Date().toISOString())
    .order("updated_at", { ascending: false })
    .limit(maxConversations);
  if (error) throw new Error("Não foi possível abrir o histórico.");
  return (data ?? []).map(toSummary);
}

export async function readConversation(conversationId: string) {
  const tokenHash = await getSessionHash();
  if (!tokenHash) return null;
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("sol_conversations")
    .select("id,title,updated_at,last_message_at,busy_until,generation_id,token_hash")
    .eq("id", conversationId)
    .eq("token_hash", tokenHash)
    .gt("expires_at", new Date().toISOString())
    .maybeSingle();
  if (error) throw new Error("Não foi possível abrir a conversa.");
  if (!data) return null;
  return { ...data, summary: toSummary(data) };
}

export async function createConversation(request: Request) {
  const existingToken = getCookie(cookieName);
  const validToken = existingToken && /^[a-f0-9]{64}$/.test(existingToken) ? existingToken : null;
  const token =
    validToken ??
    Array.from(crypto.getRandomValues(new Uint8Array(32)), (b) =>
      b.toString(16).padStart(2, "0"),
    ).join("");
  const isNewSession = !validToken;
  const tokenHash = await hashToken(token);
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { count, error: countError } = await supabaseAdmin
    .from("sol_conversations")
    .select("id", { count: "exact", head: true })
    .eq("token_hash", tokenHash)
    .gt("expires_at", new Date().toISOString());
  if (countError) throw new Error("Não foi possível conferir seu histórico.");
  if ((count ?? 0) >= maxConversations) throw new Error("LIMIT_REACHED");

  const { data, error } = await supabaseAdmin
    .from("sol_conversations")
    .insert({ token_hash: tokenHash })
    .select("id")
    .single();
  if (error) throw new Error("Não foi possível iniciar o atendimento.");

  if (isNewSession) {
    const forwardedProtocol = request.headers.get("x-forwarded-proto");
    const secure = forwardedProtocol
      ? forwardedProtocol === "https"
      : new URL(request.url).protocol === "https:";
    setCookie(cookieName, token, {
      httpOnly: true,
      secure,
      sameSite: "lax",
      path: "/",
      maxAge: 30 * 86400,
    });
  }
  return data.id;
}

export function clearConversationCookie() {
  deleteCookie(cookieName, { path: "/" });
}
