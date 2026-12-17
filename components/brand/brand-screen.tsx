"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { AssetUploader } from "@/components/brand/asset-uploader";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";
import {
  emptyBrandKit,
  emptyLink,
  FONT_OPTIONS,
  normaliseHex,
} from "@/lib/brand";
import { listBrandKits, saveBrandKit } from "@/lib/studio-store";
import { CATEGORIES, type BrandKitRecord, type Category } from "@/lib/types";
import { browserSupabaseEnabled } from "@/lib/supabase-browser";
import { useAuth } from "@/lib/auth-context";

const inputClass =
  "h-11 w-full rounded-xl border border-line bg-canvas px-3.5 text-base text-ink outline-none transition-colors placeholder:text-soft/70 focus:border-accent sm:text-[15px]";

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-[13px] font-medium">{label}</span>
      {hint ? <span className="mt-1 block text-[13px] leading-5 text-soft">{hint}</span> : null}
      <span className="mt-2 block">{children}</span>
    </label>
  );
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="grid gap-6 border-b border-line pb-8 last:border-b-0 lg:grid-cols-[260px_minmax(0,1fr)]">
      <div>
        <h2 className="text-[15px] font-semibold tracking-[-0.01em]">{title}</h2>
        <p className="mt-1.5 text-[13px] leading-6 text-soft">{description}</p>
      </div>
      <div className="space-y-5">{children}</div>
    </section>
  );
}

export function BrandScreen() {
  const [kit, setKit] = useState<BrandKitRecord | null>(null);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();

  useEffect(() => {
    void listBrandKits().then((kits) => {
      setKit(kits[0] ?? emptyBrandKit());
    });
  }, []);

  function update(patch: Partial<BrandKitRecord>) {
    setKit((current) => (current ? { ...current, ...patch } : current));
    setDirty(true);
  }

  async function save() {
    if (!kit) return;
    if (!kit.name.trim()) {
      toast("Add your brand name first.");
      return;
    }
    setSaving(true);
    const saved = await saveBrandKit({ ...kit, accentColor: normaliseHex(kit.accentColor) });
    setKit(saved);
    setDirty(false);
    setSaving(false);
    toast(
      saved.synced
        ? "Brand kit saved and synced to your account."
        : browserSupabaseEnabled
          ? "Saved on this device. Sign in to sync it."
          : "Brand kit saved on this device.",
    );
  }

  if (!kit) {
    return (
      <div className="mx-auto w-full max-w-[900px] px-5 py-16 sm:px-8" aria-busy="true">
        <div className="h-4 w-32 animate-pulse rounded bg-panel" />
        <div className="mt-5 h-10 w-2/3 animate-pulse rounded-lg bg-panel" />
        <div className="mt-8 h-64 animate-pulse rounded-card bg-panel" />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1100px] px-5 pb-32 pt-10 sm:px-8 sm:pt-14">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-soft">
            Brand kit
          </p>
          <h1 className="display mt-3 text-[36px] sm:text-[48px]">Your brand</h1>
          <p className="mt-3 max-w-[56ch] text-[15px] leading-7 text-soft">
            Every remix pulls from this kit. Add photos and links once, then reuse
            them on any template.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge>
            {user
              ? "Synced to your account"
              : browserSupabaseEnabled
                ? "Local only · sign in to sync"
                : "Local only, not synced"}
          </Badge>
        </div>
      </div>

      <div className="mt-10 space-y-8">
        <Section
          title="The basics"
          description="What the business is called and what it does, in your own words."
        >
          <Field label="Brand name">
            <input
              className={inputClass}
              value={kit.name}
              onChange={(event) => update({ name: event.target.value })}
              placeholder="Aurora Hav"
              autoComplete="organization"
            />
          </Field>

          <Field label="Tagline" hint="One short line. Used under the name and in small stories.">
            <input
              className={inputClass}
              value={kit.tagline}
              onChange={(event) => update({ tagline: event.target.value })}
              placeholder="Seafood from the cold water"
            />
          </Field>

          <Field label="What the business is" hint="Two or three plain sentences about the place.">
            <textarea
              className={`${inputClass} h-auto min-h-28 py-3 leading-6`}
              value={kit.description}
              onChange={(event) => update({ description: event.target.value })}
              placeholder="A 24-seat seafood restaurant in the old harbour. We cook what the boats bring in."
            />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Category">
              <select
                className={inputClass}
                value={kit.category}
                onChange={(event) => update({ category: event.target.value as Category })}
              >
                {CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Main call to action">
              <input
                className={inputClass}
                value={kit.cta}
                onChange={(event) => update({ cta: event.target.value })}
                placeholder="Book a table"
              />
            </Field>
          </div>

          <Field
            label="Who the customers are"
            hint="Used to write copy that speaks to them: locals, travellers, design studios."
          >
            <input
              className={inputClass}
              value={kit.audience}
              onChange={(event) => update({ audience: event.target.value })}
              placeholder="Locals and visitors who care about food"
            />
          </Field>
        </Section>

        <Section
          title="Colour and type"
          description="The accent colour and the two fonts the remixed site will use."
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <span className="text-[13px] font-medium">Accent colour</span>
              <div className="mt-2 flex items-center gap-3">
                <input
                  type="color"
                  aria-label="Pick accent colour"
                  value={normaliseHex(kit.accentColor)}
                  onChange={(event) => update({ accentColor: event.target.value.toUpperCase() })}
                  className="size-11 shrink-0 cursor-pointer rounded-xl border border-line bg-canvas p-1"
                />
                <input
                  className={inputClass}
                  value={kit.accentColor}
                  onChange={(event) => update({ accentColor: event.target.value })}
                  onBlur={(event) =>
                    update({ accentColor: normaliseHex(event.target.value, kit.accentColor) })
                  }
                  aria-label="Accent colour hex"
                  placeholder="#D9532B"
                  spellCheck={false}
                />
              </div>
            </div>

            <div
              className="flex items-end justify-start rounded-xl border border-line p-4"
              style={{ backgroundColor: `${normaliseHex(kit.accentColor)}14` }}
            >
              <span
                className="inline-flex items-center rounded-full px-4 py-2.5 text-sm font-medium"
                style={{
                  backgroundColor: normaliseHex(kit.accentColor),
                  color: "#FFFFFF",
                }}
              >
                {kit.cta || "See the button"}
              </span>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Heading font">
              <select
                className={inputClass}
                value={kit.fontHeading}
                onChange={(event) => update({ fontHeading: event.target.value })}
              >
                {FONT_OPTIONS.map((font) => (
                  <option key={font.value} value={font.value}>
                    {font.label} — {font.note}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Body font">
              <select
                className={inputClass}
                value={kit.fontBody}
                onChange={(event) => update({ fontBody: event.target.value })}
              >
                {FONT_OPTIONS.map((font) => (
                  <option key={font.value} value={font.value}>
                    {font.label} — {font.note}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <div
            className="rounded-xl border border-line bg-raise p-5"
            style={{
              fontFamily: FONT_OPTIONS.find((font) => font.value === kit.fontHeading)?.stack,
            }}
          >
            <p className="text-[28px] leading-tight tracking-[-0.03em]">
              {kit.name || "Your brand name"}
            </p>
            <p
              className="mt-1 text-[14px] text-soft"
              style={{
                fontFamily: FONT_OPTIONS.find((font) => font.value === kit.fontBody)?.stack,
              }}
            >
              {kit.tagline || "A short line about the business"}
            </p>
          </div>
        </Section>

        <Section
          title="Logo"
          description="A PNG or SVG-style mark works best. Transparent backgrounds are fine."
        >
          <AssetUploader
            label="Logo"
            hint="One file. Processed on the server: metadata stripped, orientation fixed, WebP, plus a sharpened 2x copy."
            kind="logo"
            assets={kit.logo ? [kit.logo] : []}
            max={1}
            onChange={(assets) => update({ logo: assets[0] ?? null })}
          />
        </Section>

        <Section
          title="Photos"
          description="Three to six photos for the remixed site. Restaurant: plates, room, people."
        >
          <AssetUploader
            label="Photos"
            hint="Each photo is resized to 2400px wide, converted to WebP and given a sharpened 2x file for large screens. Original size and new size are shown under each photo."
            kind="photo"
            assets={kit.photos}
            max={6}
            onChange={(assets) => update({ photos: assets })}
          />
        </Section>

        <Section
          title="Links"
          description="Menu, booking, Instagram, maps. They become the site navigation and contact block."
        >
          <div className="space-y-3">
            {kit.links.map((link, index) => (
              <div key={link.id} className="flex flex-col gap-2 sm:flex-row">
                <input
                  className={`${inputClass} sm:w-40`}
                  value={link.label}
                  placeholder="Menu"
                  aria-label={`Link ${index + 1} label`}
                  onChange={(event) => {
                    const links = [...kit.links];
                    links[index] = { ...link, label: event.target.value };
                    update({ links });
                  }}
                />
                <input
                  className={`${inputClass} flex-1`}
                  value={link.url}
                  placeholder="https://example.com/menu"
                  aria-label={`Link ${index + 1} URL`}
                  inputMode="url"
                  spellCheck={false}
                  onChange={(event) => {
                    const links = [...kit.links];
                    links[index] = { ...link, url: event.target.value };
                    update({ links });
                  }}
                />
                <button
                  type="button"
                  onClick={() => update({ links: kit.links.filter((item) => item.id !== link.id) })}
                  aria-label={`Remove ${link.label || "link"}`}
                  className="flex h-11 shrink-0 items-center justify-center rounded-xl border border-line px-4 text-[13px] text-soft transition-colors hover:text-ink sm:w-11 sm:px-0"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="m6 6 12 12M18 6 6 18"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={() => update({ links: [...kit.links, emptyLink()] })}
              className="flex h-11 items-center gap-2 rounded-full border border-line px-4 text-[13px] font-medium text-soft transition-colors hover:border-ink/25 hover:text-ink"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              Add link
            </button>
          </div>

          <p className="text-[13px] leading-5 text-soft">
            Use a <code className="font-mono">mailto:</code> link for email and a{" "}
            <code className="font-mono">tel:</code> link for phone. They fill the contact
            block in the remix.
          </p>
        </Section>
      </div>

      <div
        className="sticky bottom-0 z-20 mt-10 border-t border-line bg-canvas/95 py-3 backdrop-blur"
        style={{ paddingBottom: "max(12px, env(safe-area-inset-bottom))" }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-[13px] text-soft">
            {dirty ? "Unsaved changes" : "Saved"}
            {kit.photos.length < 3
              ? ` · add ${3 - kit.photos.length} more photo${3 - kit.photos.length === 1 ? "" : "s"}`
              : ""}
          </p>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="hidden h-11 items-center rounded-full border border-line px-4 text-[13px] font-medium text-soft transition-colors hover:text-ink sm:flex"
            >
              Gallery
            </Link>
            <button
              type="button"
              onClick={() => void save()}
              disabled={saving}
              className="flex h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-canvas transition-colors hover:bg-accent hover:text-accent-contrast disabled:opacity-60"
            >
              {saving ? "Saving…" : "Save brand kit"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
