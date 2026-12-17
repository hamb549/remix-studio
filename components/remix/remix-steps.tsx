"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { DeviceFrame } from "@/components/preview/device-frame";
import { formatBytes, FONT_OPTIONS, normaliseHex } from "@/lib/brand";
import { CATEGORIES, type AssetMap, type BrandKitRecord, type Category, type Device, type RemixContent, type RemixRecord, type Template } from "@/lib/types";
import { imageSlots, type PreviewModel } from "@/lib/preview-model";

const inputClass =
  "h-11 w-full rounded-xl border border-line bg-canvas px-3.5 text-base text-ink outline-none transition-colors placeholder:text-soft/70 focus:border-accent sm:text-[15px]";
const areaClass = `${inputClass} h-auto min-h-24 py-3 leading-6`;

function Label({ children, hint }: { children: ReactNode; hint?: string }) {
  return (
    <span className="mb-1.5 block text-[13px] font-medium">
      {children}
      {hint ? <span className="ml-2 font-normal text-soft">{hint}</span> : null}
    </span>
  );
}

function WriteButton({
  onClick,
  busy,
  label = "Write it for me",
}: {
  onClick: () => void;
  busy?: boolean;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={busy}
      className="flex h-11 items-center gap-1.5 rounded-full border border-line px-3.5 text-[13px] font-medium text-soft transition-colors hover:border-accent/40 hover:text-accent disabled:opacity-60"
    >
      {busy ? (
        <span className="size-3.5 animate-spin rounded-full border-2 border-line border-t-accent" />
      ) : (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      )}
      {busy ? "Writing…" : label}
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* Step 1: Brand                                                              */
/* -------------------------------------------------------------------------- */

export function BrandStep({
  kits,
  selectedId,
  onSelect,
  onCreate,
  creating,
}: {
  kits: BrandKitRecord[];
  selectedId: string;
  onSelect: (kit: BrandKitRecord) => void;
  onCreate: (kit: BrandKitRecord) => Promise<void>;
  creating: boolean;
}) {
  const [showForm, setShowForm] = useState(kits.length === 0);
  const [draft, setDraft] = useState({
    name: "",
    tagline: "",
    category: "Restaurant" as Category,
    audience: "",
    cta: "",
    accentColor: "#D9532B",
    fontHeading: "system",
    fontBody: "system",
  });

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-[15px] font-semibold">Pick a brand kit</h3>
        <p className="mt-1 text-[13px] leading-6 text-soft">
          The remix uses the kit&apos;s accent colour, fonts, logo, photos and links.
        </p>
      </div>

      {kits.length > 0 ? (
        <div className="space-y-2">
          {kits.map((kit) => {
            const active = kit.id === selectedId;
            return (
              <button
                key={kit.id}
                type="button"
                onClick={() => onSelect(kit)}
                aria-pressed={active}
                className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors ${
                  active ? "border-accent bg-wash" : "border-line bg-raise hover:border-ink/20"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="size-10 shrink-0 overflow-hidden rounded-lg border border-line bg-canvas"
                >
                  {kit.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={kit.logo.url} alt="" className="size-full object-contain" />
                  ) : (
                    <span
                      className="block size-full"
                      style={{ backgroundColor: normaliseHex(kit.accentColor) }}
                    />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">
                    {kit.name || "Untitled kit"}
                  </span>
                  <span className="block truncate text-[13px] text-soft">
                    {kit.category} · {kit.photos.length} photos · {kit.links.length} links
                  </span>
                </span>
                {active ? <Badge tone="accent">Selected</Badge> : null}
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setShowForm((value) => !value)}
          className="flex h-11 items-center gap-1.5 rounded-full border border-line px-4 text-[13px] font-medium text-soft transition-colors hover:text-ink"
        >
          {showForm ? "Close" : "Create a new kit"}
        </button>
        <Link
          href="/brand"
          className="flex h-11 items-center rounded-full px-3 text-[13px] font-medium text-accent hover:underline"
        >
          Full brand screen (photos and links)
        </Link>
      </div>

      {showForm ? (
        <div className="space-y-4 rounded-xl border border-line bg-raise p-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label>
              <Label>Brand name</Label>
              <input
                className={inputClass}
                value={draft.name}
                onChange={(event) => setDraft({ ...draft, name: event.target.value })}
                placeholder="Aurora Hav"
              />
            </label>
            <label>
              <Label>Category</Label>
              <select
                className={inputClass}
                value={draft.category}
                onChange={(event) =>
                  setDraft({ ...draft, category: event.target.value as Category })
                }
              >
                {CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label>
            <Label>Tagline</Label>
            <input
              className={inputClass}
              value={draft.tagline}
              onChange={(event) => setDraft({ ...draft, tagline: event.target.value })}
              placeholder="Seafood from the cold water"
            />
          </label>

          <label>
            <Label>Who the customers are</Label>
            <input
              className={inputClass}
              value={draft.audience}
              onChange={(event) => setDraft({ ...draft, audience: event.target.value })}
              placeholder="Locals and visitors who care about food"
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label>
              <Label>Main action</Label>
              <input
                className={inputClass}
                value={draft.cta}
                onChange={(event) => setDraft({ ...draft, cta: event.target.value })}
                placeholder="Book a table"
              />
            </label>
            <label>
              <Label>Accent colour</Label>
              <span className="flex items-center gap-2">
                <input
                  type="color"
                  aria-label="Accent colour"
                  value={normaliseHex(draft.accentColor)}
                  onChange={(event) =>
                    setDraft({ ...draft, accentColor: event.target.value.toUpperCase() })
                  }
                  className="size-11 shrink-0 rounded-xl border border-line bg-canvas p-1"
                />
                <input
                  className={inputClass}
                  value={draft.accentColor}
                  aria-label="Accent colour hex"
                  onChange={(event) => setDraft({ ...draft, accentColor: event.target.value })}
                  spellCheck={false}
                />
              </span>
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label>
              <Label>Heading font</Label>
              <select
                className={inputClass}
                value={draft.fontHeading}
                onChange={(event) => setDraft({ ...draft, fontHeading: event.target.value })}
              >
                {FONT_OPTIONS.map((font) => (
                  <option key={font.value} value={font.value}>
                    {font.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <Label>Body font</Label>
              <select
                className={inputClass}
                value={draft.fontBody}
                onChange={(event) => setDraft({ ...draft, fontBody: event.target.value })}
              >
                {FONT_OPTIONS.map((font) => (
                  <option key={font.value} value={font.value}>
                    {font.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <button
            type="button"
            disabled={creating || !draft.name.trim()}
            onClick={() =>
              void onCreate({
                id:
                  typeof crypto !== "undefined" && "randomUUID" in crypto
                    ? crypto.randomUUID()
                    : `local-${Date.now()}`,
                name: draft.name,
                tagline: draft.tagline,
                description: "",
                category: draft.category,
                audience: draft.audience,
                cta: draft.cta,
                accentColor: normaliseHex(draft.accentColor),
                fontHeading: draft.fontHeading,
                fontBody: draft.fontBody,
                links: [],
                logo: null,
                photos: [],
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
              })
            }
            className="flex h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-canvas transition-colors hover:bg-accent hover:text-accent-contrast disabled:opacity-60"
          >
            {creating ? "Saving…" : "Save and use this kit"}
          </button>
        </div>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Step 2: Content                                                            */
/* -------------------------------------------------------------------------- */

type WriteField = "headline" | "subheadline" | "about" | "services";

export function ContentStep({
  content,
  onChange,
  onWriteField,
  onWriteAll,
  writing,
  modelEnabled,
}: {
  content: RemixContent;
  onChange: (content: RemixContent) => void;
  onWriteField: (field: WriteField) => void;
  onWriteAll: () => void;
  writing: WriteField | "all" | null;
  modelEnabled: boolean;
}) {
  function set<K extends keyof RemixContent>(key: K, value: RemixContent[K]) {
    onChange({ ...content, [key]: value });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="text-[15px] font-semibold">Your words</h3>
          <p className="mt-1 text-[13px] leading-6 text-soft">
            Everything here is editable. Short lines work best on big type.
          </p>
        </div>
        <WriteButton onClick={onWriteAll} busy={writing === "all"} label="Write all for me" />
      </div>

      <div className="space-y-5">
        <div>
          <div className="flex items-center justify-between gap-3">
            <Label>Headline</Label>
            <WriteButton onClick={() => onWriteField("headline")} busy={writing === "headline"} />
          </div>
          <input
            className={inputClass}
            value={content.headline}
            onChange={(event) => set("headline", event.target.value)}
            placeholder="Dinner, cooked this morning."
          />
        </div>

        <div>
          <div className="flex items-center justify-between gap-3">
            <Label>Subheadline</Label>
            <WriteButton
              onClick={() => onWriteField("subheadline")}
              busy={writing === "subheadline"}
            />
          </div>
          <textarea
            className={areaClass}
            value={content.subheadline}
            onChange={(event) => set("subheadline", event.target.value)}
            placeholder="A small room, a short menu and produce from people we know."
          />
        </div>

        <div>
          <div className="flex items-center justify-between gap-3">
            <Label>About</Label>
            <WriteButton onClick={() => onWriteField("about")} busy={writing === "about"} />
          </div>
          <textarea
            className={areaClass}
            value={content.about}
            onChange={(event) => set("about", event.target.value)}
            placeholder="Who you are, how you work, who it is for."
          />
        </div>

        <div>
          <div className="flex items-center justify-between gap-3">
            <Label hint="three items">Services or menu</Label>
            <WriteButton onClick={() => onWriteField("services")} busy={writing === "services"} />
          </div>
          <div className="space-y-3">
            {content.services.map((service, index) => (
              <div key={index} className="rounded-xl border border-line bg-raise p-3">
                <input
                  className={inputClass}
                  value={service.title}
                  aria-label={`Service ${index + 1} title`}
                  onChange={(event) => {
                    const services = [...content.services];
                    services[index] = { ...service, title: event.target.value };
                    set("services", services);
                  }}
                  placeholder="Service name"
                />
                <input
                  className={`${inputClass} mt-2`}
                  value={service.description}
                  aria-label={`Service ${index + 1} description`}
                  onChange={(event) => {
                    const services = [...content.services];
                    services[index] = { ...service, description: event.target.value };
                    set("services", services);
                  }}
                  placeholder="One short line about it"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label>
            <Label>Button label</Label>
            <input
              className={inputClass}
              value={content.ctaLabel}
              onChange={(event) => set("ctaLabel", event.target.value)}
              placeholder="Book a table"
            />
          </label>
          <label>
            <Label>Email</Label>
            <input
              className={inputClass}
              value={content.contact.email}
              onChange={(event) =>
                set("contact", { ...content.contact, email: event.target.value })
              }
              inputMode="email"
              placeholder="hello@example.com"
            />
          </label>
          <label>
            <Label>Phone</Label>
            <input
              className={inputClass}
              value={content.contact.phone}
              onChange={(event) =>
                set("contact", { ...content.contact, phone: event.target.value })
              }
              inputMode="tel"
              placeholder="+47 55 12 40 90"
            />
          </label>
          <label>
            <Label>Address</Label>
            <input
              className={inputClass}
              value={content.contact.address}
              onChange={(event) =>
                set("contact", { ...content.contact, address: event.target.value })
              }
              placeholder="Strandgaten 14, Bergen"
            />
          </label>
        </div>

        <p className="text-[13px] leading-5 text-soft">
          {modelEnabled
            ? "A model key is set on the server, so “Write all for me” can use it. Your copy is sent only when you press that button."
            : "Copy is written on this machine by a small local generator. Nothing is sent anywhere."}
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Step 3: Assets                                                             */
/* -------------------------------------------------------------------------- */

export function AssetsStep({
  template,
  kit,
  assetMap,
  onChange,
}: {
  template: Template;
  kit: BrandKitRecord;
  assetMap: AssetMap;
  onChange: (map: AssetMap) => void;
}) {
  const slots = imageSlots(template);
  const choices = [
    ...(kit.logo ? [{ id: kit.logo.id, url: kit.logo.url, label: "Logo" }] : []),
    ...kit.photos.map((photo, index) => ({
      id: photo.id,
      url: photo.url,
      label: `Photo ${index + 1}`,
    })),
  ];

  if (choices.length === 0) {
    return (
      <div className="rounded-card border border-line bg-raise p-6">
        <h3 className="text-[15px] font-semibold">No brand photos yet</h3>
        <p className="mt-2 max-w-[56ch] text-[13px] leading-6 text-soft">
          The preview will use the original template images. Add photos to your kit
          to replace them, or continue as is.
        </p>
        <Link
          href="/brand"
          className="mt-4 inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-canvas"
        >
          Add photos in Brand kit
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-[15px] font-semibold">Map the pictures</h3>
        <p className="mt-1 text-[13px] leading-6 text-soft">
          Pick a photo for each image slot. Keep the original if you like it.
        </p>
      </div>

      <div className="space-y-3">
        {slots.map((slot) => {
          const choice = assetMap[slot.id] ?? "original";
          return (
            <div key={slot.id} className="rounded-xl border border-line bg-raise p-3">
              <div className="flex items-start gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={
                    choice === "original"
                      ? slot.url
                      : choices.find((option) => option.id === choice)?.url ?? slot.url
                  }
                  alt=""
                  className="size-14 shrink-0 rounded-lg border border-line object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-medium leading-5">{slot.label}</p>
                  <p className="text-[13px] text-soft">
                    {slot.sectionName} · {slot.kind}
                  </p>
                  <div className="mt-2 -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1">
                    <button
                      type="button"
                      onClick={() => {
                        const next = { ...assetMap };
                        delete next[slot.id];
                        onChange(next);
                      }}
                      aria-pressed={choice === "original"}
                      className={`flex h-11 shrink-0 items-center rounded-full border px-3 text-[13px] font-medium ${
                        choice === "original"
                          ? "border-transparent bg-ink text-canvas"
                          : "border-line text-soft hover:text-ink"
                      }`}
                    >
                      Original
                    </button>
                    {choices.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => onChange({ ...assetMap, [slot.id]: option.id })}
                        aria-pressed={choice === option.id}
                        aria-label={option.label}
                        className={`size-11 shrink-0 overflow-hidden rounded-full border-2 ${
                          choice === option.id ? "border-accent" : "border-line"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={option.url} alt="" className="size-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <p className="text-[13px] leading-5 text-soft">
        Photos are {formatBytes(kit.photos[0]?.afterBytes ?? 0)} each after processing.
        Large screens use the sharpened 2x file.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Step 4: Review                                                             */
/* -------------------------------------------------------------------------- */

export function ReviewStep({
  model,
  device,
  onDevice,
  kit,
  content,
  onSave,
  saving,
  saved,
  template,
}: {
  model: PreviewModel;
  device: Device;
  onDevice: (device: Device) => void;
  kit: BrandKitRecord;
  content: RemixContent;
  onSave: () => void;
  saving: boolean;
  saved: RemixRecord | null;
  template: Template;
}) {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-[15px] font-semibold">Live preview</h3>
          <p className="mt-1 text-[13px] leading-6 text-soft">
            {template.name} rebuilt with {kit.name || "your brand"}. Same sections,
            same order, same motion.
          </p>
        </div>
        <Badge tone="accent">{template.category}</Badge>
      </div>

      <DeviceFrame model={model} device={device} onDevice={onDevice} height={480} />

      <div className="rounded-xl border border-line bg-raise p-4">
        <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-soft">
          Headline
        </p>
        <p className="mt-1 text-[15px] leading-6">{content.headline}</p>
        <p className="mt-3 text-[13px] font-medium uppercase tracking-[0.12em] text-soft">
          Contact
        </p>
        <p className="mt-1 text-[13px] leading-6 text-soft">
          {[content.contact.email, content.contact.phone, content.contact.address]
            .filter(Boolean)
            .join(" · ") || "No contact details yet"}
        </p>
      </div>

      {saved ? (
        <div className="rounded-xl border border-accent/30 bg-wash p-4">
          <p className="text-[14px] font-medium">Saved.</p>
          <p className="mt-1 text-[13px] leading-6 text-soft">
            Find it again under My remixes. The preview link works on this device.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link
              href={`/remix/${saved.id}/preview`}
              className="flex h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-canvas"
            >
              Open full screen
            </Link>
            <Link
              href="/remixes"
              className="flex h-11 items-center rounded-full border border-line px-5 text-sm font-medium"
            >
              My remixes
            </Link>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={onSave}
          disabled={saving}
          className="flex h-12 w-full items-center justify-center rounded-full bg-ink text-sm font-medium text-canvas transition-colors hover:bg-accent hover:text-accent-contrast disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save remix"}
        </button>
      )}
    </div>
  );
}
