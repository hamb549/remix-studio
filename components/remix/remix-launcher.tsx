"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Sheet } from "@/components/ui/sheet";
import { useToast } from "@/components/ui/toast";
import {
  AssetsStep,
  BrandStep,
  ContentStep,
  ReviewStep,
} from "@/components/remix/remix-steps";
import { generateContent, generateField } from "@/lib/copywriter";
import { getPreviewModel } from "@/lib/preview-model";
import {
  clearRemixDraft,
  listBrandKits,
  readRemixDraft,
  saveBrandKit,
  saveRemix,
  writeRemixDraft,
} from "@/lib/studio-store";
import type {
  AssetMap,
  BrandKitRecord,
  Device,
  RemixContent,
  RemixRecord,
  Template,
} from "@/lib/types";

const STEPS = ["Brand", "Content", "Assets", "Review"] as const;

type WriteFieldName = "headline" | "subheadline" | "about" | "services";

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

export function RemixLauncher({ template }: { template: Template }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [kits, setKits] = useState<BrandKitRecord[]>([]);
  const [kitId, setKitId] = useState("");
  const [content, setContent] = useState<RemixContent | null>(null);
  const [assetMap, setAssetMap] = useState<AssetMap>({});
  const [device, setDevice] = useState<Device>("desktop");
  const [step, setStep] = useState(0);
  const [creating, setCreating] = useState(false);
  const [writing, setWriting] = useState<WriteFieldName | "all" | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState<RemixRecord | null>(null);
  const [modelEnabled, setModelEnabled] = useState(false);
  const { toast } = useToast();

  const selectedKit = kits.find((kit) => kit.id === kitId) ?? null;

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setLoading(true);

    void (async () => {
      const [list, draft] = await Promise.all([
        listBrandKits(),
        readRemixDraft(template.slug),
      ]);
      if (cancelled) return;

      const chosen =
        (draft ? list.find((kit) => kit.id === draft.brandKitId) : null) ?? list[0] ?? null;

      setKits(list);
      setKitId(chosen?.id ?? "");
      if (chosen) {
        setContent(
          draft?.content ?? generateContent(brandInput(chosen), template.slug),
        );
        setAssetMap(draft?.assetMap ?? {});
        setDevice(draft?.device ?? "desktop");
        setStep(draft ? 1 : 0);
      } else {
        setContent(null);
        setStep(0);
      }
      setLoading(false);
    })();

    void fetch("/api/copy")
      .then((response) => response.json() as Promise<{ enabled?: boolean }>)
      .then((data) => setModelEnabled(Boolean(data.enabled)))
      .catch(() => setModelEnabled(false));

    return () => {
      cancelled = true;
    };
  }, [open, template.slug]);

  // Keep a draft so a reload does not lose work.
  useEffect(() => {
    if (!open || !content || !kitId) return;
    const timer = window.setTimeout(() => {
      void writeRemixDraft(template.slug, {
        brandKitId: kitId,
        content,
        assetMap,
        device,
        updatedAt: new Date().toISOString(),
      });
    }, 500);
    return () => window.clearTimeout(timer);
  }, [open, content, assetMap, device, kitId, template.slug]);

  function selectKit(kit: BrandKitRecord) {
    if (kit.id === kitId) return;
    setKitId(kit.id);
    setContent(generateContent(brandInput(kit), template.slug));
    setAssetMap({});
    setSaved(null);
  }

  async function createKit(kit: BrandKitRecord) {
    setCreating(true);
    try {
      const stored = await saveBrandKit(kit);
      setKits((current) => [stored, ...current.filter((item) => item.id !== stored.id)]);
      setKitId(stored.id);
      setContent(generateContent(brandInput(stored), template.slug));
      setSaved(null);
      setStep(1);
      toast("Brand kit saved.");
    } finally {
      setCreating(false);
    }
  }

  const writeField = useCallback(
    async (field: WriteFieldName) => {
      if (!selectedKit || !content) return;
      setWriting(field);
      await new Promise((resolve) => window.setTimeout(resolve, 160));
      setContent({
        ...content,
        ...generateField(field, brandInput(selectedKit), template.slug, content),
      });
      setWriting(null);
    },
    [content, selectedKit, template.slug],
  );

  const writeAll = useCallback(async () => {
    if (!selectedKit) return;
    setWriting("all");
    try {
      const response = await fetch("/api/copy", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          brand: brandInput(selectedKit),
          templateSlug: template.slug,
          templateName: template.name,
          category: template.category,
        }),
      });
      const data = (await response.json()) as {
        content?: RemixContent;
        source?: "local" | "model";
      };
      if (data.content) {
        setContent((current) => ({
          ...data.content!,
          contact: current?.contact ?? data.content!.contact,
        }));
        toast(data.source === "model" ? "Copy written by the model." : "Copy written locally.");
      }
    } catch {
      toast("Could not write copy. The fields are still editable.");
    } finally {
      setWriting(null);
    }
  }, [selectedKit, template.slug, template.name, template.category, toast]);

  const model = useMemo(() => {
    if (!selectedKit || !content) return null;
    return getPreviewModel(template, selectedKit, content, assetMap);
  }, [selectedKit, content, assetMap, template]);

  async function onSave() {
    if (!selectedKit || !content) return;
    setSaving(true);
    try {
      const now = new Date().toISOString();
      const id =
        saved?.id ??
        (typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `local-${Date.now()}`);
      const record: RemixRecord = {
        id,
        templateSlug: template.slug,
        templateName: template.name,
        templateCategory: template.category,
        brandKitId: selectedKit.id,
        brandName: selectedKit.name,
        content,
        assetMap,
        device,
        createdAt: saved?.createdAt ?? now,
        updatedAt: now,
      };
      const result = await saveRemix(record);
      setSaved(result);
      await clearRemixDraft(template.slug);
      toast("Remix saved.");
    } finally {
      setSaving(false);
    }
  }

  const canContinue = step > 0 || Boolean(selectedKit);

  const footer =
    step === 3 ? (
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setStep(2)}
          className="flex h-11 items-center rounded-full border border-line px-5 text-sm font-medium"
        >
          Back
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="flex h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-canvas"
        >
          {saved ? "Done" : "Close"}
        </button>
      </div>
    ) : (
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setStep((value) => Math.max(0, value - 1))}
          disabled={step === 0}
          className="flex h-11 items-center rounded-full border border-line px-5 text-sm font-medium disabled:opacity-40"
        >
          Back
        </button>
        <button
          type="button"
          onClick={() => setStep((value) => Math.min(3, value + 1))}
          disabled={!canContinue}
          className="flex h-11 items-center rounded-full bg-ink px-6 text-sm font-medium text-canvas transition-colors hover:bg-accent hover:text-accent-contrast disabled:opacity-40"
        >
          Continue
        </button>
      </div>
    );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-12 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-canvas transition-colors hover:bg-accent hover:text-accent-contrast"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
        Remix this site
      </button>

      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        title={`Remix ${template.name}`}
        description={`Step ${step + 1} of 4 · ${STEPS[step]}`}
        footer={footer}
      >
        <ol className="mb-6 flex flex-wrap items-center gap-x-2 gap-y-2">
          {STEPS.map((label, index) => {
            const active = index === step;
            const done = index < step;
            return (
              <li key={label}>
                <button
                  type="button"
                  onClick={() => setStep(index)}
                  aria-current={active ? "step" : undefined}
                  className={`flex h-11 items-center gap-2 rounded-full px-3 text-[13px] font-medium transition-colors ${
                    active
                      ? "bg-ink text-canvas"
                      : done
                        ? "text-ink"
                        : "text-soft hover:text-ink"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`flex size-5 items-center justify-center rounded-full text-[13px] ${
                      active
                        ? "bg-canvas/20"
                        : done
                          ? "bg-accent text-accent-contrast"
                          : "border border-line"
                    }`}
                  >
                    {done ? "✓" : index + 1}
                  </span>
                  {label}
                </button>
              </li>
            );
          })}
        </ol>

        {loading ? (
          <div className="space-y-3" aria-busy="true">
            <div className="h-16 animate-pulse rounded-xl bg-panel" />
            <div className="h-16 animate-pulse rounded-xl bg-panel" />
            <div className="h-24 animate-pulse rounded-xl bg-panel" />
          </div>
        ) : step === 0 ? (
          <BrandStep
            kits={kits}
            selectedId={kitId}
            onSelect={selectKit}
            onCreate={createKit}
            creating={creating}
          />
        ) : step === 1 && selectedKit && content ? (
          <ContentStep
            content={content}
            onChange={(next) => setContent(next)}
            onWriteField={(field) => void writeField(field)}
            onWriteAll={() => void writeAll()}
            writing={writing}
            modelEnabled={modelEnabled}
          />
        ) : step === 2 && selectedKit ? (
          <AssetsStep
            template={template}
            kit={selectedKit}
            assetMap={assetMap}
            onChange={(map) => setAssetMap(map)}
          />
        ) : step === 3 && selectedKit && content && model ? (
          <ReviewStep
            model={model}
            device={device}
            onDevice={setDevice}
            kit={selectedKit}
            content={content}
            onSave={() => void onSave()}
            saving={saving}
            saved={saved}
            template={template}
          />
        ) : (
          <div className="rounded-card border border-line bg-raise p-6">
            <h3 className="text-[15px] font-semibold">Start with a brand kit</h3>
            <p className="mt-2 max-w-[52ch] text-[13px] leading-6 text-soft">
              A remix needs a name, a category and an accent colour. You can add
              photos, a logo and links in the brand screen.
            </p>
            <button
              type="button"
              onClick={() => setStep(0)}
              className="mt-4 flex h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-canvas"
            >
              Back to brand
            </button>
          </div>
        )}
      </Sheet>
    </>
  );
}
