import { templates as catalog } from "@/lib/catalog";
import { getServiceSupabase } from "@/lib/supabase-server";
import type { BrandKitRecord, RemixContent, RemixRecord } from "@/lib/types";
import type { ToolStore } from "@/lib/mcp/tools";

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

function toKit(row: BrandRow): BrandKitRecord {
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

function toRemix(row: RemixRow): RemixRecord {
  const known = catalog.find((template) => template.slug === row.template_id);
  return {
    id: row.id,
    templateSlug: row.template_id,
    templateName: row.template_name ?? known?.name ?? row.template_id,
    templateCategory: known?.category ?? "Restaurant",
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

/**
 * Store backed by Supabase with the service role, always scoped to the token
 * owner. RLS still protects the anon key; this client bypasses it by design,
 * so every query filters on user_id.
 */
export function createCloudStore(userId: string): ToolStore | null {
  const admin = getServiceSupabase();
  if (!admin) return null;

  const brandColumns =
    "id, name, tagline, description, category, audience, cta, accent_color, font_display, font_body, links, assets, created_at, updated_at";

  return {
    async listBrandKits() {
      const { data, error } = await admin
        .from("brand_kits")
        .select(brandColumns)
        .eq("user_id", userId)
        .order("updated_at", { ascending: false });
      if (error) throw new Error(`Could not read brand kits: ${error.message}`);
      return (data as unknown as BrandRow[]).map(toKit);
    },

    async getBrandKit(id) {
      const { data, error } = await admin
        .from("brand_kits")
        .select(brandColumns)
        .eq("id", id)
        .eq("user_id", userId)
        .maybeSingle();
      if (error) throw new Error(`Could not read the brand kit: ${error.message}`);
      return data ? toKit(data as unknown as BrandRow) : null;
    },

    async createBrandKit(kit) {
      const { data, error } = await admin
        .from("brand_kits")
        .insert({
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
          updated_at: kit.updatedAt,
        })
        .select(brandColumns)
        .single();
      if (error) throw new Error(`Could not save the brand kit: ${error.message}`);
      return toKit(data as unknown as BrandRow);
    },

    async listRemixes() {
      const { data, error } = await admin
        .from("remixes")
        .select(
          "id, template_id, template_name, brand_kit_id, brand_name, content, asset_map, device, created_at, updated_at",
        )
        .eq("user_id", userId)
        .order("updated_at", { ascending: false });
      if (error) throw new Error(`Could not read remixes: ${error.message}`);
      return (data as unknown as RemixRow[]).map(toRemix);
    },

    async createRemix(remix) {
      // The kit must belong to the same user, otherwise the row would point at
      // someone else's data.
      const { data: kit } = await admin
        .from("brand_kits")
        .select("id")
        .eq("id", remix.brandKitId)
        .eq("user_id", userId)
        .maybeSingle();
      if (!kit) throw new Error("That brand kit does not belong to this account.");

      const { data, error } = await admin
        .from("remixes")
        .insert({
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
          updated_at: remix.updatedAt,
        })
        .select(
          "id, template_id, template_name, brand_kit_id, brand_name, content, asset_map, device, created_at, updated_at",
        )
        .single();

      if (error) throw new Error(`Could not save the remix: ${error.message}`);
      return toRemix(data as unknown as RemixRow);
    },
  };
}
