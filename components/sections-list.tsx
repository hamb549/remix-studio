import type { ReactNode } from "react";
import type { TemplateSection } from "@/lib/types";

function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-soft">
        {label}
      </p>
      <div className="mt-1.5 text-[13px] leading-6 text-ink/90">{children}</div>
    </div>
  );
}

function ms(value: number): string {
  return value === 0 ? "instant" : `${value}ms`;
}

export function SectionsList({ sections }: { sections: TemplateSection[] }) {
  return (
    <div className="overflow-hidden rounded-card border border-line bg-raise">
      {sections.map((section) => (
        <details
          key={section.id}
          className="group border-b border-line last:border-b-0 open:bg-canvas/40"
        >
          <summary className="flex cursor-pointer items-start gap-4 px-5 py-5 transition-colors hover:bg-panel/60 sm:px-6">
            <span className="mt-0.5 w-6 shrink-0 font-mono text-[13px] tabular-nums text-soft">
              {String(section.order).padStart(2, "0")}
            </span>
            <div className="min-w-0 flex-1">
              <h4 className="text-[15px] font-medium tracking-[-0.01em]">
                {section.name}
              </h4>
              <p className="mt-1 text-[13px] leading-6 text-soft">{section.purpose}</p>
            </div>
            <span className="hidden shrink-0 pt-1 font-mono text-[13px] text-soft sm:block">
              {section.typography.fontFamily} {section.typography.fontSize}px
            </span>
            <svg
              aria-hidden="true"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              className="mt-1.5 shrink-0 text-soft transition-transform duration-300 group-open:rotate-45"
            >
              <path
                d="M12 5v14M5 12h14"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </summary>

          <div className="grid gap-x-8 gap-y-5 px-5 pb-7 sm:pl-15 sm:pr-6 lg:grid-cols-2">
            <Field label="Copy on the page" className="lg:col-span-2">
              <blockquote className="rounded-lg border-l-2 border-accent/60 bg-panel/70 px-4 py-3 text-[13px] leading-6">
                {section.copy}
              </blockquote>
            </Field>

            <Field label="Typography">
              <p>
                {section.typography.fontFamily}{" "}
                <span className="text-soft">· weight {section.typography.fontWeight}</span>
              </p>
              <p className="font-mono text-[13px] text-soft">
                {section.typography.fontSize}px / {section.typography.lineHeight}px
              </p>
            </Field>

            <Field label="Layout">
              <p>{section.layout.position}</p>
              <p className="text-soft">Beside: {section.layout.beside}</p>
              <p className="mt-1 text-[13px] leading-5 text-soft">
                {section.layout.structure}
              </p>
            </Field>

            <Field label={`Assets (${section.assets.length})`}>
              {section.assets.length > 0 ? (
                <ul className="space-y-1.5">
                  {section.assets.map((asset, index) => (
                    <li key={`${asset.url}-${index}`} className="flex flex-wrap items-baseline gap-x-2">
                      <span className="rounded border border-line px-1.5 py-0.5 font-mono text-[13px] uppercase tracking-wide text-soft">
                        {asset.kind}
                      </span>
                      <span className="min-w-0 text-[13px]">{asset.alt}</span>
                      <a
                        href={asset.url}
                        target="_blank"
                        rel="noreferrer"
                        className="break-all font-mono text-[13px] text-accent hover:underline"
                      >
                        {asset.url}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-soft">No assets.</p>
              )}
            </Field>

            <Field label={`Motion (${section.motions.length})`}>
              {section.motions.length > 0 ? (
                <ul className="space-y-2">
                  {section.motions.map((motion) => (
                    <li key={motion.name} className="text-[13px] leading-5">
                      <div className="flex flex-wrap items-baseline gap-x-2">
                        <span className="font-medium">{motion.name}</span>
                        <code className="font-mono text-[13px] text-soft">
                          {ms(motion.duration)} · delay {ms(motion.delay)}
                        </code>
                      </div>
                      <p className="text-soft">{motion.note}</p>
                      <code className="font-mono text-[13px] text-soft/80">
                        {motion.easing}
                      </code>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-soft">No motion.</p>
              )}
            </Field>

            <Field label="Transition to the next section" className="lg:col-span-2">
              <p className="text-soft">{section.transitionToNext}</p>
            </Field>
          </div>
        </details>
      ))}
    </div>
  );
}
