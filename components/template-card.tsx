"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { ScenePreview } from "@/components/scene-preview";
import { CatalogMedia } from "@/components/catalog-media";
import type { TemplateSummary } from "@/lib/data";

// At most four cards play at once, even on a wide screen.
const MAX_PLAYING = 4;
let playingNow = 0;

export function TemplateCard({ template }: { template: TemplateSummary }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const release = () => {
      if (video.dataset.playing === "1") {
        video.pause();
        delete video.dataset.playing;
        playingNow = Math.max(0, playingNow - 1);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (video.dataset.playing === "1" || playingNow >= MAX_PLAYING) continue;
            playingNow += 1;
            video.dataset.playing = "1";
            void video.play().catch(() => {
              // Autoplay can be blocked; the poster stays visible.
              release();
            });
          } else {
            release();
          }
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(video);
    const onPause = () => {
      if (video.dataset.playing === "1") release();
    };
    video.addEventListener("pause", onPause);

    return () => {
      observer.disconnect();
      video.removeEventListener("pause", onPause);
      release();
    };
  }, []);

  function play() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    void videoRef.current?.play().catch(() => {});
  }

  return (
    <Link
      href={`/templates/${template.slug}`}
      className="group block rounded-card focus-visible:outline-none"
      aria-label={`${template.name}, ${template.category}, ${template.sectionCount} sections. Open the study.`}
    >
      <div className="relative overflow-hidden rounded-card bg-panel ring-1 ring-line/70">
        <div className="relative aspect-[16/10] overflow-hidden">
          {template.kind === "catalog" ? (
            <CatalogMedia
              poster={template.poster}
              video={template.video || undefined}
              gif={template.gif || undefined}
              name={template.name}
            />
          ) : template.kind === "designed" && template.sceneId ? (
            <div className="size-full transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transform-none">
              <ScenePreview sceneId={template.sceneId} title={template.name} interactive={false} />
            </div>
          ) : (
          <video
            ref={videoRef}
            poster={template.poster}
            width={960}
            height={600}
            muted
            loop
            playsInline
            preload="none"
            tabIndex={-1}
            aria-hidden="true"
            onPointerEnter={play}
            onFocus={play}
            className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transform-none"
          >
            <source src={template.video} type="video/mp4" />
          </video>
          )}
        </div>

        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge>{template.category}</Badge>
            {template.kind === "sample" ? (
              <span className="rounded-full bg-canvas/90 px-2.5 py-1 text-[13px] font-medium text-soft shadow-soft backdrop-blur">
                Sample
              </span>
            ) : template.kind === "designed" ? (
              <span className="rounded-full bg-canvas/90 px-2.5 py-1 text-[13px] font-medium text-soft shadow-soft backdrop-blur">
                Template
              </span>
            ) : template.kind === "catalog" ? (
              <span className="rounded-full bg-canvas/90 px-2.5 py-1 text-[13px] font-medium text-soft shadow-soft backdrop-blur">
                Live site
              </span>
            ) : (
              <span className="rounded-full bg-canvas/90 px-2.5 py-1 text-[13px] font-medium text-accent shadow-soft backdrop-blur">
                Live capture
              </span>
            )}
          </div>
          <span className="flex size-8 items-center justify-center rounded-full bg-canvas/85 text-ink opacity-0 shadow-soft backdrop-blur transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M7 17 17 7M9 7h8v8"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
      </div>

      <div className="mt-4">
        <h3 className="text-[17px] font-semibold tracking-[-0.015em]">
          {template.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm leading-6 text-soft">
          {template.tagline}
        </p>
      </div>

      <dl className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-soft">
        <div className="flex items-center gap-1.5">
          <dt className="sr-only">Built on</dt>
          <dd>{template.framework}</dd>
        </div>
        <span aria-hidden="true" className="text-line">
          /
        </span>
        <div className="flex items-center gap-1.5">
          <dt className="sr-only">Sections</dt>
          <dd>{template.sectionCount} sections</dd>
        </div>
      </dl>
    </Link>
  );
}
