"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { DeviceFrame, DeviceToggle } from "@/components/preview/device-frame";
import { getPreviewModel, type PreviewModel } from "@/lib/preview-model";
import { getBrandKit, getRemix } from "@/lib/studio-store";
import type { Device, RemixRecord, Template } from "@/lib/types";

type State =
  | { status: "loading" }
  | { status: "missing"; message: string }
  | { status: "ready"; remix: RemixRecord; model: PreviewModel };

export function FullPreview({ id }: { id: string }) {
  const [state, setState] = useState<State>({ status: "loading" });
  const [device, setDevice] = useState<Device>("desktop");
  const [viewport, setViewport] = useState(800);

  useEffect(() => {
    const onResize = () => setViewport(window.innerHeight);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const remix = await getRemix(id);
      if (!remix) {
        if (!cancelled) {
          setState({
            status: "missing",
            message: "This remix is not saved on this device.",
          });
        }
        return;
      }
      const kit = await getBrandKit(remix.brandKitId);
      if (!kit) {
        if (!cancelled) {
          setState({
            status: "missing",
            message: "The brand kit for this remix is gone. Recreate it and save again.",
          });
        }
        return;
      }
      try {
        const response = await fetch(`/api/templates/${remix.templateSlug}`);
        if (!response.ok) throw new Error("Template not found");
        const data = (await response.json()) as { template: Template };
        const model = getPreviewModel(data.template, kit, remix.content, remix.assetMap);
        if (!cancelled) {
          setDevice(remix.device);
          setState({ status: "ready", remix, model });
        }
      } catch {
        if (!cancelled) {
          setState({
            status: "missing",
            message: "The template for this remix could not be loaded.",
          });
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const frameHeight = useMemo(() => Math.max(320, viewport - 64 - 16), [viewport]);

  if (state.status !== "ready") {
    return (
      <main className="flex min-h-[100dvh] flex-col items-center justify-center gap-4 px-6 text-center">
        <h1 className="text-[20px] font-semibold">
          {state.status === "loading" ? "Opening the remix…" : "Remix not available"}
        </h1>
        {state.status === "missing" ? (
          <>
            <p className="max-w-[44ch] text-[14px] leading-6 text-soft">
              {state.message} Remixes are stored in this browser. If you saved it in
              another browser, open it there.
            </p>
            <Link
              href="/remixes"
              className="flex h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-canvas"
            >
              Back to my remixes
            </Link>
          </>
        ) : null}
      </main>
    );
  }

  return (
    <div className="flex h-[100dvh] flex-col bg-canvas">
      <header className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-line px-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2">
          <Link
            href="/remixes"
            className="flex h-11 items-center gap-1.5 rounded-full px-2 text-[13px] font-medium text-soft transition-colors hover:text-ink"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M19 12H5m6-6-6 6 6 6"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Remixes
          </Link>
          <span className="hidden truncate text-[13px] text-soft sm:block">
            {state.remix.brandName} · {state.remix.templateName}
          </span>
        </div>
        <DeviceToggle device={device} onChange={setDevice} />
      </header>

      <div className="min-h-0 flex-1 overflow-hidden px-2 py-2 sm:px-4 sm:py-4">
        <DeviceFrame
          model={state.model}
          device={device}
          onDevice={setDevice}
          height={frameHeight}
          controls={false}
        />
      </div>
    </div>
  );
}
