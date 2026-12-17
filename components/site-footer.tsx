import { isSupabaseConfigured } from "@/lib/supabase";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-3 px-5 py-8 text-[13px] text-soft sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>Remix Studio — a personal study tool for real website design systems.</p>
        <p className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-accent"
          />
          {isSupabaseConfigured
            ? "Local and cloud data"
            : "Local only, not synced"}
        </p>
      </div>
    </footer>
  );
}
