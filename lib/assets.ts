"use client";

import { newId } from "@/lib/brand";
import { getBrowserSupabase } from "@/lib/supabase-browser";
import type { BrandAsset } from "@/lib/types";

export const MAX_UPLOAD_BYTES = 20 * 1024 * 1024;
export const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];

export class UploadError extends Error {}

type ApiResponse = {
  url: string;
  sharpUrl: string | null;
  width: number;
  height: number;
  beforeBytes: number;
  afterBytes: number;
  sharpBytes: number;
  storage: "local" | "supabase";
};

/**
 * Sends one image to /api/assets, where sharp strips metadata, fixes
 * orientation, limits it to 2400px and makes a sharpened 2x copy.
 */
export async function uploadAsset(
  file: File,
  kind: BrandAsset["kind"],
): Promise<BrandAsset> {
  if (!ACCEPTED_TYPES.includes(file.type)) {
    throw new UploadError("Use a JPG, PNG, WebP or AVIF image.");
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new UploadError("That file is over 20 MB. Use a smaller image.");
  }

  const body = new FormData();
  body.append("file", file);
  body.append("kind", kind);

  // The API stores files under the signed-in user's folder. Signed out, it
  // returns data URLs so the app still works without an account.
  const supabase = getBrowserSupabase();
  let token: string | undefined;
  if (supabase) {
    const { data } = await supabase.auth.getSession();
    token = data.session?.access_token;
  }

  const response = await fetch("/api/assets", {
    method: "POST",
    body,
    headers: token ? { authorization: `Bearer ${token}` } : undefined,
  });
  if (!response.ok) {
    const message = await response
      .json()
      .then((data: { error?: string }) => data.error)
      .catch(() => null);
    throw new UploadError(message ?? "The image could not be processed.");
  }

  const data = (await response.json()) as ApiResponse;
  return {
    id: newId(kind),
    kind,
    name: file.name,
    url: data.url,
    sharpUrl: data.sharpUrl,
    width: data.width,
    height: data.height,
    beforeBytes: data.beforeBytes,
    afterBytes: data.afterBytes,
    sharpBytes: data.sharpBytes,
    storage: data.storage,
    createdAt: new Date().toISOString(),
  };
}
