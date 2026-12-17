/**
 * Data model for Remix Studio.
 *
 * The shapes here are the contract between the catalog seed, the Supabase
 * tables (supabase/migrations) and the UI. A future extraction pipeline should
 * write rows that map 1:1 onto these types, so nothing in the UI needs to
 * change when real sites replace the seed data.
 */

export const CATEGORIES = [
  "Restaurant",
  "Portfolio",
  "Agency",
  "SaaS",
  "E-commerce",
  "3D & Cinematic",
  "Editorial",
  "Motion",
  "Fintech",
  "Travel",
  "Fashion",
  "Real Estate",
  "Health & Wellness",
  "Automotive",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type AssetKind = "image" | "video" | "background" | "icon" | "logo";

export interface ColorToken {
  /** Human name, e.g. "Limestone". */
  name: string;
  hex: string;
  /** What this colour is for, e.g. "Page background". */
  role: string;
}

export interface FontToken {
  family: string;
  weights: number[];
  /** Where the font sits in the hierarchy, e.g. "Display / headings". */
  role: string;
  /** The weight + size pairings actually used. */
  usage: string;
  /** Licence or delivery: "Self-hosted woff2", "Typekit", "System". */
  source: string;
}

export interface TypeScaleStep {
  level: string;
  fontFamily: string;
  fontWeight: number;
  /** px */
  size: number;
  /** px */
  lineHeight: number;
  /** px */
  letterSpacing: number;
  usage: string;
}

export interface SpacingStep {
  token: string;
  px: number;
  usage: string;
}

export interface RadiusStep {
  token: string;
  px: number;
  usage: string;
}

export interface ButtonStyle {
  name: string;
  background: string;
  text: string;
  border: string;
  /** e.g. "16px 28px" */
  padding: string;
  /** px */
  fontSize: number;
  /** px */
  radius: number;
  hover: string;
}

export interface Breakpoint {
  name: string;
  px: number;
  note: string;
}

export interface DesignSystem {
  colors: ColorToken[];
  fonts: FontToken[];
  typeScale: TypeScaleStep[];
  spacing: SpacingStep[];
  radii: RadiusStep[];
  buttons: ButtonStyle[];
  breakpoints: Breakpoint[];
}

export interface MotionToken {
  name: string;
  /** milliseconds */
  duration: number;
  /** milliseconds */
  delay: number;
  easing: string;
  note: string;
}

export interface SectionAsset {
  kind: AssetKind;
  url: string;
  alt: string;
}

export interface SectionTypography {
  fontFamily: string;
  fontWeight: number;
  /** px */
  fontSize: number;
  /** px */
  lineHeight: number;
}

export interface SectionLayout {
  /** Where the section sits on the page. */
  position: string;
  /** What sits beside it. */
  beside: string;
  /** Grid / flex description. */
  structure: string;
}

export interface TemplateSection {
  id: string;
  name: string;
  /** 1-based reading order. */
  order: number;
  purpose: string;
  copy: string;
  typography: SectionTypography;
  layout: SectionLayout;
  assets: SectionAsset[];
  motions: MotionToken[];
  /** Transition into the next section. */
  transitionToNext: string;
}

export interface StackInfo {
  framework: string;
  styling: string;
  animation: string;
  cms: string;
  fontSource: string;
  hosting: string;
}

export interface Template {
  id: string;
  slug: string;
  name: string;
  category: Category;
  /** One line for the card. */
  tagline: string;
  /** 2-3 sentences for the detail page. */
  description: string;
  /** Original site URL. */
  url: string;
  /** Poster under /public. */
  poster: string;
  /** Short looping preview under /public (720x450 card cut). */
  video: string;
  /** 1440x900 cut, used on the study page. Optional for older samples. */
  videoMaster?: string;
  /** Full-page capture, if one was recorded. */
  fullPage?: string;
  /** "live" means extracted from the real URL; "designed" means an original Remix Studio template; "catalog" means a motionsites.ai listing. */
  kind?: "live" | "sample" | "designed" | "catalog";
  /** Embedded live preview URL (catalog templates). */
  previewUrl?: string;
  /** Silent preview clip for card hover (catalog templates). */
  gif?: string;
  /** Extra core detail groups. Built for every template by lib/catalog/details.ts. */
  core?: CoreDetails;
  /** Catalog templates: true when the listing is marked free. */
  free?: boolean;
  /** One-line credit to the original site. */
  credit?: string;
  /** Prompt-preview scene id, used by designed templates for their live preview. */
  sceneId?: string;
  /** Internal build brief. Never shown on the site; it powers the template record. */
  sourcePrompt?: string;
  stack: StackInfo;
  design: DesignSystem;
  sections: TemplateSection[];
  /** ISO date of the extraction that produced this record. */
  capturedAt: string;
}

export interface BrandVoice {
  tone: string;
  personality: string[];
  audience: string;
  promise: string;
}

export interface MediaPlan {
  images: string;
  video: string;
  icons: string;
  logo: string;
}

export interface AccessibilityNotes {
  contrast: string;
  keyboard: string;
  reducedMotion: string;
  altText: string;
}

export interface SeoMeta {
  title: string;
  description: string;
  keywords: string[];
}

/** Core detail groups added on top of the design system and sections. */
export interface CoreDetails {
  brandVoice: BrandVoice;
  mediaPlan: MediaPlan;
  accessibility: AccessibilityNotes;
  seo: SeoMeta;
  components: string[];
  responsive: string[];
  libraries: string[];
  doNots: string[];
  /** Where the values come from: "observed" on the page, or "filled" for a sensible fit. */
  origin: "observed" | "filled" | "catalog";
}

export interface BrandKit {
  id: string;
  userId: string | null;
  name: string;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
  fontDisplay: string;
  fontBody: string;
  logoUrl: string | null;
  notes: string;
}

export type RemixStatus = "draft" | "generating" | "ready" | "failed";

export interface Remix {
  id: string;
  userId: string | null;
  templateId: string;
  brandKitId: string;
  status: RemixStatus;
  prompt: string;
  previewUrl: string | null;
  createdAt: string;
}

/** Convenience helper used across the UI. */
export function sectionCount(template: Template): number {
  return template.sections.length;
}

/* ------------------------------------------------------------------------- *
 * Piece 2: brand kits, remix content and saved remixes
 * ------------------------------------------------------------------------- */

export interface BrandLink {
  id: string;
  label: string;
  url: string;
}

export interface BrandAsset {
  id: string;
  kind: "logo" | "photo";
  name: string;
  /** WebP, max 2400px wide. Data URL locally, public URL on Supabase. */
  url: string;
  /** Sharpened 2x WebP for large screens. */
  sharpUrl: string | null;
  width: number;
  height: number;
  beforeBytes: number;
  afterBytes: number;
  sharpBytes: number;
  storage: "local" | "supabase";
  createdAt: string;
}

export interface BrandKitRecord {
  id: string;
  name: string;
  tagline: string;
  /** What the business is, in the owner's own words. */
  description: string;
  category: Category;
  /** Who the customers are. */
  audience: string;
  cta: string;
  accentColor: string;
  fontHeading: string;
  fontBody: string;
  links: BrandLink[];
  logo: BrandAsset | null;
  photos: BrandAsset[];
  createdAt: string;
  updatedAt: string;
  synced?: boolean;
}

export interface RemixService {
  title: string;
  description: string;
}

export interface RemixContent {
  headline: string;
  subheadline: string;
  about: string;
  services: RemixService[];
  ctaLabel: string;
  contact: {
    email: string;
    phone: string;
    address: string;
  };
}

/** slot id -> brand asset id, "original" or "none". */
export type AssetMap = Record<string, string>;

export type Device = "phone" | "tablet" | "desktop";

export interface RemixRecord {
  id: string;
  templateSlug: string;
  templateName: string;
  templateCategory: Category;
  brandKitId: string;
  brandName: string;
  content: RemixContent;
  assetMap: AssetMap;
  device: Device;
  createdAt: string;
  updatedAt: string;
  synced?: boolean;
}
