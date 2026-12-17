"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/components/ui/toast";

type TokenRow = {
  id: string;
  name: string;
  token_prefix: string;
  created_at: string;
  last_used_at: string | null;
};

function formatDate(value: string | null): string {
  if (!value) return "never";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export function TokensScreen() {
  const { enabled, loading, user } = useAuth();
  const [tokens, setTokens] = useState<TokenRow[] | null>(null);
  const [name, setName] = useState("Laptop");
  const [creating, setCreating] = useState(false);
  const [fresh, setFresh] = useState<string | null>(null);
  const [error, setError] = useState("");
  const { toast } = useToast();

  const load = useCallback(async () => {
    const response = await fetch("/api/tokens");
    if (!response.ok) {
      setTokens([]);
      return;
    }
    const data = (await response.json()) as { tokens: TokenRow[] };
    setTokens(data.tokens ?? []);
  }, []);

  useEffect(() => {
    if (user) void load();
  }, [user, load]);

  async function createToken() {
    setCreating(true);
    setError("");
    const response = await fetch("/api/tokens", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name }),
    });
    const data = (await response.json()) as { token?: string; error?: string };
    setCreating(false);
    if (!response.ok || !data.token) {
      setError(data.error ?? "Could not create the token.");
      return;
    }
    setFresh(data.token);
    setTokens(null);
    await load();
    toast("Token created. Copy it now.");
  }

  async function revoke(id: string) {
    const response = await fetch(`/api/tokens?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (response.ok) {
      toast("Token revoked.");
      await load();
    } else {
      toast("Could not revoke that token.");
    }
  }

  async function copyToken() {
    if (!fresh) return;
    try {
      await navigator.clipboard.writeText(fresh);
      toast("Token copied.");
    } catch {
      toast("Copy failed. Select the token and copy it.");
    }
  }

  if (loading) {
    return (
      <div className="mx-auto w-full max-w-[760px] px-5 py-16 sm:px-8" aria-busy="true">
        <div className="h-4 w-28 animate-pulse rounded bg-panel" />
        <div className="mt-5 h-10 w-2/3 animate-pulse rounded-lg bg-panel" />
        <div className="mt-8 h-40 animate-pulse rounded-card bg-panel" />
      </div>
    );
  }

  if (!enabled) {
    return (
      <div className="mx-auto w-full max-w-[760px] px-5 py-14 sm:px-8 sm:py-20">
        <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-soft">
          API tokens
        </p>
        <h1 className="display mt-4 text-[34px] sm:text-[46px]">Local only, not synced.</h1>
        <p className="mt-4 max-w-[54ch] text-[16px] leading-7 text-soft">
          Tokens need a Supabase project. The MCP server still works over stdio
          without a token: it reads the catalog and keeps local writes on this
          machine.
        </p>
        <Link
          href="/"
          className="mt-6 flex h-11 w-fit items-center rounded-full bg-ink px-5 text-sm font-medium text-canvas"
        >
          Back to the gallery
        </Link>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto w-full max-w-[760px] px-5 py-14 sm:px-8 sm:py-20">
        <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-soft">
          API tokens
        </p>
        <h1 className="display mt-4 text-[34px] sm:text-[46px]">Sign in for tokens.</h1>
        <p className="mt-4 max-w-[54ch] text-[16px] leading-7 text-soft">
          A token belongs to your account. Sign in with an email link to create one.
        </p>
        <Link
          href="/sign-in?next=/settings/tokens"
          className="mt-6 flex h-11 w-fit items-center rounded-full bg-ink px-5 text-sm font-medium text-canvas"
        >
          Sign in
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[760px] px-5 py-10 sm:px-8 sm:py-14">
      <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-soft">
        API tokens
      </p>
      <h1 className="display mt-4 text-[34px] sm:text-[46px]">Tokens for the MCP server.</h1>
      <p className="mt-4 max-w-[56ch] text-[16px] leading-7 text-soft">
        A token lets an MCP client read your templates and write your remixes. The
        raw value shows once. We store only a hash.
      </p>

      <div className="mt-8 rounded-card border border-line bg-raise p-5">
        <label htmlFor="token-name" className="text-[13px] font-medium">
          Token name
        </label>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
          <input
            id="token-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Laptop"
            className="h-12 w-full rounded-xl border border-line bg-canvas px-4 text-base outline-none focus:border-accent sm:text-[15px]"
          />
          <button
            type="button"
            onClick={() => void createToken()}
            disabled={creating}
            className="flex h-12 shrink-0 items-center justify-center rounded-full bg-ink px-5 text-sm font-medium text-canvas transition-colors hover:bg-accent hover:text-accent-contrast disabled:opacity-60"
          >
            {creating ? "Creating…" : "Create token"}
          </button>
        </div>
        {error ? <p className="mt-2 text-[13px] text-accent">{error}</p> : null}

        {fresh ? (
          <div className="mt-4 rounded-xl border border-accent/40 bg-wash p-4">
            <p className="text-[13px] font-medium">Copy this token now. It will not show again.</p>
            <code className="mt-2 block break-all rounded-lg border border-line bg-canvas p-3 font-mono text-[13px] leading-6">
              {fresh}
            </code>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => void copyToken()}
                className="flex h-11 items-center rounded-full bg-ink px-4 text-[13px] font-medium text-canvas"
              >
                Copy token
              </button>
              <button
                type="button"
                onClick={() => setFresh(null)}
                className="flex h-11 items-center rounded-full border border-line bg-canvas px-4 text-[13px] font-medium"
              >
                I saved it
              </button>
            </div>
          </div>
        ) : null}
      </div>

      <div className="mt-8">
        <h2 className="text-[15px] font-semibold">Active tokens</h2>
        {tokens === null ? (
          <div className="mt-3 h-20 animate-pulse rounded-xl bg-panel" />
        ) : tokens.length === 0 ? (
          <p className="mt-2 text-[13px] leading-6 text-soft">No tokens yet.</p>
        ) : (
          <ul className="mt-3 space-y-2">
            {tokens.map((token) => (
              <li
                key={token.id}
                className="flex flex-col gap-3 rounded-xl border border-line bg-raise p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-medium">{token.name}</p>
                  <p className="mt-0.5 font-mono text-[13px] text-soft">{token.token_prefix}</p>
                  <p className="mt-1 text-[13px] text-soft">
                    Created {formatDate(token.created_at)} · last used {formatDate(token.last_used_at)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void revoke(token.id)}
                  className="flex h-11 shrink-0 items-center justify-center rounded-full border border-line px-4 text-[13px] font-medium text-soft transition-colors hover:text-ink"
                >
                  Revoke
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-8 rounded-card border border-line p-5">
        <h2 className="text-[15px] font-semibold">Add it to your MCP client</h2>
        <p className="mt-1.5 text-[13px] leading-6 text-soft">
          Use the HTTP server with the token, or run the stdio server locally. Both
          are documented in `mcp/README.md`.
        </p>
        <pre className="mt-3 overflow-x-auto rounded-lg border border-line bg-raise p-3 font-mono text-[13px] leading-6">
{`{
  "mcpServers": {
    "remix-studio": {
      "url": "${typeof window !== "undefined" ? window.location.origin : "https://your-app"}/api/mcp",
      "headers": { "Authorization": "Bearer YOUR_TOKEN" }
    }
  }
}`}
        </pre>
      </div>
    </div>
  );
}
