export const PROMPT_CATEGORIES = [
  "Hero",
  "Landing page",
  "Features",
  "Pricing",
  "CTA",
  "Footer",
  "SaaS",
  "AI product",
  "Agency",
  "Portfolio",
  "3D / Interactive",
  "E-commerce",
  "Fintech",
  "Travel",
  "Fashion",
  "Dashboard",
  "Editorial",
  "Motion",
] as const;

export type PromptCategory = (typeof PROMPT_CATEGORIES)[number];

export type PromptSpec = {
  id: string;
  name: string;
  category: PromptCategory;
  summary: string;
  tags: string[];
  /** Every prompt in the library is free to copy. */
  free: boolean;
  prompt: string;
};

export function definePrompt(spec: PromptSpec): PromptSpec {
  return spec;
}
