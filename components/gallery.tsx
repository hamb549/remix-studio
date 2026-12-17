"use client";

import { useEffect, useMemo, useState } from "react";
import { TemplateCard } from "@/components/template-card";
import type { TemplateSummary } from "@/lib/data";
import type { Category } from "@/lib/types";

type CategoryOption = Category | "All";

/** Cards shown per step: keeps the DOM and memory small with a large catalog. */
const PAGE_SIZE = 24;

export function Gallery({
  templates,
  categories,
}: {
  templates: TemplateSummary[];
  categories: readonly Category[];
}) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<CategoryOption>("All");
  const [visible, setVisible] = useState(PAGE_SIZE);

  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [query, active]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return templates.filter((template) => {
      const matchesCategory = active === "All" || template.category === active;
      if (!matchesCategory) return false;
      if (!needle) return true;
      return [
        template.name,
        template.category,
        template.tagline,
        template.framework,
      ]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });
  }, [templates, query, active]);

  const showReset = query !== "" || active !== "All";

  function reset() {
    setQuery("");
    setActive("All");
  }

  return (
    <>
      <div className="sticky top-16 z-30 border-y border-line bg-canvas/90 backdrop-blur-xl">
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
          <div className="flex flex-col gap-3 py-3 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
            <div className="relative w-full lg:max-w-xs">
              <label htmlFor="template-search" className="sr-only">
                Search templates
              </label>
              <svg
                aria-hidden="true"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-soft"
              >
                <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.7" />
                <path
                  d="m16 16 4 4"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
              <input
                id="template-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search templates, stacks, categories"
                className="h-10 w-full rounded-full border border-line bg-raise pl-10 pr-10 text-sm text-ink outline-none transition-colors placeholder:text-soft/80 focus:border-accent"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-0 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full text-soft transition-colors hover:bg-panel hover:text-ink"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="m6 6 12 12M18 6 6 18"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              ) : null}
            </div>

            <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0 lg:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <div
                className="flex w-max items-center gap-1.5 lg:w-auto lg:flex-wrap"
                role="group"
                aria-label="Filter by category"
              >
                {(["All", ...categories] as CategoryOption[]).map((category) => {
                  const isActive = active === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActive(category)}
                      className={`h-11 whitespace-nowrap rounded-full border px-3.5 text-[13px] font-medium transition-colors ${
                        isActive
                          ? "border-transparent bg-ink text-canvas"
                          : "border-line text-soft hover:border-ink/20 hover:text-ink"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <section
        aria-labelledby="gallery-heading"
        className="mx-auto w-full max-w-[1400px] px-5 pt-8 sm:px-8 sm:pt-10"
      >
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="gallery-heading" className="sr-only">
            Template gallery
          </h2>
          <p aria-live="polite" className="text-[13px] text-soft">
            {filtered.length} {filtered.length === 1 ? "template" : "templates"}
            {active !== "All" ? ` in ${active}` : ""}
            {query ? ` matching “${query.trim()}”` : ""}
          </p>
          {showReset ? (
            <button
              type="button"
              onClick={reset}
              className="inline-flex h-11 items-center text-[13px] font-medium text-accent transition-opacity hover:opacity-70"
            >
              Reset
            </button>
          ) : null}
        </div>

        {filtered.length > 0 ? (
          <>
            <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.slice(0, visible).map((template) => (
                <li key={template.slug}>
                  <TemplateCard template={template} />
                </li>
              ))}
            </ul>
            {visible < filtered.length ? (
              <div className="mt-10 flex flex-col items-center gap-2">
                <button
                  type="button"
                  onClick={() => setVisible((count) => count + PAGE_SIZE)}
                  className="inline-flex h-12 items-center rounded-full border border-line bg-raise px-6 text-sm font-medium transition-colors hover:border-ink/25"
                >
                  Show {Math.min(PAGE_SIZE, filtered.length - visible)} more
                </button>
                <p className="text-[13px] text-soft">
                  {visible} of {filtered.length} shown
                </p>
              </div>
            ) : null}
          </>
        ) : (
          <div className="mt-10 rounded-card border border-line bg-raise px-6 py-16 text-center">
            <p className="text-[17px] font-medium">No templates match that.</p>
            <p className="mt-2 text-sm text-soft">
              Try another word, or clear the filters to see all {templates.length}.
            </p>
            <button
              type="button"
              onClick={reset}
                              className="mt-5 inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-canvas transition-colors hover:bg-accent hover:text-accent-contrast"
            >
              Show all templates
            </button>
          </div>
        )}
      </section>
    </>
  );
}
