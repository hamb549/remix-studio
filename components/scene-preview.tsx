"use client";

import { useEffect, useRef, useState } from "react";
import { getPromptPreviewDoc } from "@/lib/prompt-previews";

/**
 * Sandboxed live preview for an original template.
 *
 * - Lazy: the iframe is created the first time the holder enters the viewport.
 * - Plays only while visible: an IntersectionObserver pauses CSS animations
 *   when the holder leaves the viewport and resumes them when it returns.
 * - Motion off: with prefers-reduced-motion the srcdoc has no scripts and no
 *   animations, so the preview is a static picture.
 */
export function ScenePreview({
  sceneId,
  title,
  interactive = true,
}: {
  sceneId: string;
  title: string;
  interactive?: boolean;
}) {
  const holderRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [reduced, setReduced] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const element = holderRef.current;
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") {
      setMounted(true);
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setMounted(true);
            setInView(true);
          } else {
            setInView(false);
          }
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const doc = getPromptPreviewDoc(sceneId, reduced);

  useEffect(() => {
    if (!mounted) return;
    frameRef.current?.contentWindow?.postMessage(inView && !reduced ? "play" : "pause", "*");
  }, [inView, reduced, doc, mounted]);

  return (
    <div ref={holderRef} className="relative h-full w-full overflow-hidden bg-panel">
      {mounted ? (
        <iframe
          ref={frameRef}
          title={`${title} live preview`}
          aria-hidden="true"
          tabIndex={-1}
          srcDoc={doc}
          sandbox="allow-scripts"
          loading="lazy"
          className={`h-full w-full border-0 ${interactive ? "pointer-events-auto" : "pointer-events-none"}`}
          onLoad={() =>
            frameRef.current?.contentWindow?.postMessage(inView && !reduced ? "play" : "pause", "*")
          }
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-full w-full items-center justify-center gap-1.5 bg-[radial-gradient(circle_at_30%_25%,var(--wash),transparent_62%)]"
        >
          <span className="size-1.5 rounded-full bg-soft/40" />
          <span className="size-1.5 rounded-full bg-soft/25" />
          <span className="size-1.5 rounded-full bg-soft/15" />
        </div>
      )}
    </div>
  );
}
