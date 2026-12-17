import type { Template } from "@/lib/types";
import { designedTemplates } from "./designed";
import { liveTemplates } from "./live";
import { studioNovak } from "./creative";
import { objetCeramics } from "./product";
import { aurora } from "./restaurant";
import { theQuarterly } from "./studio";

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

/**
 * The catalog: real sites captured by `npm run extract`, the hand-written
 * samples, then the 26 original full-page templates. This is the single source
 * of truth for local mode and supabase/seed.sql.
 */
export const templates: Template[] = [...liveTemplates, ...samples, ...designedTemplates];

export function findTemplate(slug: string): Template | undefined {
  return templates.find((template) => template.slug === slug);
}
