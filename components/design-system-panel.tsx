import type { ReactNode } from "react";
import type { DesignSystem } from "@/lib/types";

function Panel({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-card border border-line bg-raise p-5 sm:p-6">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-[15px] font-semibold tracking-[-0.01em]">{title}</h3>
        {hint ? <span className="text-[13px] text-soft">{hint}</span> : null}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Row({ children }: { children: ReactNode }) {
  return (
    <li className="border-b border-line/70 py-2.5 first:pt-0 last:border-b-0 last:pb-0">
      {children}
    </li>
  );
}

export function DesignSystemPanel({ design }: { design: DesignSystem }) {
  const maxSpacing = Math.max(...design.spacing.map((step) => step.px), 1);

  return (
    <div className="space-y-4">
      <Panel title="Colour" hint={`${design.colors.length} tokens`}>
        <ul>
          {design.colors.map((color) => (
            <Row key={color.name}>
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="size-9 shrink-0 rounded-lg border border-black/10 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
                  style={{ backgroundColor: color.hex }}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-medium">{color.name}</p>
                  <p className="truncate text-[13px] text-soft">{color.role}</p>
                </div>
                <code className="shrink-0 font-mono text-[13px] uppercase text-soft">
                  {color.hex}
                </code>
              </div>
            </Row>
          ))}
        </ul>
      </Panel>

      <Panel title="Fonts" hint={`${design.fonts.length} families`}>
        <ul className="space-y-4">
          {design.fonts.map((font) => (
            <li
              key={font.family}
              className="border-b border-line/70 pb-4 last:border-b-0 last:pb-0"
            >
              <p className="text-[22px] leading-7 tracking-[-0.02em]">{font.family}</p>
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                {font.weights.map((weight) => (
                  <span
                    key={weight}
                    className="rounded-full border border-line px-2 py-0.5 font-mono text-[13px] text-soft"
                  >
                    {weight}
                  </span>
                ))}
                <span className="text-[13px] text-soft">· {font.role}</span>
              </div>
              <p className="mt-2 text-[13px] leading-5 text-soft">{font.usage}</p>
              <p className="mt-1 text-[13px] text-soft/80">{font.source}</p>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel title="Type scale" hint="px / line height">
        <ul>
          {design.typeScale.map((step) => (
            <Row key={step.level}>
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[13px] font-medium">{step.level}</p>
                  <p className="mt-0.5 truncate text-[13px] text-soft">
                    {step.fontFamily} {step.fontWeight} · {step.usage}
                  </p>
                </div>
                <code className="shrink-0 rounded-md bg-panel px-2 py-1 font-mono text-[13px] text-soft">
                  {step.size}/{step.lineHeight}
                </code>
              </div>
              <p className="mt-1 font-mono text-[13px] text-soft/80">
                tracking {step.letterSpacing}px
              </p>
            </Row>
          ))}
        </ul>
      </Panel>

      <Panel title="Spacing" hint={`base ${design.spacing[0]?.px ?? 4}px`}>
        <ul className="space-y-2.5">
          {design.spacing.map((step) => (
            <li key={step.token} className="flex items-center gap-3">
              <code className="w-6 shrink-0 font-mono text-[13px] text-soft">
                {step.token}
              </code>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-panel">
                <div
                  className="h-full rounded-full bg-accent/70"
                  style={{ width: `${Math.max((step.px / maxSpacing) * 100, 3)}%` }}
                />
              </div>
              <code className="w-10 shrink-0 text-right font-mono text-[13px] text-soft">
                {step.px}
              </code>
              <span className="hidden w-[45%] shrink-0 truncate text-[13px] text-soft/80 sm:block">
                {step.usage}
              </span>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel title="Radius">
        <div className="flex flex-wrap gap-5">
          {design.radii.map((radius) => (
            <div key={radius.token} className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="size-10 border border-line bg-panel"
                style={{ borderRadius: Math.min(radius.px, 40) }}
              />
              <div>
                <p className="font-mono text-[13px]">{radius.token}</p>
                <p className="text-[13px] text-soft">{radius.px}px</p>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="Buttons" hint="live samples">
        <ul className="space-y-4">
          {design.buttons.map((button) => (
            <li key={button.name} className="border-b border-line/70 pb-4 last:border-b-0 last:pb-0">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="inline-flex items-center justify-center font-medium"
                  style={{
                    backgroundColor: button.background,
                    color: button.text,
                    border: button.border,
                    padding: button.padding,
                    fontSize: button.fontSize,
                    borderRadius: button.radius,
                  }}
                >
                  {button.name}
                </span>
                <code className="font-mono text-[13px] text-soft">
                  {button.padding} · {button.fontSize}px · r{button.radius}
                </code>
              </div>
              <p className="mt-2 text-[13px] text-soft">
                Hover: {button.hover}
              </p>
              {button.border !== "none" ? (
                <p className="mt-0.5 font-mono text-[13px] text-soft/80">
                  {button.border}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </Panel>

      <Panel title="Breakpoints">
        <ul>
          {design.breakpoints.map((breakpoint) => (
            <Row key={breakpoint.name}>
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-[13px] font-medium">{breakpoint.name}</p>
                <code className="font-mono text-[13px] text-soft">{breakpoint.px}px</code>
              </div>
              <p className="mt-0.5 text-[13px] leading-5 text-soft">{breakpoint.note}</p>
            </Row>
          ))}
        </ul>
      </Panel>
    </div>
  );
}
