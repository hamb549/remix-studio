"use client";

import { useRef, useState } from "react";
import { formatBytes } from "@/lib/brand";
import { uploadAsset, UploadError } from "@/lib/assets";
import type { BrandAsset } from "@/lib/types";
import { useToast } from "@/components/ui/toast";

export function AssetUploader({
  label,
  hint,
  kind,
  assets,
  max,
  onChange,
}: {
  label: string;
  hint: string;
  kind: BrandAsset["kind"];
  assets: BrandAsset[];
  max: number;
  onChange: (assets: BrandAsset[]) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const { toast } = useToast();

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    const room = Math.max(0, max - assets.length);
    const chosen = Array.from(files).slice(0, room);
    if (chosen.length === 0) {
      toast(`You can add up to ${max} ${kind === "logo" ? "logos" : "photos"}.`);
      return;
    }

    setBusy(true);
    const next = [...assets];
    for (const file of chosen) {
      try {
        const asset = await uploadAsset(file, kind);
        next.push(asset);
        onChange([...next]);
      } catch (error) {
        const message =
          error instanceof UploadError ? error.message : "That upload failed.";
        toast(message);
      }
    }
    setBusy(false);
    if (inputRef.current) inputRef.current.value = "";
  }

  function remove(id: string) {
    onChange(assets.filter((asset) => asset.id !== id));
  }

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <label className="text-[13px] font-medium">{label}</label>
        <span className="text-[13px] text-soft">
          {assets.length}/{max}
        </span>
      </div>
      <p className="mt-1 text-[13px] leading-5 text-soft">{hint}</p>

      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {assets.map((asset) => (
          <figure
            key={asset.id}
            className="group relative overflow-hidden rounded-xl border border-line bg-panel"
          >
            <div
              className={`overflow-hidden bg-panel ${kind === "logo" ? "aspect-[3/1] p-3" : "aspect-[4/3]"}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset.url}
                alt={asset.name}
                className={`size-full ${kind === "logo" ? "object-contain" : "object-cover"}`}
              />
            </div>
            <button
              type="button"
              onClick={() => remove(asset.id)}
              aria-label={`Remove ${asset.name}`}
              className="absolute right-1.5 top-1.5 flex size-11 items-center justify-center rounded-full text-ink"
            >
              <span className="flex size-7 items-center justify-center rounded-full bg-canvas/95 shadow-soft">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="m6 6 12 12M18 6 6 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </button>
            <figcaption className="space-y-0.5 border-t border-line px-2.5 py-2 text-[13px] leading-4 text-soft">
              <p className="truncate font-medium text-ink/80">{asset.name}</p>
              <p>
                {formatBytes(asset.beforeBytes)} → {formatBytes(asset.afterBytes)} WebP
              </p>
              <p>
                {asset.sharpUrl
                  ? `sharpened 2x · ${formatBytes(asset.sharpBytes)}`
                  : "no 2x copy"}
              </p>
              <p>{asset.width}×{asset.height}</p>
            </figcaption>
          </figure>
        ))}

        {assets.length < max ? (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
            className="flex aspect-[4/3] min-h-[112px] flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-line bg-raise px-3 text-center text-[13px] text-soft transition-colors hover:border-ink/25 hover:text-ink disabled:opacity-60"
          >
            {busy ? (
              <>
                <span className="size-4 animate-spin rounded-full border-2 border-line border-t-accent" />
                Processing…
              </>
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 5v14M5 12h14"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                </svg>
                Add {kind === "logo" ? "logo" : "photo"}
              </>
            )}
          </button>
        ) : null}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        multiple={kind === "photo"}
        className="sr-only"
        onChange={(event) => void handleFiles(event.target.files)}
      />
    </div>
  );
}
