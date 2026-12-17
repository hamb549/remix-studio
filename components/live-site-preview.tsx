"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Real live preview of a catalog template (motionsites.ai/preview/{slug}).
 *
 * - Loads nothing at first: a small poster stands in.
 * - The iframe is created when the holder scrolls near the viewport.
 * - "Open preview" lets a visitor load it on demand; "Stop" removes it again,
 *   so a phone only keeps one live site in memory.
 */
export function LiveSitePreview({
  previewUrl,
  poster,
  title,
}: {
  previewUrl: string;
  poster: string;
  title: string;
}) {
  const holderRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    if (stopped) return;
    const holder = holderRef.current;
    if (!holder) return;
    if (typeof IntersectionObserver === "undefined") {
      setMounted(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px", threshold: 0.1 },
    );
    observer.observe(holder);
    return () => observer.disconnect();
  }, [stopped]);

  return (
    <div ref={holderRef} className="relative aspect-[16/10] w-full overflow-hidden bg-panel">
      {poster ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={poster}
          alt={`${title} preview still`}
          loading="eager"
          decoding="async"
          fetchPriority="low"
          className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${loaded ? "opacity-0" : "opacity-100"}`}
        />
      ) : null}
      {mounted && !stopped ? (
        <iframe
          src={previewUrl}
          title={`${title} live preview`}
          loading="lazy"
          referrerPolicy="no-referrer"
          allow="fullscreen"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          onLoad={() => setLoaded(true)}
          className="absolute inset-0 size-full border-0 bg-white"
        />
      ) : null}
      <div className="absolute bottom-3 right-3 flex gap-2">
        {stopped ? (
          <button
            type="button"
            onClick={() => {
              setStopped(false);
              setMounted(true);
            }}
            className="flex h-9 items-center rounded-full bg-canvas/90 px-3.5 text-[13px] font-medium text-ink shadow-soft backdrop-blur"
          >
            Load live preview
          </button>
        ) : mounted ? (
          <button
            type="button"
            onClick={() => {
              setStopped(true);
              setLoaded(false);
            }}
            className="flex h-9 items-center rounded-full bg-canvas/90 px-3.5 text-[13px] font-medium text-soft shadow-soft backdrop-blur"
          >
            Stop preview
          </button>
        ) : null}
      </div>
    </div>
  );
}
