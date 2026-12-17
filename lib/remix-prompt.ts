import type { Template } from "@/lib/types";

export type BrandOverrides = {
  name?: string;
  description?: string;
  audience?: string;
  accent?: string;
  headingFont?: string;
  bodyFont?: string;
  cta?: string;
  email?: string;
  location?: string;
  assets?: string;
};

function brandValues(overrides: BrandOverrides) {
  return {
    name: overrides.name?.trim() || "[YOUR BRAND NAME]",
    oneLine: overrides.description?.trim() || "[WHAT YOUR BUSINESS DOES, IN ONE LINE]",
    audience: overrides.audience?.trim() || "[WHO IT IS FOR]",
    accent: overrides.accent?.trim() || "[YOUR ACCENT HEX]",
    display: overrides.headingFont?.trim() || "[YOUR DISPLAY FONT]",
    body: overrides.bodyFont?.trim() || "[YOUR BODY FONT]",
    cta: overrides.cta?.trim() || "[YOUR MAIN CALL TO ACTION]",
    email: overrides.email?.trim() || "[YOUR CONTACT EMAIL]",
    location: overrides.location?.trim() || "[YOUR CITY / ADDRESS]",
    assets: overrides.assets?.trim() || "[YOUR PHOTOS AND VIDEO, OR KEEP THE PLACEHOLDER FILES]",
  };
}

function ms(value: number): string {
  return value === 0 ? "0ms (instant)" : `${value}ms`;
}

function px(value: number): string {
  return `${value}px`;
}

/**
 * Builds the remix prompt from the extracted template data. Nothing here is
 * hardcoded copy from a specific site: every line comes from the record.
 * Brand overrides fill the placeholders without changing the structure.
 */
export function buildRemixPrompt(
  template: Template,
  overrides: BrandOverrides = {},
): string {
  const { design } = template;
  const brand = brandValues(overrides);
  const lines: string[] = [];

  lines.push(
    `Rebuild the website "${template.name}" (${template.url}) as a new site for my brand, keeping its design system and motion but replacing all content.`,
    "",
  );

  lines.push(
    "## WHAT THE ORIGINAL SITE IS",
    `- Category: ${template.category}`,
    `- One-line idea: ${template.tagline}`,
    `- Summary: ${template.description}`,
    `- Captured: ${template.capturedAt.slice(0, 10)}`,
    "",
  );

  lines.push(
    "## MY BRAND (FILL THESE IN)",
    `- Brand name: ${brand.name}`,
    `- What we do: ${brand.oneLine}`,
    `- Audience: ${brand.audience}`,
    `- Accent colour: ${brand.accent} (use in place of the original accent)`,
    `- Display font: ${brand.display}`,
    `- Body font: ${brand.body}`,
    `- Main call to action: ${brand.cta}`,
    `- Contact email: ${brand.email}`,
    `- Location: ${brand.location}`,
    `- Imagery: ${brand.assets}`,
    "",
  );

  lines.push(
    "## DESIGN TOKENS",
    "### Colour",
    ...design.colors.map((c) => `- ${c.name} ${c.hex} — ${c.role}`),
    "",
    "### Fonts",
    ...design.fonts.map(
      (f) =>
        `- ${f.family}, weights ${f.weights.join("/")} — ${f.role}. Usage: ${f.usage}. Source: ${f.source}.`,
    ),
    "",
    "### Type scale (exact)",
    ...design.typeScale.map(
      (t) =>
        `- ${t.level}: ${t.fontFamily} ${t.fontWeight}, ${px(t.size)} / ${px(t.lineHeight)} line height, letter spacing ${px(t.letterSpacing)}. ${t.usage}.`,
    ),
    "",
    "### Spacing scale",
    ...design.spacing.map((s) => `- ${s.token}: ${px(s.px)} — ${s.usage}`),
    "",
    "### Radii",
    ...design.radii.map((r) => `- ${r.token}: ${px(r.px)} — ${r.usage}`),
    "",
    "### Buttons",
    ...design.buttons.map(
      (b) =>
        `- ${b.name}: background ${b.background}, text ${b.text}, border ${b.border}, padding ${b.padding}, font size ${px(b.fontSize)}, radius ${px(b.radius)}. Hover: ${b.hover}.`,
    ),
    "",
    "### Breakpoints",
    ...design.breakpoints.map((b) => `- ${b.name}: ${px(b.px)} — ${b.note}`),
    "",
  );

  lines.push(
    `## PAGE STRUCTURE (${template.sections.length} sections, top to bottom)`,
  );

  for (const section of template.sections) {
    lines.push(
      "",
      `### ${String(section.order).padStart(2, "0")} — ${section.name}`,
      `Purpose: ${section.purpose}`,
      `Copy to replace: "${section.copy}"`,
      `Type: ${section.typography.fontFamily}, ${px(section.typography.fontSize)} / ${px(section.typography.lineHeight)}, weight ${section.typography.fontWeight}.`,
      `Layout: ${section.layout.position}. Beside it: ${section.layout.beside}. Structure: ${section.layout.structure}.`,
    );

    if (section.assets.length > 0) {
      lines.push("Assets:");
      for (const asset of section.assets) {
        lines.push(`- ${asset.kind}: ${asset.url} (${asset.alt})`);
      }
    }

    if (section.motions.length > 0) {
      lines.push("Motion:");
      for (const m of section.motions) {
        lines.push(
          `- ${m.name}: duration ${ms(m.duration)}, delay ${ms(m.delay)}, easing ${m.easing}. ${m.note}.`,
        );
      }
    } else {
      lines.push("Motion: none in this section.");
    }

    lines.push(`Transition into the next section: ${section.transitionToNext}`);
  }

  lines.push(
    "",
    "## BUILD RULES",
    `- Stack to match: ${template.stack.framework}, ${template.stack.styling}, animation with ${template.stack.animation}, content from ${template.stack.cms}, fonts via ${template.stack.fontSource}, hosted on ${template.stack.hosting}.`,
    "- Keep the section order and the layout split of each section. Do not add sections.",
    "- Keep every font size, line height, colour, padding and radius exactly as given. If my brand type needs a different size, scale the whole type scale by the same ratio.",
    "- Keep the motion durations, delays and easing curves. Respect prefers-reduced-motion by removing all transforms and keeping content visible.",
    "- Replace the original accent colour with my accent colour, and the original display and body fonts with mine. Keep the neutral surfaces, hairlines and spacing.",
    "- Replace every string of copy with my brand's copy of similar length. Keep the same tone and line count.",
    "- Replace every asset path with my own asset. Keep the same aspect ratio and crop.",
    "- Build mobile first: one column under 640px, then follow the breakpoints above.",
    "- Use semantic HTML, real headings, alt text on every image, and visible focus states.",
    "- No animation library beyond CSS transitions or the animation tool listed above. Lazy load images and video posters.",
    "",
    "## WHAT TO RETURN",
    "Return the complete source for the page: the page component, any section components, the style tokens, and a short list of assets I must supply. Do not summarise. Write the code.",
  );

  return lines.join("\n");
}
