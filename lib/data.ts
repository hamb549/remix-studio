import { templates as seedTemplates } from "@/lib/catalog";
import { getSupabase } from "@/lib/supabase";
import type {
  Category,
  DesignSystem,
  MotionToken,
  SectionAsset,
  StackInfo,
  Template,
  TemplateSection,
} from "@/lib/types";
import { CATEGORIES } from "@/lib/types";

export interface TemplateSummary {
  slug: string;
  name: string;
  category: Category;
  tagline: string;
  poster: string;
  video: string;
  framework: string;
  sectionCount: number;
  kind: "live" | "sample" | "designed" | "catalog";
  credit?: string;
  sceneId?: string;
  /** Catalog templates only: silent clip or animated still for the card. */
  gif?: string;
  free?: boolean;
}

export function toSummary(template: Template): TemplateSummary {
  return {
    slug: template.slug,
    name: template.name,
    category: template.category,
    tagline: template.tagline,
    poster: template.poster,
    video: template.video,
    framework: template.stack.framework,
    sectionCount: template.sections.length,
    kind: template.kind === "live" ? "live" : template.kind === "designed" ? "designed" : template.kind === "catalog" ? "catalog" : "sample",
    credit: template.credit,
    sceneId: template.sceneId,
    gif: template.gif,
    free: template.free,
  };
}

type SectionRow = {
  id: string;
  name: string;
  position: number;
  purpose: string;
  copy_text: string;
  font_family: string;
  font_size: number;
  line_height: number;
  font_weight: number;
  layout_position: string;
  layout_beside: string;
  layout_structure: string;
  transition_to_next: string;
  template_assets: AssetRow[] | null;
  template_motions: MotionRow[] | null;
};

type AssetRow = {
  kind: SectionAsset["kind"];
  url: string;
  alt: string;
  sort_order: number;
};

type MotionRow = {
  name: string;
  duration_ms: number;
  delay_ms: number;
  easing: string;
  note: string;
  sort_order: number;
};

type TemplateRow = {
  slug: string;
  name: string;
  category: Category;
  tagline: string;
  description: string;
  url: string;
  poster_url: string;
  video_url: string;
  stack: StackInfo;
  design_system: DesignSystem;
  captured_at: string;
  template_sections: SectionRow[] | null;
};

function mapSection(row: SectionRow): TemplateSection {
  const assets = [...(row.template_assets ?? [])].sort(
    (a, b) => a.sort_order - b.sort_order,
  );
  const motions = [...(row.template_motions ?? [])].sort(
    (a, b) => a.sort_order - b.sort_order,
  );

  return {
    id: row.id,
    name: row.name,
    order: row.position,
    purpose: row.purpose,
    copy: row.copy_text,
    typography: {
      fontFamily: row.font_family,
      fontWeight: row.font_weight,
      fontSize: row.font_size,
      lineHeight: row.line_height,
    },
    layout: {
      position: row.layout_position,
      beside: row.layout_beside,
      structure: row.layout_structure,
    },
    assets: assets.map<SectionAsset>((a) => ({
      kind: a.kind,
      url: a.url,
      alt: a.alt,
    })),
    motions: motions.map<MotionToken>((m) => ({
      name: m.name,
      duration: m.duration_ms,
      delay: m.delay_ms,
      easing: m.easing,
      note: m.note,
    })),
    transitionToNext: row.transition_to_next,
  };
}

function mapTemplate(row: TemplateRow): Template {
  const sections = [...(row.template_sections ?? [])]
    .sort((a, b) => a.position - b.position)
    .map(mapSection);

  return {
    id: row.slug,
    slug: row.slug,
    name: row.name,
    category: row.category,
    tagline: row.tagline,
    description: row.description,
    url: row.url,
    poster: row.poster_url,
    video: row.video_url,
    stack: row.stack,
    design: row.design_system,
    sections,
    capturedAt: row.captured_at,
  };
}

const SELECT = `slug, name, category, tagline, description, url, poster_url, video_url,
  stack, design_system, captured_at,
  template_sections (
    id, name, position, purpose, copy_text, font_family, font_size, line_height,
    font_weight, layout_position, layout_beside, layout_structure, transition_to_next,
    template_assets ( kind, url, alt, sort_order ),
    template_motions ( name, duration_ms, delay_ms, easing, note, sort_order )
  )`;

export async function getTemplates(): Promise<Template[]> {
  const supabase = getSupabase();
  if (!supabase) return seedTemplates;

  const { data, error } = await supabase
    .from("templates")
    .select(SELECT)
    .eq("status", "published")
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("[remix-studio] Supabase read failed, using local seed:", error.message);
    return seedTemplates;
  }

  const rows = (data ?? []) as unknown as TemplateRow[];
  if (rows.length === 0) return seedTemplates;
  return rows.map(mapTemplate);
}

export async function getTemplateSlugs(): Promise<string[]> {
  const supabase = getSupabase();
  if (!supabase) return seedTemplates.map((template) => template.slug);

  const { data, error } = await supabase
    .from("templates")
    .select("slug")
    .eq("status", "published")
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) {
    return seedTemplates.map((template) => template.slug);
  }
  return (data as { slug: string }[]).map((row) => row.slug);
}

export async function getTemplateBySlug(slug: string): Promise<Template | null> {
  const supabase = getSupabase();
  if (!supabase) {
    return seedTemplates.find((template) => template.slug === slug) ?? null;
  }

  const { data, error } = await supabase
    .from("templates")
    .select(SELECT)
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (error || !data) {
    if (error) console.error("[remix-studio] Supabase read failed, using local seed:", error.message);
    return seedTemplates.find((template) => template.slug === slug) ?? null;
  }
  return mapTemplate(data as unknown as TemplateRow);
}

export async function getGallery(): Promise<{
  templates: TemplateSummary[];
  categories: readonly Category[];
}> {
  const all = await getTemplates();
  const present = new Set(all.map((template) => template.category));
  return {
    templates: all.map(toSummary),
    categories: CATEGORIES.filter((category) => present.has(category)),
  };
}
