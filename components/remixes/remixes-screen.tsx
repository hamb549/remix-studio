"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useToast } from "@/components/ui/toast";
import { deleteRemix, duplicateRemix, listRemixes } from "@/lib/studio-store";
import type { RemixRecord } from "@/lib/types";

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Unknown date";
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function RemixesScreen() {
  const [remixes, setRemixes] = useState<RemixRecord[] | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const { toast } = useToast();

  const load = useCallback(async () => {
    setRemixes(await listRemixes());
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function onDuplicate(id: string) {
    setBusyId(id);
    const copy = await duplicateRemix(id);
    await load();
    setBusyId(null);
    toast(copy ? "Remix duplicated." : "Could not duplicate that remix.");
  }

  async function onDelete(id: string) {
    setBusyId(id);
    await deleteRemix(id);
    setConfirmId(null);
    await load();
    setBusyId(null);
    toast("Remix deleted.");
  }

  if (remixes === null) {
    return (
      <div className="mx-auto w-full max-w-[1100px] px-5 py-14 sm:px-8" aria-busy="true">
        <div className="h-4 w-32 animate-pulse rounded bg-panel" />
        <div className="mt-5 h-10 w-2/3 max-w-sm animate-pulse rounded-lg bg-panel" />
        <div className="mt-8 space-y-3">
          <div className="h-28 animate-pulse rounded-card bg-panel" />
          <div className="h-28 animate-pulse rounded-card bg-panel" />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1100px] px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
      <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-soft">
        Saved work
      </p>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <h1 className="display text-[36px] sm:text-[48px]">My remixes</h1>
        <Link
          href="/"
          className="flex h-11 items-center rounded-full border border-line px-5 text-[13px] font-medium transition-colors hover:border-ink/25"
        >
          New remix
        </Link>
      </div>
      <p className="mt-3 max-w-[56ch] text-[15px] leading-7 text-soft">
        Saved on this device. Each remix keeps its template, brand kit, copy and
        image map.
      </p>

      {remixes.length === 0 ? (
        <div className="mt-10 rounded-card border border-line bg-raise px-6 py-16 text-center">
          <p className="text-[17px] font-medium">No remixes yet.</p>
          <p className="mx-auto mt-2 max-w-[46ch] text-[14px] leading-6 text-soft">
            Open a template, press “Remix this site”, then save it in the review
            step. It will show up here.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Link
              href="/"
              className="flex h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-canvas"
            >
              Browse templates
            </Link>
            <Link
              href="/brand"
              className="flex h-11 items-center rounded-full border border-line px-5 text-sm font-medium"
            >
              Set up your brand
            </Link>
          </div>
        </div>
      ) : (
        <ul className="mt-8 space-y-3">
          {remixes.map((remix) => {
            const busy = busyId === remix.id;
            const confirming = confirmId === remix.id;
            return (
              <li
                key={remix.id}
                className="rounded-card border border-line bg-raise p-4 sm:p-5"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="text-[13px] text-soft">
                      {remix.templateName} · {remix.templateCategory}
                    </p>
                    <h2 className="mt-1 truncate text-[17px] font-semibold tracking-[-0.02em]">
                      {remix.brandName || "Untitled brand"}
                    </h2>
                    <p className="mt-1 text-[13px] text-soft">
                      Updated {formatDate(remix.updatedAt)} · {remix.device}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/remix/${remix.id}/preview`}
                      className="flex h-11 items-center rounded-full bg-ink px-4 text-[13px] font-medium text-canvas transition-colors hover:bg-accent hover:text-accent-contrast"
                    >
                      Open preview
                    </Link>
                    <button
                      type="button"
                      onClick={() => void onDuplicate(remix.id)}
                      disabled={busy}
                      className="flex h-11 items-center rounded-full border border-line px-4 text-[13px] font-medium transition-colors hover:border-ink/25 disabled:opacity-50"
                    >
                      Duplicate
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmId(confirming ? null : remix.id)}
                      disabled={busy}
                      className="flex h-11 items-center rounded-full border border-line px-4 text-[13px] font-medium text-soft transition-colors hover:text-ink disabled:opacity-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>

                {confirming ? (
                  <div className="mt-4 flex flex-col gap-3 rounded-xl border border-accent/30 bg-wash p-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[13px]">
                      Delete this remix? This cannot be undone.
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setConfirmId(null)}
                        className="flex h-11 items-center rounded-full border border-line bg-canvas px-4 text-[13px] font-medium"
                      >
                        Keep it
                      </button>
                      <button
                        type="button"
                        onClick={() => void onDelete(remix.id)}
                        disabled={busy}
                        className="flex h-11 items-center rounded-full bg-accent px-4 text-[13px] font-medium text-accent-contrast disabled:opacity-60"
                      >
                        {busy ? "Deleting…" : "Delete"}
                      </button>
                    </div>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
