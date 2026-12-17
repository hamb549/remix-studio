import { NextResponse } from "next/server";
import { generateContent } from "@/lib/copywriter";
import type { BrandKitRecord, Category, RemixContent } from "@/lib/types";
import { CATEGORIES } from "@/lib/types";

export const runtime = "nodejs";

/** The client asks this once so the UI can be honest about the copy source. */
export async function GET() {
  return NextResponse.json({ enabled: Boolean(process.env.OPENAI_API_KEY) });
}

type BrandPayload = Pick<
  BrandKitRecord,
  "name" | "tagline" | "description" | "category" | "audience" | "cta" | "links"
>;

function isBrand(value: unknown): value is BrandPayload {
  if (!value || typeof value !== "object") return false;
  const brand = value as Record<string, unknown>;
  return (
    typeof brand.name === "string" &&
    typeof brand.tagline === "string" &&
    typeof brand.description === "string" &&
    typeof brand.audience === "string" &&
    typeof brand.cta === "string" &&
    typeof brand.category === "string" &&
    CATEGORIES.includes(brand.category as Category) &&
    Array.isArray(brand.links)
  );
}

function clean(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

/**
 * Local generator by default. A real model is used only when OPENAI_API_KEY is
 * set on the server; nothing leaves the machine otherwise.
 */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as
    | { brand?: unknown; templateSlug?: unknown; templateName?: unknown; category?: unknown }
    | null;

  if (!body || !isBrand(body.brand)) {
    return NextResponse.json({ error: "A complete brand kit is required." }, { status: 400 });
  }

  const brand = body.brand;
  const templateSlug = typeof body.templateSlug === "string" ? body.templateSlug : "template";
  const local = generateContent(brand, templateSlug);

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ content: local, source: "local" });
  }

  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
  const prompt = [
    `Write website copy for a ${brand.category} business.`,
    `Brand: ${brand.name}. Tagline: ${brand.tagline || "none"}. What it is: ${brand.description || "not given"}.`,
    `Customers: ${brand.audience || "not given"}. Main action: ${brand.cta || "not given"}.`,
    `Template tone: ${typeof body.templateName === "string" ? body.templateName : "calm and premium"}.`,
    "Return strict JSON only, with keys: headline (max 8 words), subheadline (max 30 words), about (40-60 words), services (array of exactly 3 objects with title max 4 words and description max 16 words), ctaLabel (max 5 words).",
    "No placeholders, no lorem ipsum, no quotes inside the strings.",
  ].join("\n");

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.4,
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content:
              "You write short, specific website copy. You never use filler words or invented facts.",
          },
          { role: "user", content: prompt },
        ],
      }),
      signal: AbortSignal.timeout(20000),
    });

    if (!response.ok) throw new Error(`Model returned ${response.status}`);
    const json = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const raw = json.choices?.[0]?.message?.content;
    if (!raw) throw new Error("Empty model response");
    const parsed = JSON.parse(raw) as Partial<RemixContent>;

    const merged: RemixContent = {
      headline: clean(parsed.headline) ?? local.headline,
      subheadline: clean(parsed.subheadline) ?? local.subheadline,
      about: clean(parsed.about) ?? local.about,
      services:
        Array.isArray(parsed.services) && parsed.services.length >= 1
          ? parsed.services.slice(0, 4).map((service, index) => ({
              title: clean(service?.title) ?? local.services[index % 3].title,
              description:
                clean(service?.description) ?? local.services[index % 3].description,
            }))
          : local.services,
      ctaLabel: clean(parsed.ctaLabel) ?? local.ctaLabel,
      contact: local.contact,
    };

    return NextResponse.json({ content: merged, source: "model" });
  } catch (error) {
    console.warn("[remix-studio] model copy failed, using local copy:", error);
    return NextResponse.json({ content: local, source: "local" });
  }
}
