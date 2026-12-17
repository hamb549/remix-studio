import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { DesignSystemPanel } from "@/components/design-system-panel";
import { ScenePreview } from "@/components/scene-preview";
import { LiveSitePreview } from "@/components/live-site-preview";
import { CoreDetailsPanel } from "@/components/core-details-panel";
import { SectionsList } from "@/components/sections-list";
import { RemixLauncher } from "@/components/remix/remix-launcher";
import { getTemplateBySlug, getTemplateSlugs } from "@/lib/data";

export const revalidate = 3600;

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  const slugs = await getTemplateSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const template = await getTemplateBySlug(slug);
  if (!template) return { title: "Template not found" };
  return {
    title: `${template.name} — ${template.category} design system`,
    description: template.tagline,
  };
}

function hostname(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default async function TemplatePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const template = await getTemplateBySlug(slug);
  if (!template) notFound();

  const isDesigned = template.kind === "designed";
  const isCatalog = template.kind === "catalog";
  const badgeLabel = isCatalog
    ? "Motionsites listing"
    : template.kind === "live"
      ? "Live capture"
      : isDesigned
        ? "Original template"
        : "Sample study";
  const stackRows: Array<[string, string]> = [
    ["Framework", template.stack.framework],
    ["Styling", template.stack.styling],
    ["Animation", template.stack.animation],
    ["CMS", template.stack.cms],
    ["Font source", template.stack.fontSource],
    ["Hosting", template.stack.hosting],
  ];

  return (
    <main id="main" className="mx-auto w-full max-w-[1400px] px-5 pt-8 sm:px-8 sm:pt-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-soft transition-colors hover:text-ink"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M19 12H5m6-6-6 6 6 6"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        All templates
      </Link>

      <header className="mt-6 border-b border-line pb-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge tone="accent">{template.category}</Badge>
          <Badge>{badgeLabel}</Badge>
          <span className="text-[13px] text-soft">
            {template.sections.length} sections studied
          </span>
        </div>
        <h1 className="display mt-4 text-[38px] sm:text-[52px]">{template.name}</h1>
        <p className="mt-3 max-w-[62ch] text-[17px] leading-7 text-soft">
          {template.tagline}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <RemixLauncher template={template} />
          <Link
            href="/brand"
            className="flex h-12 items-center rounded-full border border-line px-5 text-sm font-medium transition-colors hover:border-ink/25"
          >
            Your brand kit
          </Link>
        </div>
      </header>

      <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-10 xl:gap-14">
        {/* Left pane: live preview, site info, stack */}
        <div className="min-w-0 space-y-4 lg:sticky lg:top-24">
          <div className="overflow-hidden rounded-card border border-line bg-panel shadow-soft">
            {isCatalog && template.previewUrl ? (
              <LiveSitePreview
                previewUrl={template.previewUrl}
                poster={template.poster}
                title={template.name}
              />
            ) : isDesigned && template.sceneId ? (
              <div className="aspect-[16/10] w-full">
                <ScenePreview sceneId={template.sceneId} title={template.name} />
              </div>
            ) : (
              <video
                controls
                loop
                muted
                playsInline
                poster={template.poster}
                preload="metadata"
                width={960}
                height={600}
                className="aspect-[16/10] w-full object-cover"
              >
                <source src={template.videoMaster ?? template.video} type="video/mp4" />
                Your browser cannot play this video. The poster image stays visible.
              </video>
            )}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-raise px-4 py-3">
              <span className="text-[13px] text-soft">
                {badgeLabel} · {formatDate(template.capturedAt)}
              </span>
              {isDesigned ? (
                <span className="text-[13px] text-soft">Live CSS preview · plays in view</span>
              ) : isCatalog && template.previewUrl ? (
                <a
                  href={template.previewUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 text-[13px] font-medium text-accent hover:underline"
                >
                  Open full live preview
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M7 17 17 7M9 7h8v8"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              ) : (
                <a
                  href={template.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 text-[13px] font-medium text-accent hover:underline"
                >
                  {hostname(template.url)}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M7 17 17 7M9 7h8v8"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              )}
            </div>
          </div>

          <section className="rounded-card border border-line bg-raise p-5 sm:p-6">
            <h2 className="text-[15px] font-semibold tracking-[-0.01em]">
              {isDesigned || isCatalog ? "About this template" : "About this site"}
            </h2>
            <p className="mt-2 text-[14px] leading-7 text-soft">
              {template.description}
            </p>
            {template.credit ? (
              isDesigned || isCatalog ? (
                <p className="mt-3 text-[13px] leading-6 text-soft/80">
                  {template.credit}
                </p>
              ) : (
                <p className="mt-3 text-[13px] leading-6 text-soft/80">
                  {template.credit}{" "}
                  <a
                    href={template.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-accent hover:underline"
                  >
                    Visit the original
                  </a>
                  {template.fullPage ? (
                    <>{" · "}<a href={template.fullPage} target="_blank" rel="noreferrer noopener" className="text-accent hover:underline">Full-page capture</a></>
                  ) : null}
                </p>
              )
            ) : null}
            <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[13px]">
              <div className="flex gap-1.5">
                <dt className="text-soft">Category</dt>
                <dd className="font-medium">{template.category}</dd>
              </div>
              <div className="flex gap-1.5">
                <dt className="text-soft">{isDesigned ? "Added" : "Captured"}</dt>
                <dd className="font-medium">{formatDate(template.capturedAt)}</dd>
              </div>
              <div className="flex gap-1.5">
                <dt className="text-soft">Sections</dt>
                <dd className="font-medium">{template.sections.length}</dd>
              </div>
            </dl>
          </section>

          <section className="rounded-card border border-line bg-raise p-5 sm:p-6">
            <h2 className="text-[15px] font-semibold tracking-[-0.01em]">Stack</h2>
            <dl className="mt-3">
              {stackRows.map(([label, value]) => (
                <div
                  key={label}
                  className="grid grid-cols-[110px_minmax(0,1fr)] gap-3 border-b border-line/70 py-2.5 last:border-b-0 last:pb-0"
                >
                  <dt className="text-[13px] text-soft">{label}</dt>
                  <dd className="text-[13px]">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        {/* Right pane: design system */}
        <div className="min-w-0">
          <div className="mb-4 flex items-baseline justify-between gap-3">
            <h2 className="text-[17px] font-semibold tracking-[-0.015em]">
              Design system
            </h2>
            <span className="text-[13px] text-soft">Extracted tokens</span>
          </div>
          <DesignSystemPanel design={template.design} />
          {template.core ? (
            <div className="mt-8">
              <div className="mb-4 flex items-baseline justify-between gap-3">
                <h2 className="text-[17px] font-semibold tracking-[-0.015em]">Core details</h2>
                <span className="text-[13px] text-soft">Voice, media, access, SEO</span>
              </div>
              <CoreDetailsPanel core={template.core} />
            </div>
          ) : null}
        </div>
      </div>

      <section className="mt-14" aria-labelledby="sections-heading">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
          <h2
            id="sections-heading"
            className="text-[17px] font-semibold tracking-[-0.015em]"
          >
            Sections
          </h2>
          <p className="text-[13px] text-soft">
            Open a row for copy, assets, motion and the transition into the next section.
          </p>
        </div>
        <SectionsList sections={template.sections} />
      </section>

      <p className="mt-8 max-w-[70ch] text-[13px] leading-6 text-soft">
        {template.kind === "live"
          ? "Colours, fonts, sizes, sections and motion were read from the live page by the extractor, then saved with the original asset URLs. Images and copy stay the property of the site owner. The preview video and poster were recorded by this project."
          : isCatalog
            ? "This template comes from the motionsites.ai catalog. The preview media and live preview are served by motionsites.ai only when they scroll into view. Core details are a sensible fit for the category, not copied prompt text."
            : isDesigned
            ? "This is an original Remix Studio template. Its colours, fonts, sizes, sections, copy blocks and motion are stored in the repo and power both the live preview and the remix flow."
            : "This is a hand-written sample, kept for variety and to show the data shape. It is not a live capture."}
      </p>
    </main>
  );
}
