import type { ReactNode } from "react";

export function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "accent" | "solid";
}) {
  const tones = {
    neutral: "border-line bg-canvas/85 text-soft backdrop-blur-sm",
    accent: "border-transparent bg-wash text-accent",
    solid: "border-transparent bg-ink text-canvas",
  } as const;

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[13px] font-medium leading-none ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
