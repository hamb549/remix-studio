"use client";

import { readLocal, removeLocal, writeLocal } from "@/lib/local-store";
import { getBrowserSupabase } from "@/lib/supabase-browser";
import type { BrandKitRecord, RemixContent, RemixRecord } from "@/lib/types";

const BRAND_KEY = "brand-kits:v1";
const REMIX_KEY = "remixes:v1";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isUuid(value: string): boolean {
  return UUID.test(value);
}

/** The signed-in user id, or null in local-only mode. */
async function currentUserId(): Promise<string | null> {
  const supabase = getBrowserSupabase();
  if (!supabase) return null;
  try {
    const { data } = await supabase.auth.getUser();
    return data.user?.id ?? null;
  } catch {
    return null;
  }
}

function mergeById<T extends { id: string }>(primary: T[], secondary: T[]): T[] {
  const seen = new Set(primary.map((item) => item.id));
  return [...primary, ...secondary.filter((item) => !seen.has(item.id))];
}

/* -------------------------------------------------------------------------- */
/* Brand kits                                                                 */
/* -------------------------------------------------------------------------- */

type BrandRow = {
  id: string;
  name: string;
  tagline: string | null;
  description: string | null;
  category: BrandKitRecord["category"];
  audience: string | null;
  cta: string | null;
  accent_color: string;
  font_display: string;
  font_body: string;
  links: BrandKitRecord["links"] | null;
  assets: { logo?: BrandKitRecord["logo"]; photos?: BrandKitRecord["photos"] } | null;
  created_at: string;
  updated_at: string;
};

function brandFromRow(row: BrandRow): BrandKitRecord {
  return {
    id: row.id,
    name: row.name,
    tagline: row.tagline ?? "",
    description: row.description ?? "",
    category: row.category,
    audience: row.audience ?? "",
    cta: row.cta ?? "",
    accentColor: row.accent_color,
    fontHeading: row.font_display || "system",
    fontBody: row.font_body || "system",
    links: row.links ?? [],
    logo: row.assets?.logo ?? null,
    photos: row.assets?.photos ?? [],
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    synced: true,
  };
}

export async function listBrandKits(): Promise<BrandKitRecord[]> {
  const local = (await readLocal<BrandKitRecord[]>(BRAND_KEY)) ?? [];
  const supabase = getBrowserSupabase();
  let cloud: BrandKitRecord[] = [];

  if (supabase) {
    const { data: userData } = await supabase.auth.getUser();
    if (userData.user) {
      const { data, error } = await supabase
        .from("brand_kits")
        .select(
          "id, name, tagline, description, category, audience, cta, accent_color, font_display, font_body, links, assets, created_at, updated_at",
        )
        .order("updated_at", { ascending: false });

      if (!error && data) {
        cloud = (data as unknown as BrandRow[]).map(brandFromRow);
      }
    }
  }

  return mergeById(local, cloud).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export async function getBrandKit(id: string): Promise<BrandKitRecord | null> {
  const kits = await listBrandKits();
  return kits.find((kit) => kit.id === id) ?? null;
}

export async function saveBrandKit(kit: BrandKitRecord): Promise<BrandKitRecord> {
  const userId = await currentUserId();
  const next = {
    ...kit,
    updatedAt: new Date().toISOString(),
    synced: userId ? await mirrorBrandKit(kit, userId) : false,
  };

  const kits = (await readLocal<BrandKitRecord[]>(BRAND_KEY)) ?? [];
  const index = kits.findIndex((item) => item.id === kit.id);
  if (index >= 0) kits[index] = next;
  else kits.unshift(next);
  await writeLocal(BRAND_KEY, kits);
  return next;
}

export async function deleteBrandKit(id: string): Promise<void> {
  const kits = (await readLocal<BrandKitRecord[]>(BRAND_KEY)) ?? [];
  await writeLocal(
    BRAND_KEY,
    kits.filter((kit) => kit.id !== id),
  );
  const supabase = getBrowserSupabase();
  if (supabase) {
    await supabase.from("brand_kits").delete().eq("id", id);
  }
}

/* -------------------------------------------------------------------------- */
/* Remixes                                                                    */
/* -------------------------------------------------------------------------- */

type RemixRow = {
  id: string;
  template_id: string;
  template_name: string | null;
  brand_kit_id: string;
  brand_name: string | null;
  content: RemixContent;
  asset_map: RemixRecord["assetMap"] | null;
  device: RemixRecord["device"];
  created_at: string;
  updated_at: string;
};

function remixFromRow(row: RemixRow): RemixRecord {
  return {
    id: row.id,
    templateSlug: row.template_id,
    templateName: row.template_name ?? row.template_id,
    templateCategory: "Restaurant",
    brandKitId: row.brand_kit_id,
    brandName: row.brand_name ?? "",
    content: row.content,
    assetMap: row.asset_map ?? {},
    device: row.device ?? "desktop",
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    synced: true,
  };
}

export async function listRemixes(): Promise<RemixRecord[]> {
  const local = (await readLocal<RemixRecord[]>(REMIX_KEY)) ?? [];
  const supabase = getBrowserSupabase();
  let cloud: RemixRecord[] = [];

  if (supabase) {
    const { data: userData } = await supabase.auth.getUser();
    if (userData.user) {
      const { data, error } = await supabase
        .from("remixes")
        .select(
          "id, template_id, template_name, brand_kit_id, brand_name, content, asset_map, device, created_at, updated_at",
        )
        .order("updated_at", { ascending: false });

      if (!error && data) {
        cloud = (data as unknown as RemixRow[]).map(remixFromRow);
      }
    }
  }

  return mergeById(local, cloud).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export async function getRemix(id: string): Promise<RemixRecord | null> {
  const remixes = await listRemixes();
  return remixes.find((remix) => remix.id === id) ?? null;
}

export async function saveRemix(remix: RemixRecord): Promise<RemixRecord> {
  const userId = await currentUserId();
  const next = {
    ...remix,
    updatedAt: new Date().toISOString(),
    synced: userId ? await mirrorRemix(remix, userId) : false,
  };

  const remixes = (await readLocal<RemixRecord[]>(REMIX_KEY)) ?? [];
  const index = remixes.findIndex((item) => item.id === remix.id);
  if (index >= 0) remixes[index] = next;
  else remixes.unshift(next);
  await writeLocal(REMIX_KEY, remixes);
  return next;
}

export async function deleteRemix(id: string): Promise<void> {
  const remixes = (await readLocal<RemixRecord[]>(REMIX_KEY)) ?? [];
  await writeLocal(
    REMIX_KEY,
    remixes.filter((remix) => remix.id !== id),
  );
  const supabase = getBrowserSupabase();
  if (supabase) {
    await supabase.from("remixes").delete().eq("id", id);
  }
}

export async function duplicateRemix(id: string): Promise<RemixRecord | null> {
  const original = await getRemix(id);
  if (!original) return null;
  const now = new Date().toISOString();
  const copy: RemixRecord = {
    ...original,
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
    synced: false,
  };
  return saveRemix(copy);
}

export async function clearRemixDraft(templateSlug: string): Promise<void> {
  await removeLocal(draftKey(templateSlug));
}

/* -------------------------------------------------------------------------- */
/* Draft (so a half-finished remix survives a reload)                         */
/* -------------------------------------------------------------------------- */

export type RemixDraft = {
  brandKitId: string;
  content: RemixContent;
  assetMap: RemixRecord["assetMap"];
  device: RemixRecord["device"];
  updatedAt: string;
};

export function draftKey(templateSlug: string): string {
  return `remix-draft:${templateSlug}`;
}

export async function readRemixDraft(
  templateSlug: string,
): Promise<RemixDraft | null> {
  return readLocal<RemixDraft>(draftKey(templateSlug));
}

export async function writeRemixDraft(
  templateSlug: string,
  draft: RemixDraft,
): Promise<void> {
  await writeLocal(draftKey(templateSlug), draft);
}

/* -------------------------------------------------------------------------- */
/* Cloud mirror (only when signed in)                                         */
/* -------------------------------------------------------------------------- */

async function mirrorBrandKit(kit: BrandKitRecord, userId: string): Promise<boolean> {
  const supabase = getBrowserSupabase();
  if (!supabase) return false;
  if (!isUuid(kit.id)) {
    // Old local ids are not database ids. The kit still works locally.
    console.warn("[remix-studio] kit id is not a UUID, skipped cloud sync.");
    return false;
  }

  const { error } = await supabase.from("brand_kits").upsert(
    {
      id: kit.id,
      user_id: userId,
      name: kit.name,
      tagline: kit.tagline,
      description: kit.description,
      category: kit.category,
      audience: kit.audience,
      cta: kit.cta,
      accent_color: kit.accentColor,
      background_color: "#FFFFFF",
      text_color: "#111110",
      font_display: kit.fontHeading,
      font_body: kit.fontBody,
      logo_url: kit.logo?.url ?? null,
      notes: "",
      links: kit.links,
      assets: { logo: kit.logo, photos: kit.photos },
      created_at: kit.createdAt,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "id" },
  );

  if (error) {
    console.warn("[remix-studio] brand kit sync skipped:", error.message);
    return false;
  }
  return true;
}

async function mirrorRemix(remix: RemixRecord, userId: string): Promise<boolean> {
  const supabase = getBrowserSupabase();
  if (!supabase) return false;
  if (!isUuid(remix.id) || !isUuid(remix.brandKitId)) {
    console.warn("[remix-studio] remix or kit id is not a UUID, skipped cloud sync.");
    return false;
  }

  const { error } = await supabase.from("remixes").upsert(
    {
      id: remix.id,
      user_id: userId,
      template_id: remix.templateSlug,
      brand_kit_id: remix.brandKitId,
      template_name: remix.templateName,
      brand_name: remix.brandName,
      status: "ready",
      prompt: "",
      preview_url: `/remix/${remix.id}/preview`,
      content: remix.content,
      asset_map: remix.assetMap,
      device: remix.device,
      created_at: remix.createdAt,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "id" },
  );

  if (error) {
    console.warn("[remix-studio] remix sync skipped:", error.message);
    return false;
  }
  return true;
}
