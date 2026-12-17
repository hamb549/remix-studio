import type { Template } from "@/lib/types";
import { withCoreDetails } from "./details";
import { designedTemplates } from "./designed";
import { liveTemplates } from "./live";
import { studioNovak } from "./creative";
import { objetCeramics } from "./product";
import { aurora } from "./restaurant";
import { theQuarterly } from "./studio";
import { buildMotionsiteTemplate, motionsiteRecords } from "./motionsites/build";

/**
 * Four hand-written samples, kept so the gallery still has variety when a live
 * capture fails or a category needs a second look. They are marked "sample"
 * and never pretend to be a real site.
 */
const samples: Template[] = [aurora, studioNovak, objetCeramics, theQuarterly].map(
  (template) => ({
    ...template,
    kind: "sample" as const,
    credit: "Hand-written sample study, not a live site.",
  }),
);

/** Original Remix Studio templates, live captures and samples. */
const baseTemplates: Template[] = [...liveTemplates, ...samples, ...designedTemplates];

const baseSlugs = new Set(baseTemplates.map((template) => template.slug));

/**
 * Every motionsites.ai listing, rebuilt as a full template. Slugs stay equal
 * to the motionsites id unless one of our own templates already uses it.
 */
const catalogTemplates: Template[] = motionsiteRecords.map((record) => {
  const slug = baseSlugs.has(record.slug) ? `${record.slug}-site` : record.slug;
  return buildMotionsiteTemplate(slug === record.slug ? record : { ...record, slug });
});

/**
 * The catalog: live captures, samples, 26 original templates and the full
 * motionsites.ai catalog. Single source of truth for local mode and seed.sql.
 */
export const templates: Template[] = [...baseTemplates, ...catalogTemplates].map(withCoreDetails);

export function findTemplate(slug: string): Template | undefined {
  return templates.find((template) => template.slug === slug);
}
