import type { BrandKitRecord, BrandLink, Category, Device } from "@/lib/types";
import { CATEGORIES } from "@/lib/types";

export interface FontOption {
  value: string;
  label: string;
  stack: string;
  note: string;
}

/**
 * Every option here is a font a browser already has, so the preview renders
 * without a network request. "System" is the app's own SF Pro / Inter stack.
 */
export const FONT_OPTIONS: FontOption[] = [
  {
    value: "system",
    label: "System — SF Pro / Inter",
    stack:
      '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, sans-serif',
    note: "The font the app itself uses",
  },
  {
    value: "arial",
    label: "Arial",
    stack: "Arial, Helvetica, sans-serif",
    note: "Neutral sans",
  },
  {
    value: "georgia",
    label: "Georgia",
    stack: "Georgia, 'Times New Roman', serif",
    note: "Warm serif",
  },
  {
    value: "times",
    label: "Times New Roman",
    stack: "'Times New Roman', Times, serif",
    note: "Classic serif",
  },
  {
    value: "verdana",
    label: "Verdana",
    stack: "Verdana, Geneva, sans-serif",
    note: "Wide sans, very readable",
  },
  {
    value: "courier",
    label: "Courier New",
    stack: "'Courier New', Courier, monospace",
    note: "Technical mono",
  },
];

export function fontStack(value: string): string {
  return (
    FONT_OPTIONS.find((option) => option.value === value)?.stack ??
    FONT_OPTIONS[0].stack
  );
}

export const DEVICE_WIDTHS: Record<Device, number> = {
  phone: 390,
  tablet: 768,
  desktop: 1280,
};

export const DEVICE_LABELS: Record<Device, string> = {
  phone: "Phone",
  tablet: "Tablet",
  desktop: "Desktop",
};

/** UUIDs, because the same ids are used as Postgres primary keys. */
export function newId(_prefix?: string): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (char) => {
    const random = (Math.random() * 16) | 0;
    const value = char === "x" ? random : (random & 0x3) | 0x8;
    return value.toString(16);
  });
}

export function emptyBrandKit(): BrandKitRecord {
  const now = new Date().toISOString();
  return {
    id: newId("kit"),
    name: "",
    tagline: "",
    description: "",
    category: "Restaurant",
    audience: "",
    cta: "",
    accentColor: "#D9532B",
    fontHeading: "system",
    fontBody: "system",
    links: [],
    logo: null,
    photos: [],
    createdAt: now,
    updatedAt: now,
  };
}

export function emptyLink(): BrandLink {
  return { id: newId("link"), label: "", url: "" };
}

export function isBrandKitComplete(kit: BrandKitRecord | null): boolean {
  return Boolean(kit && kit.name.trim() && kit.category);
}

/** Pull contact details out of the user's links. */
export function contactFromLinks(links: BrandLink[]): {
  email: string;
  phone: string;
  address: string;
} {
  const email = links.find(
    (link) =>
      link.url.toLowerCase().startsWith("mailto:") ||
      /e-?mail/i.test(link.label),
  );
  const phone = links.find(
    (link) => link.url.toLowerCase().startsWith("tel:") || /phone|call/i.test(link.label),
  );
  const address = links.find((link) =>
    /maps|address|location|visit|find us/i.test(`${link.label} ${link.url}`),
  );

  return {
    email: email ? email.url.replace(/^mailto:/i, "") : "",
    phone: phone ? phone.url.replace(/^tel:/i, "") : "",
    address: address ? address.label : "",
  };
}

export function categoryList(): readonly Category[] {
  return CATEGORIES;
}

/** Validates a hex colour and returns a normalised value. */
export function normaliseHex(value: string, fallback = "#D9532B"): string {
  const trimmed = value.trim();
  if (/^#[0-9a-f]{6}$/i.test(trimmed)) return trimmed.toUpperCase();
  if (/^#[0-9a-f]{3}$/i.test(trimmed)) {
    const [, r, g, b] = trimmed;
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
  }
  return fallback;
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 KB";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
