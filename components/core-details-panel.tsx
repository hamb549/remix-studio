import type { ReactNode } from "react";
import type { CoreDetails } from "@/lib/types";

function Group({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="rounded-card border border-line bg-raise p-5 sm:p-6">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-[15px] font-semibold tracking-[-0.01em]">{title}</h3>
        {hint ? <span className="text-[13px] text-soft">{hint}</span> : null}
      </div>
      <div className="mt-3 text-[13px] leading-6 text-soft">{children}</div>
    </section>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[112px_minmax(0,1fr)] gap-3 border-b border-line/70 py-2.5 first:pt-0 last:border-b-0 last:pb-0">
      <p className="text-soft">{label}</p>
      <div className="min-w-0 text-ink/90">{children}</div>
    </div>
  );
}

/**
 * Extra core details: brand voice, media plan, accessibility, SEO, parts,
 * responsive notes, libraries and rules. Rendered on every template page.
 */
export function CoreDetailsPanel({ core }: { core: CoreDetails }) {
  const originLabel =
    core.origin === "observed"
      ? "Read from the live page"
      : core.origin === "catalog"
        ? "Catalog listing and fit for the category"
        : "Sensible fit for this template";

  return (
    <div className="space-y-4">
      <Group title="Brand voice" hint={originLabel}>
        <Row label="Tone">{core.brandVoice.tone}</Row>
        <Row label="Personality">{core.brandVoice.personality.join(", ")}</Row>
        <Row label="Audience">{core.brandVoice.audience}</Row>
        <Row label="Promise">{core.brandVoice.promise}</Row>
      </Group>

      <Group title="Media plan">
        <Row label="Images">{core.mediaPlan.images}</Row>
        <Row label="Video">{core.mediaPlan.video}</Row>
        <Row label="Icons">{core.mediaPlan.icons}</Row>
        <Row label="Logo">{core.mediaPlan.logo}</Row>
      </Group>

      <Group title="Accessibility">
        <Row label="Contrast">{core.accessibility.contrast}</Row>
        <Row label="Keyboard">{core.accessibility.keyboard}</Row>
        <Row label="Reduced motion">{core.accessibility.reducedMotion}</Row>
        <Row label="Alt text">{core.accessibility.altText}</Row>
      </Group>

      <Group title="SEO">
        <Row label="Title tag">{core.seo.title}</Row>
        <Row label="Meta description">{core.seo.description}</Row>
        <Row label="Keywords">{core.seo.keywords.join(", ")}</Row>
      </Group>

      <Group title="Parts and responsive" hint={`${core.components.length} parts`}>
        <Row label="Components">
          <ul className="flex flex-wrap gap-1.5">
            {core.components.map((item) => (
              <li key={item} className="rounded-full border border-line px-2.5 py-0.5 text-[13px]">
                {item}
              </li>
            ))}
          </ul>
        </Row>
        <Row label="Responsive">
          <ul className="space-y-1">
            {core.responsive.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </Row>
      </Group>

      <Group title="Libraries and rules">
        <Row label="Libraries">{core.libraries.join(", ")}</Row>
        <Row label="Do not">
          <ul className="list-disc space-y-1 pl-4">
            {core.doNots.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </Row>
      </Group>
    </div>
  );
}
