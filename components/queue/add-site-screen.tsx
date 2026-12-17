"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useToast } from "@/components/ui/toast";

type QueueItem = {
  id: string;
  url: string;
  status: "pending" | "done" | "failed";
  addedAt: string;
  note?: string;
};

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function AddSiteScreen() {
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [queued, setQueued] = useState<QueueItem | null>(null);
  const [items, setItems] = useState<QueueItem[]>([]);
  const { toast } = useToast();

  const load = useCallback(async () => {
    try {
      const response = await fetch("/api/queue");
      if (!response.ok) return;
      const data = (await response.json()) as { recent?: QueueItem[] };
      setItems(data.recent ?? []);
    } catch {
      // The queue file is optional; the page still explains the CLI.
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function submit() {
    setBusy(true);
    setError("");
    const response = await fetch("/api/queue", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ url }),
    });
    const data = (await response.json()) as { item?: QueueItem; error?: string };
    setBusy(false);
    if (!response.ok || !data.item) {
      setError(data.error ?? "Could not queue that link.");
      return;
    }
    setQueued(data.item);
    setUrl("");
    toast("Link queued for extraction.");
    await load();
  }

  return (
    <div className="mx-auto w-full max-w-[760px] px-5 py-10 sm:px-8 sm:py-14">
      <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-soft">
        Add a site
      </p>
      <h1 className="display mt-4 text-[34px] sm:text-[46px]">Queue a link to study.</h1>
      <p className="mt-4 max-w-[58ch] text-[16px] leading-7 text-soft">
        Paste a public page. The app saves it as pending; the extractor runs on
        your machine with Playwright and ffmpeg, then the site appears in the
        gallery with its own palette, type scale and preview video.
      </p>

      <form
        className="mt-8 rounded-card border border-line bg-raise p-5 sm:p-6"
        onSubmit={(event) => {
          event.preventDefault();
          void submit();
        }}
      >
        <label htmlFor="site-url" className="text-[13px] font-medium">
          Site link
        </label>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
          <input
            id="site-url"
            type="url"
            inputMode="url"
            required
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            placeholder="https://example.com"
            className="h-12 w-full rounded-xl border border-line bg-canvas px-4 text-base outline-none transition-colors placeholder:text-soft/70 focus:border-accent sm:text-[15px]"
          />
          <button
            type="submit"
            disabled={busy}
            className="flex h-12 shrink-0 items-center justify-center rounded-full bg-ink px-5 text-sm font-medium text-canvas transition-colors hover:bg-accent hover:text-accent-contrast disabled:opacity-60"
          >
            {busy ? "Queuing…" : "Queue it"}
          </button>
        </div>
        {error ? <p className="mt-2 text-[13px] text-accent">{error}</p> : null}

        {queued ? (
          <div className="mt-4 rounded-xl border border-line bg-canvas p-4">
            <p className="text-[13px] font-medium">Queued. Now run the extractor.</p>
            <pre className="mt-2 overflow-x-auto rounded-lg bg-raise p-3 font-mono text-[13px] leading-6">
{`npm run extract -- ${queued.url} --category "Portfolio"`}
            </pre>
            <p className="mt-2 text-[13px] leading-6 text-soft">
              Pick the matching category. Add <code className="font-mono">--batch</code> to
              capture every pending link.
            </p>
          </div>
        ) : null}
      </form>

      <section className="mt-8" aria-labelledby="recent-heading">
        <h2 id="recent-heading" className="text-[15px] font-semibold">
          Recent queue
        </h2>
        {items.length === 0 ? (
          <p className="mt-2 text-[13px] leading-6 text-soft">Nothing queued yet.</p>
        ) : (
          <ul className="mt-3 divide-y divide-line/70 rounded-card border border-line bg-raise px-4">
            {items.map((item) => (
              <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <span className="min-w-0 text-[13px]">{hostOf(item.url)}</span>
                <span className="flex items-center gap-2">
                  <span
                    className={`rounded-full border px-2.5 py-1 text-[13px] font-medium ${
                      item.status === "done"
                        ? "border-line text-soft"
                        : item.status === "failed"
                          ? "border-line text-soft"
                          : "border-accent/40 bg-wash text-accent"
                    }`}
                  >
                    {item.status}
                  </span>
                  {item.status === "done" ? (
                    <Link href="/" className="text-[13px] text-accent hover:underline">
                      Gallery
                    </Link>
                  ) : null}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-8 rounded-card border border-line p-5">
        <h2 className="text-[15px] font-semibold">What the extractor does</h2>
        <ul className="mt-2 space-y-1.5 text-[13px] leading-6 text-soft">
          <li>· Opens one page in headless Chromium at 1440×900, device scale 2.</li>
          <li>· Reads colours, fonts, type sizes, spacing, radii, buttons and sections from the live DOM.</li>
          <li>· Records a 6-second scroll video, a poster and a full-page image.</li>
          <li>· Respects robots.txt, uses a normal user agent and 20-second timeout.</li>
          <li>· Never downloads the site's images. It keeps their absolute URLs only.</li>
        </ul>
        <p className="mt-3 text-[13px] leading-6 text-soft">
          The queue is a local file at{" "}
          <code className="font-mono">data/extraction-queue.json</code>. A deployed
          server usually has a read-only disk, so run the extractor where the repo
          lives.
        </p>
      </section>
    </div>
  );
}
