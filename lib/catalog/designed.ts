import type {
  Breakpoint,
  ButtonStyle,
  Category,
  ColorToken,
  DesignSystem,
  FontToken,
  MotionToken,
  RadiusStep,
  SectionTypography,
  SpacingStep,
  StackInfo,
  Template,
  TemplateSection,
  TypeScaleStep,
} from "@/lib/types";
import { GROUP_A } from "@/lib/prompt-library/group-a";
import { GROUP_B } from "@/lib/prompt-library/group-b";
import { GROUP_C } from "@/lib/prompt-library/group-c";
import type { PromptSpec } from "@/lib/prompt-library/types";

/* -------------------------------------------------------------------------- */
/* Easy names and clean categories                                            */
/* -------------------------------------------------------------------------- */

type Meta = {
  id: string;
  name: string;
  slug: string;
  category: Category;
  expansion?: string;
};

const META: Meta[] = [
  {
    id: "tidal-title",
    name: "Tidal",
    slug: "tidal",
    category: "Portfolio",
    expansion:
      "This full-page template expands the hero into a complete coastal architecture studio site: sticky nav, hero, fact strip, selected work, practice, journal and contact footer.",
  },
  {
    id: "lantern-hero",
    name: "Lantern",
    slug: "lantern",
    category: "Restaurant",
    expansion:
      "This full-page template expands the hero into a complete late-night bakery site: notice bar, header, hero, tonight's menu, story, find us and footer.",
  },
  {
    id: "sundial-studio",
    name: "Sundial",
    slug: "sundial",
    category: "Motion",
  },
  {
    id: "moss-mercury",
    name: "Moss",
    slug: "moss",
    category: "E-commerce",
  },
  {
    id: "signal-garden",
    name: "Signal",
    slug: "signal",
    category: "SaaS",
    expansion:
      "This full-page template expands the features section into a complete analytics product site: nav, features header, six-card bento grid, tab strip, proof band, closing CTA and footer.",
  },
  {
    id: "three-lanterns",
    name: "Trio",
    slug: "trio",
    category: "SaaS",
    expansion:
      "This full-page template expands the pricing section into a complete product site: nav, pricing header, plan grid, comparison strip, FAQ, closing CTA and footer.",
  },
  {
    id: "afterglow-cta",
    name: "Afterglow",
    slug: "afterglow",
    category: "Agency",
    expansion:
      "This full-page template expands the closing call to action into a complete studio site: nav, afterglow hero, services, proof, studio note, contact panel and footer.",
  },
  {
    id: "constellation-footer",
    name: "Orbit",
    slug: "orbit",
    category: "Motion",
    expansion:
      "This full-page template expands the footer into a complete motion studio site: nav, constellation hero with the giant wordmark, services, selected work, studio note and footer.",
  },
  {
    id: "northstar-console",
    name: "Northstar",
    slug: "northstar",
    category: "SaaS",
  },
  {
    id: "murmur-ai",
    name: "Murmur",
    slug: "murmur",
    category: "SaaS",
  },
  {
    id: "quillstack-ai",
    name: "Quill",
    slug: "quill",
    category: "SaaS",
  },
  {
    id: "paper-tiger",
    name: "Tiger",
    slug: "tiger",
    category: "Agency",
  },
  {
    id: "noor-farouk",
    name: "Noor",
    slug: "noor",
    category: "Portfolio",
  },
  {
    id: "orbital-folio",
    name: "Orbital",
    slug: "orbital",
    category: "Portfolio",
  },
  {
    id: "glass-orchard",
    name: "Orchard",
    slug: "orchard",
    category: "3D & Cinematic",
  },
  {
    id: "kernel-playground",
    name: "Kernel",
    slug: "kernel",
    category: "3D & Cinematic",
  },
  {
    id: "ritual-supply",
    name: "Ritual",
    slug: "ritual",
    category: "E-commerce",
  },
  {
    id: "clearwater-money",
    name: "Clearwater",
    slug: "clearwater",
    category: "Fintech",
  },
  {
    id: "wayline-travel",
    name: "Wayline",
    slug: "wayline",
    category: "Travel",
  },
  {
    id: "maison-rive",
    name: "Maison",
    slug: "maison",
    category: "Fashion",
  },
  {
    id: "pulseboard",
    name: "Pulse",
    slug: "pulse",
    category: "SaaS",
  },
  {
    id: "field-notes-quarterly",
    name: "Field Notes",
    slug: "field-notes",
    category: "Editorial",
  },
  {
    id: "velocity-titles",
    name: "Velocity",
    slug: "velocity",
    category: "Motion",
  },
  {
    id: "loop-parade",
    name: "Loop",
    slug: "loop",
    category: "Motion",
  },
  {
    id: "beacon-ops",
    name: "Beacon",
    slug: "beacon",
    category: "SaaS",
  },
  {
    id: "atelier-loom",
    name: "Loom",
    slug: "loom",
    category: "E-commerce",
  },
];

const PROMPTS: PromptSpec[] = [...GROUP_A, ...GROUP_B, ...GROUP_C];
const PROMPT_BY_ID = new Map(PROMPTS.map((prompt) => [prompt.id, prompt]));

const CAPTURED_AT = "2026-12-16T09:00:00Z";

const E = {
  editorial: "cubic-bezier(0.16, 1, 0.3, 1)",
  swift: "ease-out",
  spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
  inOut: "ease-in-out",
  linear: "linear",
} as const;

/* -------------------------------------------------------------------------- */
/* Text helpers                                                               */
/* -------------------------------------------------------------------------- */

function grabBlock(text: string, start: RegExp, ends: RegExp[]): string {
  let on = false;
  const out: string[] = [];
  for (const line of text.split("\n")) {
    if (!on && start.test(line)) {
      on = true;
      continue;
    }
    if (on && ends.some((end) => end.test(line))) break;
    if (on) out.push(line);
  }
  return out.join("\n").trim();
}

function firstSentence(value: string): string {
  const flat = value.replace(/\s+/g, " ").trim();
  const cut = flat.search(/\.(\s|$)/);
  const sentence = cut > 0 ? flat.slice(0, cut + 1) : flat;
  return sentence.length > 190 ? `${sentence.slice(0, 187).trim()}…` : sentence;
}

function hexLuminance(hex: string): number {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean.padEnd(6, "0").slice(0, 6);
  const channels = [0, 2, 4].map((i) => {
    const v = parseInt(full.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

/* -------------------------------------------------------------------------- */
/* Design token parsers                                                       */
/* -------------------------------------------------------------------------- */

function parseColors(prompt: string): ColorToken[] {
  const block = grabBlock(prompt, /^COLOURS/i, [/^TYPOGRAPHY/i, /^TYPE SIZES/i]);
  const colors: ColorToken[] = [];
  for (const part of block.replace(/\n/g, " ").split(";")) {
    const match = part.trim().match(/^(.+?)\s+(#[0-9A-Fa-f]{6})\b\s*(.*)$/);
    if (!match) continue;
    colors.push({ name: match[1].trim(), hex: match[2].toUpperCase(), role: match[3].trim() || "Accent" });
  }
  if (colors.length === 0) {
    colors.push(
      { name: "Ink", hex: "#141414", role: "Text" },
      { name: "Paper", hex: "#F7F4EE", role: "Page background" },
      { name: "Accent", hex: "#D9532B", role: "Accent" },
    );
  }
  return colors;
}

function parseFonts(prompt: string): FontToken[] {
  const block = grabBlock(prompt, /^TYPOGRAPHY/i, [/^TYPE SIZES/i]).replace(/\n/g, " ");
  const chunks = block.split(/\.\s+(?=[A-Z])/);
  const byFamily = new Map<string, FontToken>();

  for (const chunk of chunks) {
    const colon = chunk.indexOf(":");
    if (colon < 0) continue;
    const role = chunk.slice(0, colon).replace(/^TYPOGRAPHY\s*/i, "").trim();
    const rest = chunk.slice(colon + 1).trim();
    if (!role || !rest) continue;

    let family = rest.split(",")[0].split(" with ")[0].trim();
    family = family.replace(/\s+\d{3}(?:\s*(?:,|and)\s*\d{3})*.*$/, "").trim();
    if (!family) continue;

    const weightsMatch = rest.match(/(?:weights?\s+)?((?:\d{3})(?:\s*(?:,\s*|and\s+)?\d{3})*)/);
    const weights = weightsMatch
      ? Array.from(new Set(weightsMatch[1].match(/\d{3}/g)?.map(Number) ?? [])).sort((a, b) => a - b)
      : [400];
    const source = /Google Fonts/i.test(rest)
      ? "Google Fonts, woff2 (self-hostable)"
      : /Self-hosted/i.test(rest)
        ? "Self-hosted woff2"
        : "System font stack";
    const existing = byFamily.get(family);
    if (existing) {
      existing.weights = Array.from(new Set([...existing.weights, ...weights])).sort((a, b) => a - b);
      if (!existing.role.split("; ").includes(role)) existing.role += `; ${role}`;
      existing.usage += `; ${role} at weights ${weights.join(", ")}`;
    } else {
      byFamily.set(family, {
        family,
        weights: weights.length ? weights : [400],
        role: role.replace(/^./, (c) => c.toUpperCase()),
        usage: `${role} at weights ${weights.join(", ")}`,
        source,
      });
    }
  }

  const fonts = [...byFamily.values()];
  if (fonts.length === 0) {
    fonts.push({
      family: "Inter",
      weights: [400, 500, 700],
      role: "Display and body",
      usage: "Display and body text",
      source: "Google Fonts, woff2",
    });
  }
  return fonts;
}

function isMonoFont(font: FontToken): boolean {
  return /mono/i.test(font.family) || /mono|code|label|caption/i.test(font.role);
}

function pickFonts(fonts: FontToken[]) {
  const display =
    fonts.find((font) => /display|heading/i.test(font.role) && !isMonoFont(font)) ??
    fonts.find((font) => !isMonoFont(font)) ??
    fonts[0];
  const body =
    fonts.find((font) => /body|ui/i.test(font.role) && !isMonoFont(font)) ??
    fonts.find((font) => !isMonoFont(font) && font.family !== display.family) ??
    display;
  const mono =
    fonts.find((font) => /mono/i.test(font.family)) ??
    fonts.find((font) => /mono|label|caption|code|data|numerals/i.test(font.role)) ??
    body;
  return { display, body, mono };
}

function parsePx(raw: string): number | null {
  const clamp = raw.match(/clamp\(([^)]+)\)/);
  if (clamp) {
    const pxs = [...clamp[1].matchAll(/(\d+(?:\.\d+)?)px/g)].map((m) => Number(m[1]));
    if (pxs.length) return Math.round(Math.max(...pxs));
    const vws = [...clamp[1].matchAll(/(\d+(?:\.\d+)?)vw/g)].map((m) => Number(m[1]));
    if (vws.length) return Math.round(Math.max(...vws) * 14.4);
  }
  const lead = raw.trim().match(/^(\d+(?:\.\d+)?)(px|vw|rem)/i);
  if (lead) {
    const value = Number(lead[1]);
    if (lead[2].toLowerCase() === "px") return Math.round(value);
    if (lead[2].toLowerCase() === "vw") return Math.round(value * 14.4);
    return Math.round(value * 16);
  }
  const px = raw.match(/(\d+(?:\.\d+)?)px/);
  if (px) return Math.round(Number(px[1]));
  const vw = raw.match(/(\d+(?:\.\d+)?)vw/);
  if (vw) return Math.round(Number(vw[1]) * 14.4);
  return null;
}

function fontForLabel(label: string, size: number, fonts: { display: FontToken; body: FontToken; mono: FontToken }): string {
  if (/mono|label|caption|chip|pill|fact|code|readout|footnote|timestamp|timecode|meta|eyebrow|legal|column title|look numbers|tags|small|menu item|price suffix/i.test(label)) {
    return fonts.mono.family;
  }
  if (/h1|h2|h3|hero|display|section|statement|manifesto|quote|pull|headline|wordmark|big word|title|price|balance|amount|metric|stat|number|heading|trip name|product title|look|plan name|big number/i.test(label) || size >= 28) {
    return fonts.display.family;
  }
  return fonts.body.family;
}

function parseTypeScale(prompt: string, fonts: { display: FontToken; body: FontToken; mono: FontToken }): TypeScaleStep[] {
  const block = grabBlock(prompt, /^TYPE SIZES/i, [/^MOTION/i, /^INTERACTION/i, /^OUTPUT/i]).replace(/\n/g, " ");
  const parts = block.split(/(?<=\.)\s+(?=[A-Z][A-Za-z0-9 /-]{0,30}:)/);
  const out: TypeScaleStep[] = [];
  const seen = new Set<string>();

  for (const raw of parts) {
    const colon = raw.indexOf(":");
    if (colon < 0) continue;
    let level = raw.slice(0, colon).replace(/^TYPE SIZES[^:]*:\s*/i, "").trim();
    const rest = raw.slice(colon + 1).trim();
    if (!level || level.length > 34) continue;
    const size = parsePx(rest);
    if (!size) continue;

    let lineHeight = Math.round(size * 1.15);
    const lhText = rest.match(/line-height\s+(\d+(?:\.\d+)?)(px)?/);
    const slash = rest.match(/\/\s*(\d+(?:\.\d+)?)(px)?/);
    const picked = lhText ?? slash;
    if (picked) {
      const value = Number(picked[1]);
      const unitPx = Boolean(picked[2]);
      if (unitPx) lineHeight = Math.round(value);
      else lineHeight = value <= 2.5 ? Math.round(size * value) : Math.round(value);
    }

    let letterSpacing = 0;
    const tracking = rest.match(/letter-spacing:?\s+(-?\d*\.?\d+)(em|px)/);
    if (tracking) {
      letterSpacing = tracking[2] === "em" ? Math.round(Number(tracking[1]) * size * 10) / 10 : Number(tracking[1]);
    }

    const weightMatch = rest.match(/weight\s+(\d{3})/);
    const fallbackWeight = /h1|h2|display|hero|heading|title|price|amount|metric|number|wordmark/i.test(level) ? 600 : 400;
    const fontWeight = weightMatch ? Number(weightMatch[1]) : fallbackWeight;

    const qualifiers: string[] = [];
    if (/uppercase/i.test(rest)) qualifiers.push("uppercase");
    const tablet = rest.match(/tablet\s+(\d+)px/);
    if (tablet) qualifiers.push(`tablet ${tablet[1]}px`);
    const mobile = rest.match(/mobile\s+(\d+)px/);
    if (mobile) qualifiers.push(`mobile ${mobile[1]}px`);
    if (qualifiers.length === 0) qualifiers.push(`${fontWeight} weight`);

    if (seen.has(level)) level = `${level} 2`;
    seen.add(level);

    out.push({
      level,
      fontFamily: fontForLabel(level, size, fonts),
      fontWeight,
      size,
      lineHeight,
      letterSpacing,
      usage: `${level}: ${qualifiers.join(", ")}`,
    });
  }

  if (out.length < 3) {
    out.push(
      { level: "H1", fontFamily: fonts.display.family, fontWeight: 700, size: 72, lineHeight: 76, letterSpacing: -2, usage: "Hero headline" },
      { level: "H2", fontFamily: fonts.display.family, fontWeight: 600, size: 44, lineHeight: 48, letterSpacing: -1, usage: "Section headings" },
      { level: "Body", fontFamily: fonts.body.family, fontWeight: 400, size: 16, lineHeight: 27, letterSpacing: 0, usage: "Body copy" },
    );
  }
  return out;
}

/* -------------------------------------------------------------------------- */
/* Section parsers                                                            */
/* -------------------------------------------------------------------------- */

function parseLayout(prompt: string): string[] {
  const block = grabBlock(prompt, /^LAYOUT AND SECTION ORDER/i, [/^COLOURS/i]);
  const items: string[] = [];
  let current: string | null = null;
  for (const line of block.split("\n")) {
    const start = line.match(/^\d+\.\s+(.*)$/);
    if (start) {
      if (current !== null) items.push(current.trim());
      current = start[1];
    } else if (current !== null && line.trim()) {
      current += " " + line.trim().replace(/^[-•]\s*/, "");
    }
  }
  if (current !== null) items.push(current.trim());
  return items.filter(Boolean);
}

function cleanSectionName(raw: string): string {
  let base = raw.replace(/\s+/g, " ").trim();
  const colon = base.indexOf(":");
  if (colon > 0 && colon < 110) base = base.slice(0, colon);
  base = base.split(/[.,(]/)[0];
  base = base.replace(/\s+(inside|on|with|beside|above|below|after|before|between|under|for|of|in|at|to)\b.*$/i, "");
  base = base.replace(/^\d+\s*/, "").replace(/\s+/g, " ").trim();
  const words = base.split(" ");
  if (words.length > 4) base = words.slice(0, 4).join(" ");
  return base.replace(/^./, (c) => c.toUpperCase()) || "Section";
}

const SECTION_NAME_FIXES: Record<string, Record<number, string>> = {
  // Keys are 1-based section order.
  "moss-mercury": { 4: "Ticker divider" },
  "paper-tiger": { 3: "Selected work" },
  "glass-orchard": { 3: "Specs strip" },
  "kernel-playground": { 3: "Experiments strip", 4: "Code panel" },
  "ritual-supply": { 3: "Product section", 4: "How it brews", 5: "Reviews strip", 6: "Complete the ritual" },
  "clearwater-money": { 3: "Trust row" },
  "wayline-travel": { 4: "How it works" },
  "pulseboard": { 1: "Left rail", 2: "Top bar", 3: "KPI row", 4: "Main grid", 5: "Bottom grid" },
  "velocity-titles": { 2: "Hero", 3: "Ticker", 4: "Reel grid" },
  "loop-parade": { 2: "Header", 3: "Marquee gallery" },
  "beacon-ops": { 3: "Metrics strip" },
  "atelier-loom": { 4: "Fabric ticker divider", 6: "Made to order" },
  "sundial-studio": { 2: "Hero", 5: "Process rail" },
  "northstar-console": { 3: "Logo cloud", 4: "Feature rows" },
  "murmur-ai": { 2: "Hero", 3: "Marquee strip" },
  "orbital-folio": { 2: "Hero stage", 3: "Ring controls", 4: "Selected work" },
  "maison-rive": { 3: "Manifesto", 4: "Collection", 5: "Quote band", 6: "Atelier strip", 7: "Newsletter and footer" },
};
function fixedName(promptId: string, order: number, fallback: string): string {
  return SECTION_NAME_FIXES[promptId]?.[order] ?? fallback;
}

function parseMotionBullets(text: string): MotionToken[] {
  const bullets: string[] = [];
  for (const line of text.split("\n")) {
    if (/^- /.test(line)) bullets.push(line.slice(2).trim());
    else if (bullets.length > 0 && line.trim()) bullets[bullets.length - 1] += " " + line.trim();
  }
  return bullets.map((raw, index) => {
    let body = raw;
    let delay = 0;
    const lead = body.match(/^(\d+(?:\.\d+)?)s:\s*/);
    if (lead) {
      delay = Math.round(Number(lead[1]) * 1000);
      body = body.slice(lead[0].length);
    }

    let name = "";
    const colon = body.indexOf(":");
    if (colon > 0 && colon < 52) {
      name = body.slice(0, colon);
    } else {
      const clause = body.split(/[,.;]/)[0].replace(/\([^)]*\)/g, "");
      name = clause.trim().split(/\s+/).slice(0, 5).join(" ");
    }
    name = name.replace(/\s+/g, " ").trim().replace(/^./, (c) => c.toUpperCase());
    if (!name) name = `Motion ${index + 1}`;
    if (name.length > 56) name = `${name.slice(0, 56).trim()}…`;

    const durationMatch = body.match(/(\d+(?:\.\d+)?)\s*(ms|s)\b/);
    let duration = 500;
    if (durationMatch) {
      duration = durationMatch[2] === "s" ? Math.round(Number(durationMatch[1]) * 1000) : Math.round(Number(durationMatch[1]));
    }
    if (!lead) {
      const delayMatch = raw.match(/(?:delay(?:ed)?(?:\s+of)?\s+|after\s+(?:a\s+)?|starting at\s+|starts at\s+)(\d+(?:\.\d+)?)\s*ms/);
      if (delayMatch) delay = Math.round(Number(delayMatch[1]));
    }

    const bezier = body.match(/cubic-bezier\([^)]+\)/);
    let easing = "ease-out";
    if (bezier) easing = bezier[0].replace(/\s+/g, " ");
    else if (/ease-in-out/.test(body)) easing = "ease-in-out";
    else if (/ease-in\b(?!-out)/.test(body)) easing = "ease-in";
    else if (/linear/.test(body)) easing = "linear";

    return {
      name,
      duration,
      delay,
      easing,
      note: raw.replace(/\s+/g, " ").slice(0, 230),
    };
  });
}

function autoSections(promptSpec: PromptSpec, slug: string, ts: TypeScaleStep[]): TemplateSection[] {
  const rawItems = parseLayout(promptSpec.prompt);
  const items = rawItems.length > 0 ? rawItems : [promptSpec.summary];
  const motionBlock = grabBlock(promptSpec.prompt, /^MOTION AND TIMING/i, [/^INTERACTION/i, /^MOBILE/i, /^OUTPUT/i]);
  const motions = parseMotionBullets(motionBlock);

  const sections: TemplateSection[] = items.map((raw, index) => {
    const fallback = cleanSectionName(raw);
    const name = fixedName(promptSpec.id, index + 1, fallback);
    const purpose = firstSentence(raw);
    const quotes = [...raw.matchAll(/"([^"]{2,200})"/g)].map((m) => m[1].trim());
    let copy = [...new Set(quotes)].slice(0, 8).join(" | ");
    if (!copy) {
      if (/nav|header|masthead|top bar|notice|ticker/i.test(name)) copy = `${promptSpec.name} | Work · About · Journal · Contact`;
      else if (/footer|newsletter/i.test(name)) copy = `© 2026 ${promptSpec.name} | Privacy · Terms · Contact`;
      else copy = raw.replace(/\s+/g, " ").slice(0, 230);
    }
    const colon = raw.indexOf(":");
    const besideRaw = colon > 0 ? firstSentence(raw.slice(colon + 1)) : "Full width of the content area.";
    return {
      id: `${slug}-${index + 1}`,
      name,
      order: index + 1,
      purpose,
      copy,
      typography: sectionTypography(name, index, items.length, ts),
      layout: {
        position: index === 0 ? "Top of page" : `Section ${index + 1} of the page, after ${fixedName(promptSpec.id, index, cleanSectionName(items[index - 1]))}`,
        beside: besideRaw,
        structure: raw.replace(/\s+/g, " ").slice(0, 280),
      },
      assets: [],
      motions: [],
      transitionToNext: index === items.length - 1 ? "End of page." : `Scrolls into ${fixedName(promptSpec.id, index + 2, cleanSectionName(items[index + 1]))}.`,
    };
  });

  const hints: Array<[RegExp, RegExp]> = [
    [/nav|header|masthead|top bar/i, /nav|menu|link|hairline|logo|header/i],
    [/hero|stage|intro|curtain|header/i, /hero|load|h1|title|curtain|orb|stage|headline|pointer|spotlight|wave|glow|first intersection|intro/i],
    [/footer|legal|wordmark/i, /footer|wordmark|newsletter|legal|canvas/i],
    [/ticker|marquee/i, /ticker|marquee|row [ab]|scroll/i],
    [/faq/i, /faq|accordion/i],
    [/plan|pricing|comparison/i, /price|plan|toggle|billing|comparison/i],
    [/work|project|reel|collection|look|gallery|trip/i, /work|card|tile|panel|project|look|image|trip|gallery/i],
    [/table|events|activity|bottom grid/i, /row|table|activity|live dot|hover fills|feed/i],
    [/chart|kpi|metric|stat|revenue|main grid/i, /counter|chart|sparkline|donut|kpi|metric|count|bar/i],
    [/tab strip|tabs/i, /tab|crossfade|point/i],
    [/services|feature|how it works|process/i, /row|service|feature|hover|step/i],
  ];

  for (const motion of motions) {
    const lowerNote = motion.note.toLowerCase();
    let best = 0;
    let bestScore = 0;
    sections.forEach((section, index) => {
      const label = `${section.name} ${section.purpose}`.toLowerCase();
      let score = 0;
      for (const word of section.name.toLowerCase().split(/\W+/).filter((w) => w.length > 3)) {
        if (lowerNote.includes(word.slice(0, 5))) score += 1;
      }
      for (const [sectionRe, noteRe] of hints) {
        if (sectionRe.test(section.name) && noteRe.test(motion.note)) score += 2;
      }
      if (score > bestScore) {
        best = index;
        bestScore = score;
      }
    });
    sections[best].motions.push(motion);
  }

  for (const section of sections) {
    if (section.motions.length === 0) {
      section.motions.push({
        name: "Section reveal",
        duration: 650,
        delay: 0,
        easing: E.editorial,
        note: "Fades up 24px on first intersection; runs once.",
      });
    }
  }
  return sections;
}

function sectionTypography(name: string, index: number, total: number, ts: TypeScaleStep[]): SectionTypography {
  const find = (re: RegExp) => ts.find((step) => re.test(step.level));
  const bySize = [...ts].sort((a, b) => a.size - b.size);
  const label =
    find(/label|caption|button|small|meta|eyebrow|facts/i) ??
    find(/chip|pill|legal|links/i) ??
    bySize.find((step) => step.size <= 16) ??
    bySize[0];
  const display = find(/h1|hero|display|headline/i) ?? ts[0];
  const smallerDisplay = bySize.filter((step) => step.size >= 28 && step.size < display.size).pop();
  let h2 =
    find(/h2|section|section titles|statement|manifesto|top line|pull quote/i) ??
    smallerDisplay ??
    display;
  if (h2.size > 84) h2 = { ...h2, size: 56, lineHeight: 60 };
  const h3 =
    find(/h3|card title|plan name|trip name|product title|menu items?/i) ??
    (smallerDisplay && smallerDisplay.size < h2.size ? smallerDisplay : h2);
  const body = find(/body|paragraph/i) ?? bySize.find((step) => step.size >= 14 && step.size <= 20) ?? bySize[bySize.length - 1];

  const lower = name.toLowerCase();
  let pick = h2;
  if (/nav|top bar|masthead|notice bar|announcement|ticker bar|reading progress|left rail|header pills/.test(lower) && !/article header/.test(lower)) pick = label;
  else if (/article header/.test(lower)) pick = display;
  else if (/^hero|hero stage|split hero|orbit hero|afterglow hero|^header$/.test(lower) || (index === 0 && !/footer/.test(lower))) pick = display;
  else if (index === 0 && /footer|body|article/.test(lower)) pick = index === 0 ? display : body;
  else if (/article body|body copy|article text/.test(lower)) pick = body;
  else if (/footer|closing|cta|quote|manifesto|statement|callout|contact|newsletter|studio note|proof|features header|pricing header/.test(lower)) pick = h2;
  else if (/card|plan|trip|look|row|step|faq|menu|review|feature|product section|product title|price|kpi/.test(lower)) pick = h3;
  else if (index === 0) pick = display;

  return {
    fontFamily: pick.fontFamily,
    fontWeight: pick.fontWeight,
    fontSize: pick.size,
    lineHeight: pick.lineHeight,
  };
}

/* -------------------------------------------------------------------------- */
/* Full-page expansions for section-led designs                               */
/* -------------------------------------------------------------------------- */

type Seed = {
  name: string;
  purpose: string;
  copy: string;
  position: string;
  beside: string;
  structure: string;
  motions: MotionToken[];
  next: string;
};

function mo(name: string, duration: number, delay: number, easing: string, note: string): MotionToken {
  return { name, duration, delay, easing, note };
}

function sd(
  name: string,
  purpose: string,
  copy: string,
  position: string,
  beside: string,
  structure: string,
  motions: MotionToken[],
  next: string,
): Seed {
  return { name, purpose, copy, position, beside, structure, motions, next };
}

const CUSTOM_SECTIONS: Record<string, Seed[]> = {
  "tidal-title": [
    sd(
      "Nav",
      "A quiet top bar with the wordmark, four links and one project CTA.",
      "Tidal / Studio | Work · Practice · Journal · Contact | Start a project",
      "Top bar, 64px, sticky over sand",
      "Wordmark left, links and pill CTA right",
      "Flex row, 48px side padding, 15px labels, 1px mist hairline below.",
      [mo("Link hover", 180, 0, E.swift, "Underline grows on hover; the CTA arrow nudges 4px right.")],
      "Scrolls into the hero stage.",
    ),
    sd(
      "Hero",
      "Oversized serif lines rise like a tide over a slow moving horizon.",
      "Est. 2011 · Coastal architecture | Tides that build slowly. | Homes shaped by light, salt and time. | Start a project",
      "First screen, min-height 100svh",
      "Eyebrow above; sub-line and CTA right of the headline",
      "12-column grid, 32px gutters, 48px side padding; three-line H1 at clamp(64px, 11vw, 150px), left aligned.",
      [
        mo("Headline rise", 900, 120, E.editorial, "Each H1 line starts at translateY(110%) inside an overflow-hidden wrapper and rises to 0, 90ms stagger."),
        mo("Eyebrow fade", 600, 420, E.swift, "Fades up 16px."),
        mo("Sub-line fade", 600, 520, E.swift, "Fades up 16px."),
        mo("Horizon drift", 7000, 0, E.inOut, "Two inline SVG wave paths translateX 0 to -4% and back, 7s and 11s, infinite alternate."),
      ],
      "The horizon scrolls away and the fact strip takes over.",
    ),
    sd(
      "Fact strip",
      "Three short facts separated by hairlines under the hero.",
      "Est. 2011 | 14 coastal homes | Lisbon + Comporta",
      "Bottom strip of the hero and first strip after it",
      "Three columns, hairlines between",
      "Three equal columns on a 1px mist hairline, 13px labels with 20px line height.",
      [mo("Facts fade", 500, 0, E.swift, "Fades up 12px as the strip enters view.")],
      "A hairline separates the facts from selected work.",
    ),
    sd(
      "Selected work",
      "Three coastal homes with place, year and a quiet project link.",
      "Selected work | Casa do Mar — Comporta, 2025 | Dune House — Costa da Caparica, 2024 | Salt House — Sintra, 2023 | View project",
      "Second screen, three-column grid",
      "Section heading left, project count right",
      "Three equal cards, 16:10 CSS-gradient stills, 28px gaps, titles at 28px Fraunces 600.",
      [
        mo("Card reveal", 650, 0, E.editorial, "Cards fade up 24px on first intersection, 100ms stagger."),
        mo("Still settle", 800, 0, E.editorial, "The CSS gradient still scales 1.04 to 1 on hover."),
      ],
      "The grid closes at a hairline and the practice note begins.",
    ),
    sd(
      "Practice",
      "A two-column statement about building with the coastline instead of against it.",
      "We design houses that belong to their coastline. | Every project starts with a walk along the tide line. We study how the afternoon light lands on stone, where the salt wind will push, and how a room should feel at low tide. Then we draw slowly, with local makers, in stone, oak and lime plaster.",
      "Third screen, two-column text",
      "Serif pull line left, two paragraphs right",
      "5/7 split at lg, 120px vertical padding, body at 18px / 30px, max 56ch.",
      [mo("Paragraph reveal", 700, 0, E.editorial, "Pull line and paragraphs fade up 28px on intersection, 100ms apart.")],
      "A wide image band and a hairline lead into the journal.",
    ),
    sd(
      "Journal",
      "Three short studio notes, set like an index.",
      "From the journal | Orienting a house to the afternoon light | Building with local stone | A field guide to salt air | Read all notes",
      "Fourth screen, three-column index",
      "Heading left, 'Read all notes' link right",
      "Three rows or cards with 1px hairlines, 22px titles, 15px meta and a small arrow.",
      [mo("Row highlight", 220, 0, E.swift, "Hovered row warms to a sand panel and the arrow shifts 4px right.")],
      "The page ends on a deep sea contact panel.",
    ),
    sd(
      "Contact footer",
      "A single closing invitation with email, location and fine print.",
      "Have a coastline in mind? | Start a project | hello@tidalstudio.example | Lisbon · Comporta | © 2026 Tidal Studio",
      "Closing full-bleed panel, Sea background",
      "Headline and email left, studio details right",
      "Two columns at md, 96px padding, text in Sand, CTA in Coral, hairline row at the bottom.",
      [mo("Panel reveal", 700, 0, E.editorial, "Headline and contact links fade up 24px, 90ms stagger.")],
      "End of page.",
    ),
  ],
  "lantern-hero": [
    sd(
      "Notice bar",
      "A single line at the very top with the pre-order deadline.",
      "Fresh loaves leave the oven at 10pm. Pre-order until 6pm.",
      "Top of page, 40px tall, Night background",
      "Centered single line",
      "Centered 13px DM Sans 500 in Amber, 40px height.",
      [mo("Notice fade", 500, 0, E.swift, "Fades in on load.")],
      "Sits directly above the header.",
    ),
    sd(
      "Nav",
      "Wordmark, four links and a small reserve button.",
      "Ember & Rye | Menu · Story · Find us · Order | Reserve a loaf",
      "72px header under the notice bar, transparent on Night",
      "Wordmark left, links and pill button right",
      "Flex row, 72px height, 20px side padding, Amber pill button.",
      [mo("Link hover", 180, 0, E.swift, "Links warm to Cream and the button fills from Crust to Amber.")],
      "The hero glow begins directly under the nav.",
    ),
    sd(
      "Hero",
      "A midnight storefront where a warm lantern glow follows the pointer behind a deep serif headline.",
      "Open till midnight | Baked after dark. | Slow sourdough, wood-fired pastries and one warm light left on for the walk home. | Pre-order | See tonight's menu",
      "First screen, min-height 92svh, two columns",
      "Copy left 58%, tilted menu card right 42%; radial spotlight behind everything",
      "H1 at 124px Bodoni Moda 500 / 0.92, 38ch paragraph, two buttons; glow radius 460px tracking the pointer with lerp 0.07.",
      [
        mo("Lantern track", 0, 0, E.linear, "Glow center eases toward the pointer with lerp 0.07 in requestAnimationFrame."),
        mo("Lantern pulse", 4500, 0, E.inOut, "Glow core scales 1 to 1.04 and back, infinite."),
        mo("Card lift", 900, 0, E.editorial, "Menu card lifts from translateY(24px) rotate(-2deg) to rest."),
        mo("H1 stagger", 800, 100, E.editorial, "H1 lines rise from a mask, 100ms and 190ms delays."),
      ],
      "The hero settles into the floating menu card.",
    ),
    sd(
      "Tonight's menu",
      "A short menu board of three bakes with prices, built from CSS only.",
      "Tonight's menu | Country loaf $9 | Miso rye $11 | Burnt honey bun $6 | Everything is baked after 10pm and sold until we run out.",
      "Overlapping the hero stage right column and the menu band",
      "Menu list left, warm card right",
      "Dark Smoke card, 1px Crust border, 17px items, DM Mono 500 prices, 4deg tilt toward pointer.",
      [mo("Card tilt", 0, 0, E.linear, "Tilts toward the pointer by at most 4deg on each axis.")],
      "The warm glow fades into the story of the bakery.",
    ),
    sd(
      "Story",
      "Two short paragraphs about the night bakers and the wood oven.",
      "Baked after dark. | We start mixing at noon and bake for the evening walk home. The oven runs on split oak, the rye ferments for 28 hours, and whatever is left at midnight goes to the neighbours.",
      "Middle band, Night background",
      "Warm serif heading left, two paragraphs right",
      "5/7 split, 96px vertical padding, body 18px / 30px Cream, max 56ch.",
      [mo("Section reveal", 700, 0, E.editorial, "Heading and paragraphs fade up 24px, 100ms stagger.")],
      "A 1px Crust hairline separates the story from visit details.",
    ),
    sd(
      "Find us",
      "Hours, address and a plain pre-order invitation.",
      "Find us | 14 Kiln Lane, Shoreditch | Tuesday to Sunday, 6pm until midnight | Pre-orders close at 6pm each day. | Reserve a loaf",
      "Lower band, two columns",
      "Address and hours left, pre-order card right",
      "Two columns at md, 80px padding, Amber button on a Smoke card with Crust border.",
      [mo("Button glow", 220, 0, E.swift, "Primary button fills from Crust to Amber and text flips to Night on hover.")],
      "The footer closes the page on pure Night.",
    ),
    sd(
      "Footer",
      "Wordmark, social links and a single fine-print line.",
      "Ember & Rye | Instagram · Journal · Gift cards | © 2026 Ember & Rye. Baked in London.",
      "Closing Night panel, 72px padding",
      "Wordmark left, links right, fine print below a Crust hairline",
      "Flexible row at md, 13px labels in muted Cream, Amber hover.",
      [mo("Footer fade", 600, 0, E.swift, "Content fades up 16px on intersection.")],
      "End of page.",
    ),
  ],
  "signal-garden": [
    sd(
      "Nav",
      "A slim dark header for the analytics product.",
      "Signal Garden | Product · Features · Pricing · Docs | Start a free 14-day trial",
      "Top of page, 72px dark header",
      "Wordmark left, four links and pill button right",
      "Flex row, 72px height, 56px side padding, Signal Lime pill on Deep Pine.",
      [mo("Nav fade", 400, 0, E.swift, "Fades in on load; links warm to Mint on hover.")],
      "The hero heading follows directly on Deep Pine.",
    ),
    sd(
      "Features header",
      "The section heading, short description and one link into the full feature list.",
      "Everything in one place | Watch your product breathe. | Every signal from your product in one calm room: live pulse, alerts that explain, cohorts, funnels, annotations and exports. | Explore all features",
      "First screen, below the nav",
      "Heading left, 38ch description and link right",
      "H2 at 64px Sora 600 / 1.02, max-width 1200px, 96px top padding.",
      [mo("Header rise", 700, 0, E.editorial, "Heading lines rise from a mask, 90ms stagger.")],
      "The bento grid rises under the heading.",
    ),
    sd(
      "Bento grid",
      "Six feature tiles, each proving one capability with a small live visual.",
      "Live pulse — $48,291 | Alerts that explain | Cohorts — retention 64% | Funnels | Annotations — Maya | Exports",
      "Main section, 12-column bento grid",
      "Tile A spans 7 columns and 2 rows; tiles B to F fill the rest",
      "Max-width 1200px, 16px gap, Slate cards on Deep Pine, 1px Line borders, 24px radius, min-height 180px.",
      [
        mo("Tile reveal", 600, 70, E.editorial, "Tiles fade up 24px, 70ms stagger from top-left."),
        mo("Chart draw", 1600, 0, E.swift, "Mint line draws via stroke-dashoffset; area fades in after 0.8s; counter counts to 48,291 in 1.2s."),
        mo("Bar rise", 500, 80, E.spring, "Funnel bars scaleY 0.1 to 1 from the bottom, 80ms stagger."),
        mo("Live dot", 1800, 0, E.swift, "Pulses scale 1 to 1.6 and opacity 1 to 0, infinite."),
      ],
      "The grid ends above a tabbed feature strip.",
    ),
    sd(
      "Tab strip",
      "Three views of the same product with short points that swap on click.",
      "Live | Weekly digest | API | Live: watch every event as it lands. Weekly digest: Monday morning, one clear summary. API: send any signal with one POST.",
      "Below the bento grid, full-width strip",
      "Tab buttons left, three feature points right",
      "Tab list with aria-selected, 13px labels, Lime underline on the active tab, 200ms crossfade panel.",
      [mo("Tab swap", 200, 0, E.swift, "Panel crossfades and swaps the three points.")],
      "The tabs lead into a short proof band.",
    ),
    sd(
      "Proof band",
      "Three outcomes that make the product concrete.",
      "2,400 product teams | 38% fewer escalations | 6.4 hours saved every week | Teams like Fieldwork, Northstar and Trio run their week on Signal Garden.",
      "Lower band, three-column metrics row",
      "Metric values above short labels",
      "Three columns on a 1px Line hairline, 44px IBM Plex Mono values in Signal Lime, 15px Fog labels.",
      [mo("Metric count", 900, 0, E.swift, "Values count up on first intersection, 90ms stagger.")],
      "The band closes and the offer strip begins.",
    ),
    sd(
      "Closing CTA",
      "One clear trial invitation with no pressure.",
      "Start a free 14-day trial | No card needed | Set up in under five minutes. Invite the team when you are ready.",
      "Closing row inside the content width",
      "Copy left, Lime button right",
      "Flex row at md, 1px Line border top, 48px padding, Lime button with Deep Pine text.",
      [mo("Button hover", 180, 0, E.swift, "Button lifts 2px and brightens over 180ms.")],
      "A wide hairline separates the CTA from the footer.",
    ),
    sd(
      "Footer",
      "Wordmark, columns of links and the fine print.",
      "Signal Garden | Product · Pricing · Changelog · Docs | Company · About · Careers · Contact | © 2026 Signal Garden",
      "Bottom of page on Deep Pine",
      "Wordmark left, three link columns right",
      "Five-column grid at lg, 13px Fog labels, Mint hover, 1px Line top border.",
      [mo("Footer fade", 500, 0, E.swift, "Fades up 16px on intersection.")],
      "End of page.",
    ),
  ],
  "three-lanterns": [
    sd(
      "Nav",
      "A simple warm header with the product name and a sign-in link.",
      "Three Lanterns | Pricing · Features · Stories · Sign in | Start free",
      "Top of page, 68px on Paper",
      "Wordmark left, links and pill button right",
      "Flex row, 68px height, 44px side padding, Ink pill button.",
      [mo("Nav fade", 400, 0, E.swift, "Fades in on load; links darken on hover.")],
      "The pricing header begins under a hairline.",
    ),
    sd(
      "Pricing header",
      "A friendly headline, short description and one billing toggle.",
      "Simple pricing | Pick the lantern that fits. | Three plans for teams of every size. Start solo, grow into Studio, or bring the whole house. | Monthly / Yearly · Save 20%",
      "First screen, centered header above the plans",
      "Heading left, description and toggle right",
      "H2 at 60px Space Grotesk 600 / 1.02, 44ch description, 64px x 36px toggle with 28px knob.",
      [
        mo("Header rise", 650, 0, E.editorial, "Heading and description fade up 20px on load."),
        mo("Toggle slide", 260, 0, E.editorial, "Knob translates 0 to 28px when billing changes."),
      ],
      "The plan cards sit directly beneath the toggle.",
    ),
    sd(
      "Plan grid",
      "Three plans with clear prices, features and one raised Studio card.",
      "Solo $12/mo — one person, four projects | Studio $29/mo — small teams, unlimited projects, version history | House $68/mo — whole company, priority support, custom seats | Yearly: $9.60, $23.20, $54.40 per month",
      "Main section, three equal cards",
      "Solo left, Studio raised in the middle, House right",
      "Max-width 1120px, 24px gap, 24px radius, Studio card on Plum with Cream text; prices at 52px Space Grotesk 700.",
      [
        mo("Price flip", 220, 0, E.swift, "On billing change the old price exits up 8px in 140ms; the new price enters from 8px in 220ms."),
        mo("Card reveal", 620, 100, E.swift, "Cards fade up 24px, 100ms stagger."),
        mo("Card hover", 200, 0, E.swift, "A card raises 4px; the Studio top border shimmers once every 6s."),
      ],
      "A hairline leads into the comparison strip.",
    ),
    sd(
      "Comparison strip",
      "Four plan limits compared in one tidy row.",
      "Compare limits | Projects: 4 / Unlimited / Unlimited | Seats: 1 / 10 / 50+ | Version history: 7 days / 90 days / Unlimited | Support: Email / Priority / Dedicated",
      "Below the plan cards, desktop only",
      "Row labels left, three plan columns right",
      "Four-column grid on a 1px Line hairline, 15px feature rows, Sage check badges.",
      [mo("Row highlight", 180, 0, E.swift, "Hovered row fills with a warm Paper tint.")],
      "The strip ends and the FAQ rows begin.",
    ),
    sd(
      "FAQ",
      "Four plain answers about billing, cancellation and seats.",
      "Questions, answered | Can I change plans later? Yes, at any time, and we prorate the difference. Can I cancel anytime? Yes, from your workspace settings, with no exit call. How does annual billing work? You pay once a year and save 20%. Do I pay for team seats? Only for people who edit; viewers are free.",
      "Lower section, four full-width questions",
      "Question left, plus icon right",
      "Native button rows with aria-expanded, 1px Line borders, answers open with grid-template-rows 0fr to 1fr.",
      [mo("FAQ open", 300, 0, E.editorial, "Answer opens grid-template-rows 0fr to 1fr and the plus icon rotates 45deg.")],
      "The last answer closes above the trial line.",
    ),
    sd(
      "Closing CTA",
      "A soft trial invitation for visitors who are not sure yet.",
      "Not sure yet? Try Solo free for 14 days. | Start free",
      "Centered closing strip on Paper",
      "Line left, text link right",
      "Flex row at md, 48px padding, 22px Space Grotesk heading, Amber underline link.",
      [mo("Link underline", 200, 0, E.swift, "Underline grows left to right on hover.")],
      "A hairline leads into the footer.",
    ),
    sd(
      "Footer",
      "Wordmark, small link columns and a plain legal line.",
      "Three Lanterns | Product · Pricing · Stories · Help | Company · About · Contact | © 2026 Three Lanterns",
      "Bottom of page on Paper",
      "Wordmark left, links right",
      "Flex row at md, 44px side padding, 13px Stone labels, 1px Line top border.",
      [mo("Footer fade", 500, 0, E.swift, "Fades up 16px on intersection.")],
      "End of page.",
    ),
  ],
  "afterglow-cta": [
    sd(
      "Nav",
      "A small dark header for the studio.",
      "Afterglow | Work · Services · Studio | Start a project",
      "Top of page, 68px on Obsidian",
      "Wordmark left, links and pill button right",
      "Flex row, 68px height, 48px side padding, translucent dark pill with a 1px warm hairline.",
      [mo("Nav fade", 400, 0, E.swift, "Fades in on load; links warm to Warm White on hover.")],
      "The aurora hero begins under the nav.",
    ),
    sd(
      "Afterglow hero",
      "A full-bleed closing-style call to action used as the lead screen: drifting aurora blobs, a giant outlined word and a magnetic button.",
      "One slot open for Q1 | Make it glow. | We build brands, sites and motion for small teams with a clear point of view. | Start a project | Replies within one working day",
      "Lead section, min-height 82svh, centered content",
      "Headline centered over three blurred blobs; email form and magnetic button below",
      "H2 at 116px Unbounded 700 / 0.92; giant back word 'GLOW' at 22vw with 1px stroke; 90px blurred blobs at 34% opacity.",
      [
        mo("Blob drift", 14000, 0, E.inOut, "Three blobs drift and scale on closed paths, 14s, 18s and 22s, infinite alternate."),
        mo("Headline rise", 900, 0, E.editorial, "H2 lines rise from translateY(100%) inside masks, 110ms stagger."),
        mo("Button sheen", 700, 0, E.swift, "A diagonal white gradient sweeps across the button every 3.2s."),
        mo("Magnetic button", 0, 0, E.linear, "Button translates up to 10px toward the cursor within 140px, lerp 0.15."),
      ],
      "The aurora fades to black as the services list begins.",
    ),
    sd(
      "Services",
      "Three clear studio offers with plain descriptions.",
      "What we make | Brand identity — names, voice and visual systems that hold up everywhere. | Landing pages — fast, focused pages built to explain one idea and convert. | Motion systems — title cards, interface motion and launch loops.",
      "Second screen on Obsidian",
      "Heading left, three service rows right",
      "Three rows separated by warm hairlines, 28px Unbounded titles, 16px Muted body, 48px row padding.",
      [mo("Row reveal", 600, 0, E.editorial, "Rows fade up 20px on intersection, 90ms stagger.")],
      "The rows give way to a short proof grid.",
    ),
    sd(
      "Proof",
      "Three concrete outcomes with client names, no stock logos.",
      "Recent work | Northwind — a launch site that doubled demo requests | Fieldwork — a brand system for a 40-person research team | Halo — a motion kit that cut launch assets to three days",
      "Third screen, three-column grid",
      "Heading left, metric right",
      "Three cards on dark panels with 1px warm hairlines, 22px display headings, 15px Muted copy, 24px radius.",
      [
        mo("Card reveal", 600, 90, E.editorial, "Cards fade up 24px, 90ms stagger."),
        mo("Card hover", 200, 0, E.swift, "Card raises 4px and its border warms to Orange."),
      ],
      "The cards end above a plain studio note.",
    ),
    sd(
      "Studio note",
      "A short paragraph about how the studio works, set in wide calm type.",
      "A small studio with a clear point of view. | We take one project at a time, write the plan in one page and show work early. You work directly with the people making it, from the first sketch to the final export.",
      "Fourth screen, centered statement",
      "Serif/sans headline above a 58ch paragraph",
      "Max-width 820px, 96px vertical padding, 32px display heading, 18px / 30px Muted body.",
      [mo("Note reveal", 700, 0, E.editorial, "Heading and paragraph fade up 20px.")],
      "A warm hairline leads into the contact panel.",
    ),
    sd(
      "Contact panel",
      "A simple email form with the same magnetic button.",
      "Have a project in mind? | hello@afterglow.studio | Start a project | Replies within one working day",
      "Fifth screen, centered card",
      "Email input and button on one pill row",
      "Dark panel with 1px warm hairline, 24px radius, 56px input row, Orange button.",
      [mo("Success state", 420, 100, E.swift, "The form collapses in 260ms and a drawn checkmark completes in 420ms.")],
      "The page closes on the footer.",
    ),
    sd(
      "Footer",
      "Small wordmark, links and a fine-print line.",
      "Afterglow | Work · Services · Studio · Contact | Instagram · LinkedIn | © 2026 Afterglow Studio",
      "Closing dark strip",
      "Wordmark left, link groups right",
      "Flex row at md, 48px padding, 13px Muted labels, 1px warm hairline above.",
      [mo("Footer fade", 500, 0, E.swift, "Fades up 16px on intersection.")],
      "End of page.",
    ),
  ],
  "constellation-footer": [
    sd(
      "Nav",
      "A slim night header for Orbit, the motion studio.",
      "Orbit | Work · About · Journal · Contact | Start a project",
      "Top of page, 72px on Night",
      "Wordmark left, links and pill button right",
      "Flex row, 72px height, 48px side padding, Star link text, Comet hover.",
      [mo("Nav fade", 400, 0, E.swift, "Fades in on load; links warm to Comet on hover.")],
      "The constellation stage begins directly below.",
    ),
    sd(
      "Orbit hero",
      "The footer world turned into a lead screen: a slow constellation canvas, a big sentence and an oversized ORBIT wordmark.",
      "Let's make something that moves. | Brand motion, title sequences and 3D for studios and launches. | hello@orbit.studio | Work · Services · Contact",
      "First screen, min-height 100svh, relative, overflow hidden",
      "Canvas constellation behind centered copy; giant ORBIT wordmark cropped at the bottom edge",
      "Canvas at inset 0 with pointer-events none; top line 46px Manrope 700 / 1.08; wordmark 21vw Syne 800 / 0.75, margin-bottom -0.16em.",
      [
        mo("Constellation drift", 0, 0, E.linear, "60 dots drift at 8-16px per second; nearby dots are joined by 1px Comet lines; pointer draws brighter lines within 160px."),
        mo("Hero reveal", 600, 80, E.swift, "Top line and link columns fade up 20px, 80ms stagger."),
        mo("Wordmark hover", 260, 0, E.swift, "Each letter lifts 6px and warms to Comet with 40ms stagger."),
      ],
      "The wordmark gives way to the services list.",
    ),
    sd(
      "Services",
      "Four motion services with plain one-line descriptions.",
      "Services | Brand motion — identity systems that move. | Title sequences — film, TV and launch films. | 3D — product films, loops and environments. | Sound — original cues and sound design.",
      "Second screen, four-column row",
      "Heading left, service list right",
      "Four equal columns separated by 1px Line hairlines, 20px headings, 15px Dust copy, 48px padding.",
      [mo("Column reveal", 600, 80, E.swift, "Columns fade up 20px, 80ms stagger.")],
      "A hairline leads into selected work.",
    ),
    sd(
      "Selected work",
      "Three recent projects with a category and year.",
      "Selected work | Night Shift — title sequence, 2026 | Current — brand motion system, 2025 | Halo — launch film, 2025 | View all work",
      "Third screen, three-column grid",
      "Heading left, project count right",
      "Three 16:10 CSS-art panels with 1px Line borders, 24px titles, 13px mono meta, 28px gaps.",
      [
        mo("Panel reveal", 600, 80, E.editorial, "Panels fade up 24px, 80ms stagger."),
        mo("Panel hover", 260, 0, E.swift, "Panel border warms to Comet and the CSS art drifts 6px."),
      ],
      "The grid closes above the studio note.",
    ),
    sd(
      "Studio note",
      "A short statement about the studio, its people and its pace.",
      "A motion studio of six. | We make title sequences, brand motion and 3D for teams who care how things move. Small crew, direct conversations, work delivered in weeks not quarters.",
      "Fourth screen, two-column text",
      "Statement left, paragraph right",
      "5/7 split at lg, 96px padding, 32px heading, 17px / 30px Dust body, max 54ch.",
      [mo("Note reveal", 700, 0, E.editorial, "Heading and paragraph fade up 20px on intersection.")],
      "The closing footer repeats the constellation world with links and newsletter.",
    ),
    sd(
      "Footer",
      "The full constellation footer: newsletter, four link columns, legal row and cropped wordmark.",
      "Let's make something that moves. | Email address | Studio: Work, About, Journal, Contact | Services: Brand motion, Title sequences, 3D, Sound | Elsewhere: Instagram, Vimeo, Behance, LinkedIn | © 2026 Orbit Studio | Privacy · Terms",
      "Closing section, padding-top 96px, overflow hidden, Night background",
      "Sentence and newsletter top; four columns middle; giant ORBIT wordmark cropped at the bottom",
      "Top line 46px / 1.08, links 15px Dust hover Star, wordmark 21vw Syne 800 / 0.75, 1px Line hairlines.",
      [
        mo("Top row reveal", 600, 0, E.swift, "Top row fades up 20px; columns follow with 80ms stagger."),
        mo("Newsletter success", 200, 0, E.swift, "Submit swaps the helper text to 'You're in.' for 2s."),
      ],
      "End of page.",
    ),
  ],
};

function customSections(promptId: string, slug: string, ts: TypeScaleStep[]): TemplateSection[] {
  const seeds = CUSTOM_SECTIONS[promptId];
  return seeds.map((seed, index) => ({
    id: `${slug}-${index + 1}`,
    name: seed.name,
    order: index + 1,
    purpose: seed.purpose,
    copy: seed.copy,
    typography: sectionTypography(seed.name, index, seeds.length, ts),
    layout: { position: seed.position, beside: seed.beside, structure: seed.structure },
    assets: [],
    motions: seed.motions,
    transitionToNext: seed.next,
  }));
}

/* -------------------------------------------------------------------------- */
/* Design system assembly                                                     */
/* -------------------------------------------------------------------------- */

function buildDesign(promptSpec: PromptSpec): DesignSystem {
  const text = promptSpec.prompt;
  const colors = parseColors(text);
  const fonts = parseFonts(text);
  const picked = pickFonts(fonts);
  const typeScale = parseTypeScale(text, picked);
  const displayStep = typeScale.find((s) => /h1|hero|display/i.test(s.level)) ?? typeScale[0];

  const radiusValues = [...text.matchAll(/(?:border-)?radius(?:-radius)?\s*(?:of\s*)?(\d+)px/gi)]
    .map((m) => Number(m[1]))
    .filter((n) => n > 0 && n < 200);
  const cardRadius = radiusValues[0] ?? 16;
  const radii: RadiusStep[] = [
    { token: "card", px: cardRadius, usage: "Cards, panels and media" },
    { token: "pill", px: 999, usage: "Buttons, chips and labels" },
  ];

  const spacing: SpacingStep[] = [
    { token: "1", px: 4, usage: "Hairline offsets, icon gaps" },
    { token: "2", px: 8, usage: "Inline gaps, chip padding" },
    { token: "3", px: 16, usage: "Card inner gaps" },
    { token: "4", px: 24, usage: "Card padding, grid gaps" },
    { token: "5", px: 48, usage: "Page gutters, section padding" },
    { token: "6", px: 96, usage: "Section rhythm" },
    { token: "7", px: 144, usage: "Hero padding" },
  ];

  const accent =
    colors.find((c) => /primary button|primary cta|primary action|accent|highlight|cta/i.test(c.role))?.hex ??
    colors[Math.min(2, colors.length - 1)].hex;
  const lightest = [...colors].sort((a, b) => hexLuminance(b.hex) - hexLuminance(a.hex))[0].hex;
  const darkest = [...colors].sort((a, b) => hexLuminance(a.hex) - hexLuminance(b.hex))[0].hex;
  const buttonText = hexLuminance(accent) > 0.5 ? darkest : lightest;
  const ink = colors.find((c) => /text|headline|ink|body/i.test(c.role))?.hex ?? darkest;
  const line = colors.find((c) => /line|border|hairline|rule/i.test(c.role))?.hex ?? colors[colors.length - 1].hex;
  const buttonStep = typeScale.find((s) => /button/i.test(s.level));
  const buttonSize = buttonStep?.size ?? 15;
  const buttonRadius = /pill|999px|rounded-full|radius 999/i.test(text) ? 999 : cardRadius;
  const buttons: ButtonStyle[] = [
    {
      name: "Primary",
      background: accent,
      text: buttonText,
      border: "none",
      padding: "14px 24px",
      fontSize: buttonSize,
      radius: buttonRadius,
      hover: "Darkens 8% and lifts 1px over 200ms ease-out",
    },
    {
      name: "Secondary",
      background: "transparent",
      text: ink,
      border: `1px solid ${line}`,
      padding: "14px 22px",
      fontSize: buttonSize,
      radius: buttonRadius,
      hover: "Border and label switch to the accent over 200ms ease-out",
    },
  ];

  const breakpoints: Breakpoint[] = [
    { name: "sm", px: 640, note: "Single column, 20px side padding, tap targets at least 44px" },
    { name: "md", px: 768, note: "Mobile navigation sheet, stacked grids, reduced type scale" },
    { name: "lg", px: 1024, note: "Desktop grid, sticky elements and full type scale begin" },
    { name: "xl", px: 1280, note: "Wide 12-column layout with full side padding" },
  ];

  return { colors, fonts, typeScale, spacing, radii, buttons, breakpoints };
}

function stackFor(promptSpec: PromptSpec): StackInfo {
  const is3d = promptSpec.category === "3D / Interactive" || /WebGL|Three\.js|shader|canvas/i.test(promptSpec.prompt);
  const hasLoops = /ticker|marquee|infinite|scroll/i.test(promptSpec.prompt);
  return {
    framework: "Next.js 15 (App Router) + React 19",
    styling: "Tailwind CSS v4 + CSS custom properties",
    animation: is3d
      ? "Canvas / WebGL shader, CSS 3D transforms, requestAnimationFrame"
      : hasLoops
        ? "CSS keyframes, IntersectionObserver, requestAnimationFrame"
        : "CSS transitions, IntersectionObserver",
    cms: "Static repository data (no database needed)",
    fontSource: "Google Fonts woff2 with system fallbacks",
    hosting: "Vercel",
  };
}

/* -------------------------------------------------------------------------- */
/* Template assembly                                                          */
/* -------------------------------------------------------------------------- */

function visibleText(value: string): string {
  return value
    .replace(/\bprompt chips?\b/gi, "suggestion chips")
    .replace(/\bprompts?\b/gi, "suggestion");
}

function buildTemplate(meta: Meta): Template | null {
  const promptSpec = PROMPT_BY_ID.get(meta.id);
  if (!promptSpec) return null;
  const design = buildDesign(promptSpec);
  const rawSections = CUSTOM_SECTIONS[meta.id]
    ? customSections(meta.id, meta.slug, design.typeScale)
    : autoSections(promptSpec, meta.slug, design.typeScale);
  const sections: TemplateSection[] = rawSections.map((section) => ({
    ...section,
    name: visibleText(section.name),
    purpose: visibleText(section.purpose),
    copy: visibleText(section.copy),
    layout: {
      position: visibleText(section.layout.position),
      beside: visibleText(section.layout.beside),
      structure: visibleText(section.layout.structure),
    },
    motions: section.motions.map((motion) => ({
      ...motion,
      name: visibleText(motion.name),
      note: visibleText(motion.note),
    })),
    transitionToNext: visibleText(section.transitionToNext),
  }));
  const concept = grabBlock(promptSpec.prompt, /^CONCEPT/i, [/^LAYOUT/i]) || promptSpec.summary;
  const description = visibleText(
    [concept.replace(/\s+/g, " ").trim(), meta.expansion ?? "The full page is built from the same tokens and motion, with every section, copy block and timing stored in this repo.", "Original Remix Studio template."].join(" "),
  );

  return {
    id: meta.slug,
    slug: meta.slug,
    name: meta.name,
    category: meta.category,
    tagline: visibleText(promptSpec.summary),
    description,
    url: `https://remix-studio.example/${meta.slug}`,
    poster: "",
    video: "",
    kind: "designed",
    credit: "Original Remix Studio template, written for this library.",
    stack: stackFor(promptSpec),
    design,
    sections,
    capturedAt: CAPTURED_AT,
    sceneId: promptSpec.id,
    sourcePrompt: promptSpec.prompt,
  };
}

/** 26 original full-page templates built from the studio's design library. */
export const designedTemplates: Template[] = META.map(buildTemplate).filter(
  (template): template is Template => template !== null,
);
