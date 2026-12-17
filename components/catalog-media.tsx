"use client";

import { useEffect, useRef } from "react";

// At most four preview clips play at once across the whole gallery.
const MAX_PLAYING = 4;
let playingNow = 0;

/**
 * Lightweight card media for catalog templates.
 *
 * - The poster image is a plain lazy <img> (small remote poster, no wrapper).
 * - The clip gets its `src` only when the card comes near the viewport, so an
 *   uncounted number of cards on the page request no video up front.
 * - Only a few clips play at once; they pause when they leave the viewport.
 * - prefers-reduced-motion keeps the poster still.
 */
export function CatalogMedia({
  poster,
  video,
  gif,
  name,
}: {
  poster: string;
  video?: string;
  gif?: string;
  name: string;
}) {
  const holderRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!video) return;
    const holder = holderRef.current;
    const element = videoRef.current;
    if (!holder || !element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const release = () => {
      if (element.dataset.playing === "1") {
        element.pause();
        delete element.dataset.playing;
        playingNow = Math.max(0, playingNow - 1);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!element.getAttribute("src")) {
              element.src = video;
              element.load();
            }
            if (element.dataset.playing === "1" || playingNow >= MAX_PLAYING) continue;
            playingNow += 1;
            element.dataset.playing = "1";
            void element.play().catch(release);
          } else {
            release();
          }
        }
      },
      { rootMargin: "160px 0px", threshold: 0.35 },
    );

    observer.observe(holder);
    return () => {
      observer.disconnect();
      release();
    };
  }, [video]);

  if (gif) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={gif}
        alt=""
        loading="lazy"
        decoding="async"
        className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transform-none"
      />
    );
  }

  return (
    <div ref={holderRef} className="relative size-full bg-panel">
      {poster ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={poster}
          alt=""
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transform-none"
        />
      ) : null}
      {video ? (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          tabIndex={-1}
          aria-hidden="true"
          poster={poster || undefined}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${poster ? "opacity-0 data-[playing='1']:opacity-100" : "opacity-100"}`}
        >
        </video>
      ) : null}
      <span className="sr-only">{name}</span>
    </div>
  );
}
