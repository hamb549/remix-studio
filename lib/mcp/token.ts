import { createHash } from "node:crypto";
import { getServiceSupabase } from "@/lib/supabase-server";

export function hashToken(raw: string): string {
  return createHash("sha256").update(raw).digest("hex");
}

export type TokenAuth = { userId: string; tokenId: string };

/**
 * Look up a personal token by its hash. Tokens are stored hashed, so the raw
 * value is never readable from the database.
 */
export async function verifyApiToken(raw: string): Promise<TokenAuth | null> {
  const admin = getServiceSupabase();
  if (!admin || !raw) return null;

  const { data, error } = await admin
    .from("api_tokens")
    .select("id, user_id")
    .eq("token_hash", hashToken(raw))
    .maybeSingle();

  if (error || !data) return null;

  // Best effort stamp, so the settings screen can show the last use.
  await admin
    .from("api_tokens")
    .update({ last_used_at: new Date().toISOString() })
    .eq("id", data.id);

  return { userId: data.user_id as string, tokenId: data.id as string };
}

export function bearerToken(request: Request): string | null {
  const header = request.headers.get("authorization");
  if (!header) return null;
  const match = /^Bearer\s+(.+)$/i.exec(header.trim());
  return match ? match[1].trim() : null;
}
