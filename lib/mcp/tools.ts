import { templates as catalog } from "@/lib/catalog";
import { generateContent, generateField } from "@/lib/copywriter";
import { buildRemixPrompt, type BrandOverrides } from "@/lib/remix-prompt";
import type {
  Category,
  Device,
  RemixContent,
  RemixRecord,
  BrandKitRecord,
  Template,
} from "@/lib/types";
import { CATEGORIES } from "@/lib/types";

/** Persistence the tools need. Cloud mode and local stdio mode both implement this. */
export interface ToolStore {
  listBrandKits(): Promise<BrandKitRecord[]>;
  getBrandKit(id: string): Promise<BrandKitRecord | null>;
  createBrandKit(kit: BrandKitRecord): Promise<BrandKitRecord>;
  listRemixes(): Promise<RemixRecord[]>;
  createRemix(remix: RemixRecord): Promise<RemixRecord>;
}

export interface ToolContext {
  store: ToolStore;
  baseUrl: string;
}

export interface ToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
}

const linksSchema = {
  type: "array",
  items: {
    type: "object",
    properties: { label: { type: "string" }, url: { type: "string" } },
    required: ["label", "url"],
    additionalProperties: false,
  },
  description: "Menu, booking, Instagram and maps links.",
};

export const toolDefinitions: ToolDefinition[] = [
  {
    name: "list_templates",
    description:
      "List the website studies in Remix Studio. Filter by category and free text. Returns id, name, category, stack, section count and the preview video link.",
    inputSchema: {
      type: "object",
      properties: {
        category: { type: "string", enum: [...CATEGORIES] },
        search: { type: "string", description: "Match name, tagline or stack." },
      },
      additionalProperties: false,
    },
  },
  {
    name: "get_template",
    description:
      "Get one complete template study: colours, fonts, type scale, spacing, radii, buttons, breakpoints, every section with copy, layout, assets, motion and transitions, the stack, and the generated remix prompt.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Template id or slug, for example 'aurora'." },
      },
      required: ["id"],
      additionalProperties: false,
    },
  },
  {
    name: "get_section",
    description:
      "Get one section of a template in full. Use the section id or its 1-based order number.",
    inputSchema: {
      type: "object",
      properties: {
        templateId: { type: "string" },
        section: {
          description: "Section id (string) or 1-based order number.",
          anyOf: [{ type: "string" }, { type: "integer", minimum: 1 }],
        },
      },
      required: ["templateId", "section"],
      additionalProperties: false,
    },
  },
  {
    name: "search_sections",
    description:
      "Search every section of every template for a word or phrase. Looks in copy, fonts, motion names, easing, assets, layout and transitions.",
    inputSchema: {
      type: "object",
      properties: {
        text: { type: "string", description: "Word or phrase, case does not matter." },
      },
      required: ["text"],
      additionalProperties: false,
    },
  },
  {
    name: "get_remix_prompt",
    description:
      "Get the ready-to-paste remix prompt for a template. Pass brand values to fill the placeholders; without them the prompt keeps bracketed placeholders.",
    inputSchema: {
      type: "object",
      properties: {
        templateId: { type: "string" },
        brand: {
          type: "object",
          properties: {
            name: { type: "string" },
            description: { type: "string" },
            audience: { type: "string" },
            accent: { type: "string" },
            headingFont: { type: "string" },
            bodyFont: { type: "string" },
            cta: { type: "string" },
            email: { type: "string" },
            location: { type: "string" },
            assets: { type: "string" },
          },
          additionalProperties: false,
        },
      },
      required: ["templateId"],
      additionalProperties: false,
    },
  },
  {
    name: "create_brand_kit",
    description:
      "Save a brand kit for the current account (or locally in stdio mode). Only the name is required. Returns the saved kit with its id.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string" },
        tagline: { type: "string" },
        description: { type: "string" },
        category: { type: "string", enum: [...CATEGORIES] },
        customers: { type: "string", description: "Who the customers are." },
        cta: { type: "string", description: "Main call to action." },
        colors: {
          type: "object",
          properties: { accent: { type: "string", description: "Hex, for example #1F5C4A." } },
          additionalProperties: false,
        },
        fonts: {
          type: "object",
          properties: {
            heading: { type: "string", description: "system, arial, georgia, times, verdana or courier." },
            body: { type: "string" },
          },
          additionalProperties: false,
        },
        links: linksSchema,
      },
      required: ["name"],
      additionalProperties: false,
    },
  },
  {
    name: "create_remix",
    description:
      "Create a saved remix from a template and a brand kit. Copy is generated from the kit unless you override fields. Returns the remix id and its preview URL.",
    inputSchema: {
      type: "object",
      properties: {
        templateId: { type: "string" },
        brandKitId: { type: "string" },
        content: {
          type: "object",
          description: "Optional copy overrides.",
          properties: {
            headline: { type: "string" },
            subheadline: { type: "string" },
            about: { type: "string" },
            services: {
              type: "array",
              items: {
                type: "object",
                properties: { title: { type: "string" }, description: { type: "string" } },
                required: ["title", "description"],
                additionalProperties: false,
              },
            },
            ctaLabel: { type: "string" },
            contact: {
              type: "object",
              properties: {
                email: { type: "string" },
                phone: { type: "string" },
                address: { type: "string" },
              },
              additionalProperties: false,
            },
          },
          additionalProperties: false,
        },
        assetMap: {
          type: "object",
          description: "Image slot id to brand asset id, or 'original'.",
          additionalProperties: { type: "string" },
        },
        device: { type: "string", enum: ["phone", "tablet", "desktop"] },
      },
      required: ["templateId", "brandKitId"],
      additionalProperties: false,
    },
  },
  {
    name: "list_remixes",
    description: "List the saved remixes for the current account, newest first, with preview links.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "write_copy",
    description:
      "Draft copy for one field from a brand kit and a template. Fields: headline, subheadline, about, services, all. Returns text only, nothing is saved.",
    inputSchema: {
      type: "object",
      properties: {
        brandKitId: { type: "string" },
        templateId: { type: "string" },
        field: {
          type: "string",
          enum: ["headline", "subheadline", "about", "services", "all"],
        },
      },
      required: ["brandKitId", "templateId", "field"],
      additionalProperties: false,
    },
  },
];

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

function findTemplate(id: string): Template {
  const template = catalog.find((item) => item.id === id || item.slug === id);
  if (!template) throw new Error(`Template "${id}" not found.`);
  return template;
}

function brandInput(kit: BrandKitRecord) {
  return {
    name: kit.name,
    tagline: kit.tagline,
    description: kit.description,
    category: kit.category,
    audience: kit.audience,
    cta: kit.cta,
    links: kit.links,
  };
}

function previewUrl(baseUrl: string, id: string): string {
  return `${baseUrl.replace(/\/$/, "")}/remix/${id}/preview`;
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function asString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function uuid(): string {
  return crypto.randomUUID();
}

function mergeContent(
  base: RemixContent,
  raw: unknown,
): RemixContent {
  const overrides = asRecord(raw);
  const services = Array.isArray(overrides.services)
    ? overrides.services
        .map((item) => asRecord(item))
        .filter((item) => asString(item.title))
        .slice(0, 6)
        .map((item) => ({
          title: asString(item.title) ?? "",
          description: asString(item.description) ?? "",
        }))
    : base.services;

  const contact = asRecord(overrides.contact);

  return {
    headline: asString(overrides.headline) ?? base.headline,
    subheadline: asString(overrides.subheadline) ?? base.subheadline,
    about: asString(overrides.about) ?? base.about,
    services,
    ctaLabel: asString(overrides.ctaLabel) ?? base.ctaLabel,
    contact: {
      email: asString(contact.email) ?? base.contact.email,
      phone: asString(contact.phone) ?? base.contact.phone,
      address: asString(contact.address) ?? base.contact.address,
    },
  };
}

/* -------------------------------------------------------------------------- */
/* Tool runner                                                                */
/* -------------------------------------------------------------------------- */

export async function runTool(
  name: string,
  rawArgs: unknown,
  context: ToolContext,
): Promise<unknown> {
  const args = asRecord(rawArgs);

  switch (name) {
    case "list_templates": {
      const category = asString(args.category)?.toLowerCase();
      const search = asString(args.search)?.toLowerCase();

      if (
        category &&
        !CATEGORIES.some((item) => item.toLowerCase() === category)
      ) {
        throw new Error(
          `Unknown category "${args.category}". Use one of: ${CATEGORIES.join(", ")}.`,
        );
      }

      const items = catalog
        .filter((template) => {
          if (category && template.category.toLowerCase() !== category) return false;
          if (!search) return true;
          return [
            template.name,
            template.tagline,
            template.category,
            template.stack.framework,
            template.stack.styling,
            template.stack.animation,
          ]
            .join(" ")
            .toLowerCase()
            .includes(search);
        })
        .map((template) => ({
          id: template.id,
          name: template.name,
          category: template.category,
          tagline: template.tagline,
          kind: template.kind ?? "sample",
          credit: template.credit,
          stack: template.stack,
          sectionCount: template.sections.length,
          previewVideo: template.video,
          poster: template.poster,
          originalSite: template.url,
        }));

      return {
        count: items.length,
        categories: [...CATEGORIES],
        templates: items,
      };
    }

    case "get_template": {
      const template = findTemplate(
        asString(args.id) ?? asString(args.templateId) ?? "",
      );
      return {
        ...template,
        prompt: buildRemixPrompt(template),
      };
    }

    case "get_section": {
      const template = findTemplate(asString(args.templateId) ?? asString(args.id) ?? "");
      const selector = args.section;
      const section =
        typeof selector === "number"
          ? template.sections.find((item) => item.order === selector)
          : template.sections.find(
              (item) =>
                item.id === selector ||
                String(item.order) === String(selector).trim(),
            );

      if (!section) {
        throw new Error(
          `Section "${String(selector)}" not found. Use an id or a number from 1 to ${template.sections.length}.`,
        );
      }

      return {
        template: {
          id: template.id,
          name: template.name,
          category: template.category,
        },
        section,
        transitionToNext: section.transitionToNext,
      };
    }

    case "search_sections": {
      const text = asString(args.text);
      if (!text) throw new Error("Pass a search word in 'text'.");
      const needle = text.toLowerCase();
      const results: unknown[] = [];

      for (const template of catalog) {
        for (const section of template.sections) {
          const hits: { field: string; value: string }[] = [];
          const check = (field: string, value: string) => {
            if (value && value.toLowerCase().includes(needle)) {
              hits.push({ field, value });
            }
          };

          check("copy", section.copy);
          check("purpose", section.purpose);
          check("name", section.name);
          check("font", section.typography.fontFamily);
          check("layout.position", section.layout.position);
          check("layout.beside", section.layout.beside);
          check("layout.structure", section.layout.structure);
          check("transition", section.transitionToNext);
          for (const asset of section.assets) {
            check(`asset.${asset.kind}`, `${asset.alt} ${asset.url}`);
          }
          for (const motion of section.motions) {
            check(`motion.${motion.name}`, `${motion.note} ${motion.easing}`);
          }

          if (hits.length > 0) {
            results.push({
              templateId: template.id,
              templateName: template.name,
              category: template.category,
              sectionId: section.id,
              sectionName: section.name,
              order: section.order,
              hits: hits.slice(0, 5),
            });
          }
          if (results.length >= 50) break;
        }
        if (results.length >= 50) break;
      }

      return { query: text, count: results.length, matches: results };
    }

    case "get_remix_prompt": {
      const template = findTemplate(asString(args.templateId) ?? asString(args.id) ?? "");
      const rawBrand = asRecord(args.brand);
      const overrides: BrandOverrides = {
        name: asString(rawBrand.name),
        description: asString(rawBrand.description),
        audience: asString(rawBrand.audience),
        accent: asString(rawBrand.accent),
        headingFont: asString(rawBrand.headingFont),
        bodyFont: asString(rawBrand.bodyFont),
        cta: asString(rawBrand.cta),
        email: asString(rawBrand.email),
        location: asString(rawBrand.location),
        assets: asString(rawBrand.assets),
      };
      return {
        templateId: template.id,
        templateName: template.name,
        filled: Object.values(overrides).filter(Boolean).length,
        prompt: buildRemixPrompt(template, overrides),
      };
    }

    case "create_brand_kit": {
      const brandName = asString(args.name);
      if (!brandName) throw new Error("'name' is required.");

      const category = asString(args.category) as Category | undefined;
      if (category && !CATEGORIES.includes(category)) {
        throw new Error(`Unknown category. Use one of: ${CATEGORIES.join(", ")}.`);
      }

      const colors = asRecord(args.colors);
      const fonts = asRecord(args.fonts);
      const links = Array.isArray(args.links)
        ? args.links
            .map((item) => asRecord(item))
            .filter((item) => asString(item.label) || asString(item.url))
            .map((item) => ({
              id: uuid(),
              label: asString(item.label) ?? "Link",
              url: asString(item.url) ?? "#",
            }))
        : [];

      const now = new Date().toISOString();
      const kit: BrandKitRecord = {
        id: uuid(),
        name: brandName,
        tagline: asString(args.tagline) ?? "",
        description: asString(args.description) ?? "",
        category: category ?? "Restaurant",
        audience: asString(args.customers) ?? "",
        cta: asString(args.cta) ?? "",
        accentColor: asString(colors.accent) ?? "#D9532B",
        fontHeading: asString(fonts.heading) ?? "system",
        fontBody: asString(fonts.body) ?? "system",
        links,
        logo: null,
        photos: [],
        createdAt: now,
        updatedAt: now,
      };

      const saved = await context.store.createBrandKit(kit);
      return { brandKit: saved };
    }

    case "create_remix": {
      const template = findTemplate(
        asString(args.templateId) ?? asString(args.id) ?? "",
      );
      const brandKitId = asString(args.brandKitId);
      if (!brandKitId) throw new Error("'brandKitId' is required.");

      const kit = await context.store.getBrandKit(brandKitId);
      if (!kit) {
        throw new Error(
          `Brand kit "${brandKitId}" not found for this account. Create one with create_brand_kit.`,
        );
      }

      const base = generateContent(brandInput(kit), template.slug);
      const content = mergeContent(base, args.content);
      const now = new Date().toISOString();
      const device = asString(args.device) as Device | undefined;

      const remix: RemixRecord = {
        id: uuid(),
        templateSlug: template.slug,
        templateName: template.name,
        templateCategory: template.category,
        brandKitId: kit.id,
        brandName: kit.name,
        content,
        assetMap: Object.entries(asRecord(args.assetMap)).reduce<
          Record<string, string>
        >((map, [key, value]) => {
          if (typeof value === "string") map[key] = value;
          return map;
        }, {}),
        device:
          device && ["phone", "tablet", "desktop"].includes(device)
            ? device
            : "desktop",
        createdAt: now,
        updatedAt: now,
      };

      const saved = await context.store.createRemix(remix);
      return {
        remix: {
          id: saved.id,
          templateId: saved.templateSlug,
          templateName: saved.templateName,
          brandName: saved.brandName,
          updatedAt: saved.updatedAt,
          previewUrl: previewUrl(context.baseUrl, saved.id),
        },
        content: saved.content,
      };
    }

    case "list_remixes": {
      const remixes = await context.store.listRemixes();
      return {
        count: remixes.length,
        remixes: remixes.map((remix) => ({
          id: remix.id,
          templateId: remix.templateSlug,
          templateName: remix.templateName,
          brandName: remix.brandName,
          device: remix.device,
          updatedAt: remix.updatedAt,
          previewUrl: previewUrl(context.baseUrl, remix.id),
        })),
      };
    }

    case "write_copy": {
      const kitId = asString(args.brandKitId);
      const templateId = asString(args.templateId) ?? asString(args.id);
      const field = asString(args.field);
      if (!kitId || !templateId) {
        throw new Error("'brandKitId' and 'templateId' are required.");
      }
      if (!field || !["headline", "subheadline", "about", "services", "all"].includes(field)) {
        throw new Error("'field' must be headline, subheadline, about, services or all.");
      }

      const kit = await context.store.getBrandKit(kitId);
      if (!kit) throw new Error(`Brand kit "${kitId}" not found for this account.`);
      const template = findTemplate(templateId);

      if (field === "all") {
        return {
          field,
          copy: generateContent(brandInput(kit), template.slug),
        };
      }

      const base = generateContent(brandInput(kit), template.slug);
      const patch = generateField(
        field as "headline" | "subheadline" | "about" | "services",
        brandInput(kit),
        template.slug,
        base,
      );

      return {
        field,
        copy: {
          ...base,
          ...patch,
          contact: base.contact,
        },
      };
    }

    default:
      throw new Error(`Unknown tool "${name}".`);
  }
}
