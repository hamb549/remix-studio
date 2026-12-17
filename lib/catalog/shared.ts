import type {
  MotionToken,
  SectionAsset,
  TemplateSection,
} from "@/lib/types";

export function img(url: string, alt: string): SectionAsset {
  return { kind: "image", url, alt };
}

export function bg(url: string, alt: string): SectionAsset {
  return { kind: "background", url, alt };
}

export function clip(url: string, alt: string): SectionAsset {
  return { kind: "video", url, alt };
}

export function logo(url: string, alt: string): SectionAsset {
  return { kind: "logo", url, alt };
}

export function icon(name: string): SectionAsset {
  return { kind: "icon", url: `/icons/${name}.svg`, alt: `${name} icon` };
}

export function motion(
  name: string,
  duration: number,
  delay: number,
  easing: string,
  note: string,
): MotionToken {
  return { name, duration, delay, easing, note };
}

type SectionInput = {
  id: string;
  name: string;
  order: number;
  purpose: string;
  copy: string;
  font: string;
  size: number;
  lineHeight: number;
  weight: number;
  position: string;
  beside: string;
  structure: string;
  assets: SectionAsset[];
  motions: MotionToken[];
  next: string;
};

/** Builds a section with the four typography fields flattened. */
export function sec(input: SectionInput): TemplateSection {
  return {
    id: input.id,
    name: input.name,
    order: input.order,
    purpose: input.purpose,
    copy: input.copy,
    typography: {
      fontFamily: input.font,
      fontWeight: input.weight,
      fontSize: input.size,
      lineHeight: input.lineHeight,
    },
    layout: {
      position: input.position,
      beside: input.beside,
      structure: input.structure,
    },
    assets: input.assets,
    motions: input.motions,
    transitionToNext: input.next,
  };
}

/** Standard easing curves the seed catalog references. */
export const EASE = {
  editorial: "cubic-bezier(0.16, 1, 0.3, 1)",
  swift: "cubic-bezier(0.4, 0, 0.2, 1)",
  linear: "linear",
  inOut: "cubic-bezier(0.65, 0, 0.35, 1)",
  spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
} as const;
