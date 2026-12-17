"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { browserSupabaseEnabled, getBrowserSupabase } from "@/lib/supabase-browser";

const inputClass =
  "h-12 w-full rounded-xl border border-line bg-canvas px-4 text-base text-ink outline-none transition-colors placeholder:text-soft/70 focus:border-accent sm:text-[15px]";

export function SignInScreen({ next = "/remixes" }: { next?: string }) {
  const { enabled, user, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function sendLink() {
    const supabase = getBrowserSupabase();
    if (!supabase || !email.trim()) return;
    setState("sending");
    setMessage("");

    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
      },
    });

    if (error) {
      setState("error");
      setMessage(error.message);
      return;
    }
    setState("sent");
  }

  if (!enabled) {
    return (
      <div className="mx-auto w-full max-w-[640px] px-5 py-16 sm:px-8 sm:py-24">
        <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-soft">
          Accounts
        </p>
        <h1 className="display mt-4 text-[34px] sm:text-[44px]">Local only, not synced.</h1>
        <p className="mt-4 text-[16px] leading-7 text-soft">
          This copy of Remix Studio has no Supabase settings. It saves brand kits and
          remixes in this browser. Add the two Supabase values to turn on accounts.
        </p>
        <div className="mt-6 rounded-card border border-line bg-raise p-5">
          <p className="text-[13px] font-medium">To turn on accounts</p>
          <ol className="mt-2 space-y-1.5 text-[13px] leading-6 text-soft">
            <li>1. Create a Supabase project.</li>
            <li>2. Run the SQL files in `supabase/migrations`.</li>
            <li>3. Add the project URL and anon key as environment variables.</li>
          </ol>
        </div>
        <Link
          href="/"
          className="mt-6 inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-canvas"
        >
          Back to the gallery
        </Link>
      </div>
    );
  }

  if (!loading && user) {
    return (
      <div className="mx-auto w-full max-w-[640px] px-5 py-16 sm:px-8 sm:py-24">
        <h1 className="display text-[34px] sm:text-[44px]">You are signed in.</h1>
        <p className="mt-3 text-[16px] leading-7 text-soft">{user.email}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link
            href="/remixes"
            className="flex h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-canvas"
          >
            My remixes
          </Link>
          <Link
            href="/"
            className="flex h-11 items-center rounded-full border border-line px-5 text-sm font-medium"
          >
            Gallery
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[640px] px-5 py-14 sm:px-8 sm:py-20">
      <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-soft">
        Sign in
      </p>
      <h1 className="display mt-4 text-[34px] sm:text-[46px]">
        One email. No password.
      </h1>
      <p className="mt-4 max-w-[48ch] text-[16px] leading-7 text-soft">
        We send you a sign-in link. Browsing stays open without an account; sign in
        only to save kits and remixes to the cloud.
      </p>

      {state === "sent" ? (
        <div className="mt-8 rounded-card border border-line bg-raise p-5">
          <p className="text-[15px] font-medium">Check your email.</p>
          <p className="mt-1.5 text-[13px] leading-6 text-soft">
            We sent a link to {email}. Open it on this device.
          </p>
          <button
            type="button"
            onClick={() => setState("idle")}
            className="mt-4 flex h-11 items-center rounded-full border border-line px-4 text-[13px] font-medium"
          >
            Use another email
          </button>
        </div>
      ) : (
        <form
          className="mt-8"
          onSubmit={(event) => {
            event.preventDefault();
            void sendLink();
          }}
        >
          <label htmlFor="sign-in-email" className="text-[13px] font-medium">
            Email
          </label>
          <input
            id="sign-in-email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className={`${inputClass} mt-2`}
          />
          {state === "error" ? (
            <p className="mt-2 text-[13px] text-accent">{message}</p>
          ) : null}
          <button
            type="submit"
            disabled={state === "sending"}
            className="mt-4 flex h-12 w-full items-center justify-center rounded-full bg-ink text-sm font-medium text-canvas transition-colors hover:bg-accent hover:text-accent-contrast disabled:opacity-60"
          >
            {state === "sending" ? "Sending…" : "Send sign-in link"}
          </button>
        </form>
      )}

      <p className="mt-6 text-[13px] leading-6 text-soft">
        Signed out? You can still study every template.{" "}
        <Link href="/" className="text-accent hover:underline">
          Back to the gallery
        </Link>
      </p>
    </div>
  );
}
