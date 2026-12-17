import { fontStack } from "@/lib/brand";
import type {
  AssetMap,
  BrandAsset,
  BrandKitRecord,
  DesignSystem,
  RemixContent,
  SectionAsset,
  Template,
  TemplateSection,
} from "@/lib/types";

/* -------------------------------------------------------------------------- */
/* Image slots                                                                */
/* -------------------------------------------------------------------------- */

export interface ImageSlot {
  id: string;
  sectionId: string;
  sectionName: string;
  label: string;
  url: string;
  kind: SectionAsset["kind"];
}

/** Every image, background or logo slot in a template, in page order. */
export function imageSlots(template: Template): ImageSlot[] {
  const slots: ImageSlot[] = [];
  for (const section of template.sections) {
    section.assets.forEach((asset, index) => {
      if (asset.kind === "icon" || asset.kind === "video") return;
      slots.push({
        id: `${section.id}-${index}`,
        sectionId: section.id,
        sectionName: section.name,
        label: asset.alt || `${section.name} image`,
        url: asset.url,
        kind: asset.kind,
      });
    });
  }
  return slots;
}

/* -------------------------------------------------------------------------- */
/* Preview model                                                              */
/* -------------------------------------------------------------------------- */

export type PreviewVariant =
  | "hero"
  | "split"
  | "grid"
  | "gallery"
  | "panel"
  | "footer";

export interface PreviewPalette {
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  line: string;
  accent: string;
  accentInk: string;
  dark: boolean;
}

export interface PreviewItem {
  title: string;
  text: string;
}

export interface PreviewMotion {
  duration: number;
  delay: number;
  easing: string;
  imageDuration: number;
  imageEasing: string;
  name: string;
}

export interface PreviewImage {
  src: string;
  /** Sharpened 2x copy, used on high-density and large screens. */
  high?: string;
}

export interface PreviewSectionData {
  id: string;
  variant: PreviewVariant;
  eyebrow: string | null;
  heading: string;
  body: string;
  items: PreviewItem[];
  media: PreviewImage[];
  dark: boolean;
  mediaRight: boolean;
  motion: PreviewMotion;
}

export interface PreviewModel {
  templateSlug: string;
  brandName: string;
  tagline: string;
  logo: string | null;
  palette: PreviewPalette;
  headingFont: string;
  bodyFont: string;
  radius: number;
  sectionPadding: number;
  displaySize: number;
  navLinks: { label: string; url: string }[];
  ctaLabel: string;
  contact: { email: string; phone: string; address: string };
  sections: PreviewSectionData[];
}

/* Colour helpers ---------------------------------------------------------- */

function normalise(hex: string): string {
  const value = hex.replace("#", "").trim();
  if (value.length === 3) {
    return `#${value[0]}${value[0]}${value[1]}${value[1]}${value[2]}${value[2]}`;
  }
  return `#${value.padEnd(6, "0").slice(0, 6)}`;
}

function rgb(hex: string): [number, number, number] {
  const value = normalise(hex);
  return [
    parseInt(value.slice(1, 3), 16),
    parseInt(value.slice(3, 5), 16),
    parseInt(value.slice(5, 7), 16),
  ];
}

function luminance(hex: string): number {
  const [r, g, b] = rgb(hex).map((channel) => {
    const value = channel / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function mix(a: string, b: string, amount: number): string {
  const [r1, g1, b1] = rgb(a);
  const [r2, g2, b2] = rgb(b);
  const to = (x: number, y: number) =>
    Math.round(x + (y - x) * amount)
      .toString(16)
      .padStart(2, "0");
  return `#${to(r1, r2)}${to(g1, g2)}${to(b1, b2)}`.toUpperCase();
}

function buildPalette(design: DesignSystem, accent: string): PreviewPalette {
  const colors = design.colors.map((color) => ({
    hex: color.hex,
    role: color.role.toLowerCase(),
    lum: luminance(color.hex),
  }));

  const bgColor =
    colors.find((color) => /background|canvas|page/.test(color.role)) ??
    [...colors].sort((a, b) => b.lum - a.lum)[0];
  const inkColor =
    colors.find((color) => /text|headline|body|ink|foreground/.test(color.role)) ??
    [...colors].sort((a, b) => a.lum - b.lum)[0];

  const bg = bgColor?.hex ?? "#FFFFFF";
  const ink = inkColor?.hex ?? "#111110";
  const dark = luminance(bg) < 0.35;
  const accentInk = luminance(accent) > 0.55 ? "#111110" : "#FFFFFF";

  return {
    bg,
    surface: mix(bg, ink, dark ? 0.08 : 0.05),
    ink,
    muted: mix(bg, ink, 0.52),
    line: mix(bg, ink, dark ? 0.2 : 0.12),
    accent,
    accentInk,
    dark,
  };
}

/* Section mapping --------------------------------------------------------- */

function sectionRole(section: TemplateSection): "about" | "services" | "gallery" | "contact" | "other" {
  const name = section.name.toLowerCase();
  if (/about|story|kitchen|studio|statement|process|bio|quote|chapter/.test(name)) return "about";
  if (/menu|service|work|feature|product|wine|dish|price|collection|offering|project|course|tonight|plate/.test(name)) return "services";
  if (/gallery|reel|marquee|archive|index|film|image|photo/.test(name)) return "gallery";
  if (/contact|reserv|visit|subscribe|cta|booking|install|closing|footer/.test(name)) return "contact";
  return "other";
}

function variantFor(section: TemplateSection, index: number): PreviewVariant {
  const name = section.name.toLowerCase();
  if (/footer/.test(name)) return "footer";
  if (index === 0) return "hero";
  const role = sectionRole(section);
  if (role === "contact") return "panel";
  if (role === "gallery") return "gallery";
  if (role === "services") return "grid";
  return "split";
}

function eyebrowFor(role: ReturnType<typeof sectionRole>, template: Template): string | null {
  if (role === "about") return "About";
  if (role === "services")
    return template.category === "Restaurant" ? "On the menu" : "What we do";
  if (role === "gallery") return "In pictures";
  if (role === "contact") return "Visit";
  return null;
}

function headingFor(
  role: ReturnType<typeof sectionRole>,
  brand: BrandKitRecord,
): string {
  if (role === "about") return `About ${brand.name}`;
  if (role === "services") return "What we offer";
  if (role === "gallery") return "A look inside";
  if (role === "contact") return "Come and see us";
  return brand.name;
}

function motionFor(section: TemplateSection): PreviewMotion {
  const entrance =
    section.motions.find((motion) => motion.duration > 0 && motion.duration <= 4000) ??
    section.motions[0];
  const image = section.motions.find((motion) => motion.duration >= 5000);

  return {
    duration: Math.min(Math.max(entrance?.duration ?? 500, 200), 1600),
    delay: Math.min(Math.max(entrance?.delay ?? 0, 0), 800),
    easing: entrance?.easing ?? "cubic-bezier(0.16, 1, 0.3, 1)",
    imageDuration: image?.duration ?? 0,
    imageEasing: image?.easing ?? "linear",
    name: entrance?.name ?? "Fade up",
  };
}

function resolveMedia(
  section: TemplateSection,
  slots: ImageSlot[],
  brand: BrandKitRecord,
  assetMap: AssetMap,
): PreviewImage[] {
  const sectionSlots = slots.filter((slot) => slot.sectionId === section.id);
  const resolved: PreviewImage[] = [];

  for (const slot of sectionSlots) {
    const choice = assetMap[slot.id] ?? "original";
    if (choice === "original") {
      resolved.push({ src: slot.url });
      continue;
    }
    if (choice === "none") continue;

    const asset: BrandAsset | null =
      brand.logo?.id === choice
        ? brand.logo
        : brand.photos.find((photo) => photo.id === choice) ?? null;
    if (asset) resolved.push({ src: asset.url, high: asset.sharpUrl ?? undefined });
    else resolved.push({ src: slot.url });
  }

  if (resolved.length === 0) {
    if (brand.photos[0]) {
      resolved.push({
        src: brand.photos[0].url,
        high: brand.photos[0].sharpUrl ?? undefined,
      });
    } else if (section.assets[0]) {
      resolved.push({ src: section.assets[0].url });
    }
  }

  // Deduplicate by src.
  const seen = new Set<string>();
  return resolved
    .filter((image) => {
      if (seen.has(image.src)) return false;
      seen.add(image.src);
      return true;
    })
    .slice(0, 6);
}

function typeSizes(design: DesignSystem) {
  const display = design.typeScale.find((step) => /display|h1/i.test(step.level));
  const body = design.typeScale.find((step) => /body|paragraph/i.test(step.level));
  return {
    display: Math.min(Math.max(display?.size ?? 64, 40), 96),
    body: Math.min(Math.max(body?.size ?? 17, 15), 21),
  };
}

function radiusFor(design: DesignSystem): number {
  const values = design.radii.map((radius) => radius.px).filter((px) => px <= 28);
  if (values.length === 0) return 0;
  return Math.max(...values);
}

function paddingFor(design: DesignSystem): number {
  const largest = Math.max(...design.spacing.map((step) => step.px), 40);
  return Math.min(Math.max(Math.round(largest * 0.6), 40), 104);
}

/** Builds everything the preview needs. Pure, so it can be cached by key. */
export function buildPreviewModel(
  template: Template,
  brand: BrandKitRecord,
  content: RemixContent,
  assetMap: AssetMap,
): PreviewModel {
  const slots = imageSlots(template);
  const palette = buildPalette(template.design, brand.accentColor);
  const sizes = typeSizes(template.design);

  const bodySections = template.sections.filter(
    (section, index) => index > 0 || !/nav|masthead|hud|header|bar/i.test(section.name),
  );

  const sections: PreviewSectionData[] = bodySections.map((section, index) => {
    const role = sectionRole(section);
    const isFooter = /footer/i.test(section.name);
    const variant = variantFor(section, index);
    const media = resolveMedia(section, slots, brand, assetMap);

    if (isFooter) {
      return {
        id: section.id,
        variant: "footer",
        eyebrow: null,
        heading: brand.name,
        body: content.subheadline,
        items: [],
        media: brand.logo ? [{ src: brand.logo.url }] : [],
        dark: true,
        mediaRight: false,
        motion: motionFor(section),
      };
    }

    if (variant === "hero") {
      return {
        id: section.id,
        variant,
        eyebrow: brand.tagline || null,
        heading: content.headline,
        body: content.subheadline,
        items: [],
        media,
        dark: false,
        mediaRight: false,
        motion: motionFor(section),
      };
    }

    if (role === "contact") {
      return {
        id: section.id,
        variant: "panel",
        eyebrow: eyebrowFor(role, template),
        heading: headingFor(role, brand),
        body: content.about.split(". ")[0] ?? content.about,
        items: [],
        media: media.slice(0, 1),
        dark: true,
        mediaRight: false,
        motion: motionFor(section),
      };
    }

    if (role === "services") {
      return {
        id: section.id,
        variant: "grid",
        eyebrow: eyebrowFor(role, template),
        heading: headingFor(role, brand),
        body: "",
        items: content.services.map((service) => ({
          title: service.title,
          text: service.description,
        })),
        media: media.slice(0, 3),
        dark: false,
        mediaRight: false,
        motion: motionFor(section),
      };
    }

    if (role === "gallery") {
      return {
        id: section.id,
        variant: "gallery",
        eyebrow: eyebrowFor(role, template),
        heading: headingFor(role, brand),
        body: brand.tagline,
        items: [],
        media,
        dark: false,
        mediaRight: index % 2 === 1,
        motion: motionFor(section),
      };
    }

    if (role === "about") {
      return {
        id: section.id,
        variant: "split",
        eyebrow: eyebrowFor(role, template),
        heading: headingFor(role, brand),
        body: content.about,
        items: [],
        media: media.slice(0, 1),
        dark: false,
        mediaRight: index % 2 === 1,
        motion: motionFor(section),
      };
    }

    return {
      id: section.id,
      variant: "split",
      eyebrow: eyebrowFor(role, template),
      heading: section.name,
      body: section.copy.slice(0, 220),
      items: [],
      media: media.slice(0, 1),
      dark: false,
      mediaRight: index % 2 === 1,
      motion: motionFor(section),
    };
  });

  // Keep the footer last even if the template puts it earlier.
  sections.sort((a, b) => Number(a.variant === "footer") - Number(b.variant === "footer"));

  return {
    templateSlug: template.slug,
    brandName: brand.name,
    tagline: brand.tagline,
    logo: brand.logo?.url ?? null,
    palette,
    headingFont: fontStack(brand.fontHeading),
    bodyFont: fontStack(brand.fontBody),
    radius: radiusFor(template.design),
    sectionPadding: paddingFor(template.design),
    displaySize: sizes.display,
    navLinks: brand.links.slice(0, 3).map((link) => ({
      label: link.label,
      url: link.url,
    })),
    ctaLabel: content.ctaLabel,
    contact: content.contact,
    sections,
  };
}

/* Cache ------------------------------------------------------------------- */

const cache = new Map<string, PreviewModel>();

export function previewCacheKey(
  template: Template,
  brand: BrandKitRecord,
  content: RemixContent,
  assetMap: AssetMap,
): string {
  return JSON.stringify([
    template.slug,
    brand.id,
    brand.updatedAt,
    brand.accentColor,
    brand.fontHeading,
    brand.fontBody,
    content.headline,
    content.subheadline,
    content.about,
    content.services,
    content.ctaLabel,
    content.contact,
    assetMap,
  ]);
}

/** Cached build: switching steps and devices reuses the same model. */
export function getPreviewModel(
  template: Template,
  brand: BrandKitRecord,
  content: RemixContent,
  assetMap: AssetMap,
): PreviewModel {
  const key = previewCacheKey(template, brand, content, assetMap);
  const hit = cache.get(key);
  if (hit) return hit;
  const model = buildPreviewModel(template, brand, content, assetMap);
  if (cache.size > 40) cache.clear();
  cache.set(key, model);
  return model;
}
