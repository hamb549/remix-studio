"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type QueueItem = {
  id: string;
  url: string;
  status: "pending" | "done" | "failed";
  addedAt: string;
};

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function PendingQueue() {
  const [items, setItems] = useState<QueueItem[]>([]);

  useEffect(() => {
    let active = true;
    void fetch("/api/queue")
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { pending?: QueueItem[] } | null) => {
        if (active && data?.pending) setItems(data.pending);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="queue-heading"
      className="mx-auto w-full max-w-[1400px] px-5 pt-10 sm:px-8"
    >
      <div className="rounded-card border border-line bg-raise p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="queue-heading" className="text-[15px] font-semibold tracking-[-0.01em]">
            Queued for extraction
          </h2>
          <Link href="/add" className="text-[13px] font-medium text-accent hover:underline">
            Add another site
          </Link>
        </div>
        <p className="mt-1 text-[13px] leading-6 text-soft">
          The extractor runs on your machine, not in the browser. Run{" "}
          <code className="rounded bg-panel px-1.5 py-0.5 font-mono text-[13px]">
            npm run extract --batch
          </code>{" "}
          to capture these.
        </p>
        <ul className="mt-3 divide-y divide-line/70">
          {items.map((item) => (
            <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
              <span className="min-w-0 text-[13px]">{hostOf(item.url)}</span>
              <span className="flex items-center gap-2">
                <span className="rounded-full border border-accent/40 bg-wash px-2.5 py-1 text-[13px] font-medium text-accent">
                  Pending
                </span>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-[13px] text-soft hover:underline"
                >
                  Open
                </a>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
