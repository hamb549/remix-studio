"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";

export function UserMenu() {
  const { enabled, loading, user, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (!enabled) return null;

  if (loading) {
    return (
      <span
        className="block size-11 animate-pulse rounded-full bg-panel"
        aria-label="Checking account"
      />
    );
  }

  if (!user) {
    return (
      <Link
        href="/sign-in"
        className="flex h-11 items-center rounded-full border border-line px-4 text-[13px] font-medium text-soft transition-colors hover:border-ink/25 hover:text-ink"
      >
        Sign in
      </Link>
    );
  }

  const email = user.email ?? "account";
  const initial = email.slice(0, 1).toUpperCase();

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`Account menu for ${email}`}
        className="flex size-11 items-center justify-center rounded-full bg-ink text-[13px] font-semibold text-canvas transition-colors hover:bg-accent hover:text-accent-contrast"
      >
        {initial}
      </button>

      {open ? (
        <div
          role="menu"
          aria-label="Account"
          className="absolute right-0 top-[calc(100%+8px)] z-50 w-64 rounded-card border border-line bg-canvas p-2 shadow-lift"
        >
          <div className="border-b border-line px-3 pb-3 pt-2">
            <p className="text-[13px] font-medium">Signed in</p>
            <p className="mt-0.5 truncate text-[13px] text-soft">{email}</p>
          </div>
          <div className="py-1">
            <Link
              href="/brand"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex h-11 items-center rounded-lg px-3 text-[13px] transition-colors hover:bg-panel"
            >
              Brand kit
            </Link>
            <Link
              href="/remixes"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex h-11 items-center rounded-lg px-3 text-[13px] transition-colors hover:bg-panel"
            >
              My remixes
            </Link>
            <Link
              href="/settings/tokens"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex h-11 items-center rounded-lg px-3 text-[13px] transition-colors hover:bg-panel"
            >
              API tokens
            </Link>
          </div>
          <div className="border-t border-line pt-1">
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                void signOut();
              }}
              className="flex h-11 w-full items-center rounded-lg px-3 text-left text-[13px] text-soft transition-colors hover:bg-panel hover:text-ink"
            >
              Sign out
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
