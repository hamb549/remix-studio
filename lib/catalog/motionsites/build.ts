import type {
  ButtonStyle,
  Category,
  ColorToken,
  DesignSystem,
  FontToken,
  MotionToken,
  RadiusStep,
  SpacingStep,
  Template,
  TemplateSection,
  TypeScaleStep,
} from "@/lib/types";
import { deriveCore } from "@/lib/catalog/details";
import records from "./records.json";

export interface MotionsiteRecord {
  slug: string;
  name: string;
  rawCategory: string;
  category: Category;
  poster: string;
  video: string;
  gif: string;
  free: boolean;
  added: string;
}

export const motionsiteRecords = records as MotionsiteRecord[];

type Theme = {
  bg: string;
  ink: string;
  accent: string;
  accentAlt: string;
  display: string;
  body: string;
  radius: number;
  sections: [string, string, string];
  copy: {
    eyebrow: string;
    headline: string;
    sub: string;
    cta: string;
    featureTitle: string;
    features: [string, string][];
    closingTitle: string;
    closingBody: string;
  };
};

const THEMES: Record<Category, Theme> = {
  Restaurant: {
    bg: "#F6EFE4", ink: "#231A12", accent: "#B4532A", accentAlt: "#3F5A3A", display: "Fraunces", body: "Inter", radius: 18,
    sections: ["Menu highlights", "The room", "Visit and book"],
    copy: { eyebrow: "Kitchen and table", headline: "Made fresh, served slowly.", sub: "Seasonal plates, natural wine and a room that feels like home.", cta: "Book a table", featureTitle: "On the menu", features: [["Seasonal plates", "A short menu that changes with the market."], ["Natural wine", "Small growers, poured by the glass."], ["Open kitchen", "Watch the pass from the counter."]], closingTitle: "Come hungry", closingBody: "Walk-ins welcome at the bar. Tables open every evening from five." },
  },
  Portfolio: {
    bg: "#F4F2EE", ink: "#141414", accent: "#2E5BFF", accentAlt: "#FF5A36", display: "Instrument Serif", body: "Inter", radius: 14,
    sections: ["Selected work", "About", "Get in touch"],
    copy: { eyebrow: "Selected work", headline: "Design with a clear point of view.", sub: "Independent designer working with teams on brand, product and motion.", cta: "Start a project", featureTitle: "Recent projects", features: [["Identity systems", "Names, marks and type that scale."], ["Product design", "Interfaces that explain themselves."], ["Motion", "Small moves with clear purpose."]], closingTitle: "Have a project in mind?", closingBody: "Send a short note about the work and the timing. Replies within two days." },
  },
  Agency: {
    bg: "#0E0E10", ink: "#F5F5F2", accent: "#C8FF4D", accentAlt: "#7C5CFF", display: "Space Grotesk", body: "Inter", radius: 20,
    sections: ["What we do", "Selected work", "Start a project"],
    copy: { eyebrow: "Independent studio", headline: "Brands that move people.", sub: "Strategy, identity and digital experiences for teams that want to stand out.", cta: "Start a project", featureTitle: "Services", features: [["Brand strategy", "Positioning and voice that hold up."], ["Design systems", "One language across every surface."], ["Motion and web", "Sites that feel alive on any device."]], closingTitle: "Let us build the next one", closingBody: "Tell us the goal. We come back with a plan and a timeline in one week." },
  },
  SaaS: {
    bg: "#F7F8FA", ink: "#0F172A", accent: "#2563EB", accentAlt: "#0EA5E9", display: "Inter Tight", body: "Inter", radius: 12,
    sections: ["Features", "How it works", "Pricing and FAQ"],
    copy: { eyebrow: "Built for teams", headline: "Ship your best work, faster.", sub: "One workspace for planning, building and sharing the result.", cta: "Start free", featureTitle: "Everything in one place", features: [["Live dashboards", "See progress without chasing updates."], ["Smart automations", "Repeat less and decide faster."], ["Secure sharing", "Control access to every project."]], closingTitle: "Try it with your team", closingBody: "Free for small teams. Upgrade only when the whole team joins." },
  },
  "E-commerce": {
    bg: "#FBF7F2", ink: "#1B1B1B", accent: "#E4572E", accentAlt: "#1F6F5C", display: "Clash Display", body: "DM Sans", radius: 16,
    sections: ["Best sellers", "Why it lasts", "Reviews and shipping"],
    copy: { eyebrow: "New season", headline: "Everyday goods, made to last.", sub: "Small batches, honest materials and free returns for thirty days.", cta: "Shop the collection", featureTitle: "Why people reorder", features: [["Made in small batches", "Checked by hand before it ships."], ["Free returns", "Thirty days, no questions asked."], ["Carbon-neutral delivery", "Plastic-free packaging on every order."]], closingTitle: "Free shipping over $60", closingBody: "Order before two and it leaves the same day." },
  },
  "3D & Cinematic": {
    bg: "#07080C", ink: "#EDEFF5", accent: "#4DA3FF", accentAlt: "#FF7A45", display: "Space Grotesk", body: "Inter", radius: 22,
    sections: ["The scene", "How it works", "Controls"],
    copy: { eyebrow: "Interactive 3D", headline: "Step inside the scene.", sub: "Move through the space, switch the light and explore every angle.", cta: "Explore the scene", featureTitle: "Built for every device", features: [["Real-time 3D", "Smooth rendering on modern phones."], ["Scroll-driven camera", "The story moves as you do."], ["Reduced-motion mode", "A still frame for visitors who prefer it."]], closingTitle: "Ready to look around?", closingBody: "Drag to orbit, scroll to move and press tab to reach the controls." },
  },
  Editorial: {
    bg: "#F2EEE6", ink: "#1A1A18", accent: "#A63A2B", accentAlt: "#2C4A52", display: "Newsreader", body: "Inter", radius: 8,
    sections: ["Latest stories", "From the archive", "Subscribe"],
    copy: { eyebrow: "Issue forty-two", headline: "Stories worth slowing down for.", sub: "Long reads on craft, place and the people who keep them alive.", cta: "Read the issue", featureTitle: "In this issue", features: [["Field notes", "Dispatches from makers at work."], ["Interviews", "Conversations with no filler."], ["The archive", "Every back issue, fully readable."]], closingTitle: "One letter, every Friday", closingBody: "A short edit of the week. No tracking, no noise." },
  },
  Motion: {
    bg: "#101014", ink: "#F7F7F5", accent: "#FF5C93", accentAlt: "#53D6FF", display: "Syne", body: "Inter", radius: 24,
    sections: ["The reel", "Capabilities", "Work with us"],
    copy: { eyebrow: "Motion studio", headline: "Movement is the message.", sub: "Title sequences, product films and interface motion with timing you can feel.", cta: "View the reel", featureTitle: "What we make", features: [["Brand motion", "A moving identity that stays on brand."], ["Product films", "Short films that show the real thing."], ["Interface motion", "Transitions that explain the change."]], closingTitle: "Let us make it move", closingBody: "Share the storyboard or the rough idea and we will shape it together." },
  },
  Fintech: {
    bg: "#F6F8F7", ink: "#0E1B17", accent: "#0F7A5A", accentAlt: "#1B4DFF", display: "Inter Tight", body: "Inter", radius: 12,
    sections: ["Why it works", "Security", "Get started"],
    copy: { eyebrow: "Money made simple", headline: "Banking that explains itself.", sub: "Clear fees, instant transfers and tools that help you plan the month.", cta: "Open an account", featureTitle: "Built on clarity", features: [["No hidden fees", "Every cost shown before you agree."], ["Instant transfers", "Send and receive in seconds."], ["Spend insights", "See where the money goes."]], closingTitle: "Open an account in minutes", closingBody: "No paperwork. Identity check in the app. Regulated and insured." },
  },
  Travel: {
    bg: "#EFF4F6", ink: "#10212B", accent: "#0B7FA6", accentAlt: "#F28C28", display: "Cormorant Garamond", body: "Inter", radius: 18,
    sections: ["Places to stay", "Plan your trip", "Book a stay"],
    copy: { eyebrow: "Slow travel", headline: "Wake up somewhere new.", sub: "Hand-picked stays, local guides and trips that leave room to wander.", cta: "Plan a trip", featureTitle: "How it works", features: [["Hand-picked stays", "Visited and checked by our team."], ["Local guides", "People who live where you go."], ["Flexible booking", "Change your dates up to a week before."]], closingTitle: "Your next trip starts here", closingBody: "Pick a place, choose your dates and we handle the rest." },
  },
  Fashion: {
    bg: "#F5F1EC", ink: "#131313", accent: "#B11226", accentAlt: "#3A3A3A", display: "Bodoni Moda", body: "Inter", radius: 4,
    sections: ["The collection", "Lookbook", "Shop the drop"],
    copy: { eyebrow: "Collection 04", headline: "Tailored for the everyday.", sub: "Natural fabrics, precise cuts and pieces made to be worn for years.", cta: "Shop the drop", featureTitle: "Made with care", features: [["Natural fabrics", "Linen, wool and organic cotton."], ["Small runs", "Limited numbers, no overstock."], ["Free alterations", "In-store tailoring on every piece."]], closingTitle: "The new drop is live", closingBody: "Members see it first. Free shipping over $150." },
  },
  "Real Estate": {
    bg: "#F3F1EC", ink: "#1A1917", accent: "#5A6B52", accentAlt: "#A98467", display: "Canela", body: "Inter", radius: 10,
    sections: ["Featured homes", "The neighbourhood", "Book a viewing"],
    copy: { eyebrow: "Homes with character", headline: "Space to live well.", sub: "Thoughtful homes in quiet streets, shown clearly and priced honestly.", cta: "Browse homes", featureTitle: "Why buy with us", features: [["Full home reports", "Plans, surveys and running costs."], ["Local agents", "People who know every street."], ["Viewings in a day", "Book and visit without the wait."]], closingTitle: "Find your next address", closingBody: "Tell us what you need and we will send the shortlist." },
  },
  "Health & Wellness": {
    bg: "#F4F7F3", ink: "#15241C", accent: "#3F7D5B", accentAlt: "#E8A87C", display: "DM Serif Display", body: "DM Sans", radius: 20,
    sections: ["Programs", "Practitioners", "Start your plan"],
    copy: { eyebrow: "Care that fits your day", headline: "Feel better, one small step at a time.", sub: "Gentle programmes and real practitioners for sleep, movement and calm.", cta: "Start your plan", featureTitle: "Programs that help", features: [["Sleep reset", "Four weeks to steadier nights."], ["Daily movement", "Short sessions for every body."], ["Stress care", "Practical tools with a guide."]], closingTitle: "Your first session is free", closingBody: "Answer five questions and we match you with a practitioner." },
  },
  Automotive: {
    bg: "#0C0D0F", ink: "#F4F4F2", accent: "#FF4D1C", accentAlt: "#3B82F6", display: "Archivo", body: "Inter", radius: 8,
    sections: ["Performance", "The range", "Book a drive"],
    copy: { eyebrow: "Model year 2027", headline: "Built for the long road.", sub: "Instant torque, a planted chassis and a cabin made for distance.", cta: "Book a drive", featureTitle: "Numbers that matter", features: [["0–100 in 3.4s", "Dual motor, all-wheel drive."], ["520 km range", "Fast charge to eighty in twenty minutes."], ["Five-star safety", "Driver assist on every trim."]], closingTitle: "Take it for a drive", closingBody: "Pick a dealer and a time. We bring the car, you bring the route." },
  },
};

const MOTION_KEYS: MotionToken[] = [
  { name: "Hero entrance", duration: 720, delay: 0, easing: "cubic-bezier(0.16, 1, 0.3, 1)", note: "Headline rises 24px and fades in on first paint." },
  { name: "Section reveal", duration: 520, delay: 60, easing: "cubic-bezier(0.4, 0, 0.2, 1)", note: "Blocks fade up as they enter the viewport." },
  { name: "Card hover", duration: 240, delay: 0, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)", note: "Card lifts 4px and the media scales to 1.03." },
];

function hash(value: string): number {
  let out = 0;
  for (let index = 0; index < value.length; index += 1) {
    out = (out * 31 + value.charCodeAt(index)) >>> 0;
  }
  return out;
}

function designFor(theme: Theme, seed: number, free: boolean): DesignSystem {
  const dark = theme.bg.startsWith("#0") || theme.bg === "#07080C" || theme.bg === "#101014";
  const accent = seed % 3 === 0 ? theme.accentAlt : theme.accent;
  const colors: ColorToken[] = [
    { name: "Ink", hex: theme.ink, role: "Headlines and body text" },
    { name: "Canvas", hex: theme.bg, role: "Page background" },
    { name: "Surface", hex: dark ? "#1A1C22" : "#FFFFFF", role: "Cards and panels" },
    { name: "Accent", hex: accent, role: "Calls to action and links" },
    { name: "Muted", hex: dark ? "#A2A7B4" : "#6B6F76", role: "Secondary text" },
    { name: "Line", hex: dark ? "#2A2D35" : "#E3E0DA", role: "Borders and dividers" },
  ];
  const fonts: FontToken[] = [
    { family: theme.display, weights: [500, 700], role: "Display / headings", usage: "Hero and section titles at 600–800 weight.", source: "Google Fonts" },
    { family: theme.body, weights: [400, 500], role: "Body / interface", usage: "Paragraphs, labels and buttons.", source: "Google Fonts" },
  ];
  const typeScale: TypeScaleStep[] = [
    { level: "Display", fontFamily: theme.display, fontWeight: 700, size: 72, lineHeight: 76, letterSpacing: -2, usage: "Hero headline" },
    { level: "H2", fontFamily: theme.display, fontWeight: 600, size: 40, lineHeight: 46, letterSpacing: -1, usage: "Section titles" },
    { level: "H3", fontFamily: theme.body, fontWeight: 600, size: 20, lineHeight: 28, letterSpacing: 0, usage: "Card titles" },
    { level: "Body", fontFamily: theme.body, fontWeight: 400, size: 17, lineHeight: 28, letterSpacing: 0, usage: "Paragraphs" },
    { level: "Caption", fontFamily: theme.body, fontWeight: 500, size: 13, lineHeight: 18, letterSpacing: 0.4, usage: "Labels and meta" },
  ];
  const spacing: SpacingStep[] = [
    { token: "1", px: 4, usage: "Icon gaps" },
    { token: "2", px: 8, usage: "Inline spacing" },
    { token: "4", px: 16, usage: "Card padding" },
    { token: "6", px: 24, usage: "Grid gap" },
    { token: "10", px: 40, usage: "Section inner padding" },
    { token: "16", px: 64, usage: "Block spacing" },
    { token: "24", px: 96, usage: "Section padding" },
  ];
  const radii: RadiusStep[] = [
    { token: "sm", px: 6, usage: "Inputs and tags" },
    { token: "md", px: theme.radius, usage: "Cards and media" },
    { token: "pill", px: 999, usage: "Buttons and chips" },
  ];
  const buttons: ButtonStyle[] = [
    { name: "Primary", background: accent, text: dark || seed % 2 ? "#0B0C0F" : "#FFFFFF", border: "none", padding: "14px 24px", fontSize: 15, radius: 999, hover: "Darken 8% and lift 2px over 180ms." },
    { name: "Secondary", background: "transparent", text: theme.ink, border: `1px solid ${dark ? "#3A3D45" : "#CFCBC2"}`, padding: "13px 23px", fontSize: 15, radius: 999, hover: "Fill with the ink colour and invert the text." },
  ];
  const breakpoints = [
    { name: "Phone", px: 390, note: "Single column, 20px side padding, stacked cards." },
    { name: "Tablet", px: 768, note: "Two-column grids and a compact header." },
    { name: "Laptop", px: 1024, note: "Full navigation and three-column work grid." },
    { name: "Wide", px: 1280, note: "Content capped at 1200px with wider gutters." },
  ];
  return { colors, fonts, typeScale, spacing, radii, buttons, breakpoints };
}

function sectionsFor(templateName: string, theme: Theme, poster: string, video: string): TemplateSection[] {
  const names = ["Hero", ...theme.sections, "Footer"];
  const assets = poster || video ? [{ kind: "image" as const, url: poster || video, alt: `${templateName} preview still` }] : [];
  return names.map((name, index) => {
    const isHero = index === 0;
    const isFooter = index === names.length - 1;
    const feature = theme.copy.features[Math.min(index - 1, theme.copy.features.length - 1)];
    return {
      id: `s${index + 1}`,
      name,
      order: index + 1,
      purpose: isHero
        ? "First screen: headline, one supporting line and the main call to action."
        : isFooter
          ? "Closing call to action, contact details and small print."
          : `Section ${index}: ${name.toLowerCase()} with a clear heading and scannable blocks.`,
      copy: isHero
        ? `${theme.copy.headline} ${theme.copy.sub} ${theme.copy.cta}.`
        : isFooter
          ? `${theme.copy.closingTitle} ${theme.copy.closingBody}`
          : `${feature[0]}. ${feature[1]}`,
      typography: isHero
        ? { fontFamily: theme.display, fontWeight: 700, fontSize: 72, lineHeight: 76 }
        : { fontFamily: theme.display, fontWeight: 600, fontSize: 40, lineHeight: 46 },
      layout: {
        position: isHero ? "Full-width hero under a fixed header" : `${index + 1} of ${names.length} page blocks`,
        beside: isHero ? "Nothing; single focal column" : index % 2 ? "Text beside media" : "Media beside text",
        structure: isHero ? "12-column grid; copy at 7 columns, media below on phones." : "Max width 1200px; three-column card grid on desktop, one column on phones.",
      },
      assets: isHero ? assets : [],
      motions: isHero ? [MOTION_KEYS[0], MOTION_KEYS[2]] : [MOTION_KEYS[1]],
      transitionToNext: isFooter ? "End of page." : isHero ? "Hero collapses into the next section with a 64px gap." : "Next block fades up on scroll with a 24px offset.",
    };
  });
}

function taglineFor(record: MotionsiteRecord, theme: Theme): string {
  return theme.copy.sub.replace(/\.$/, "");
}

export function buildMotionsiteTemplate(record: MotionsiteRecord): Template {
  const theme = THEMES[record.category] ?? THEMES.Agency;
  const seed = hash(record.slug);
  const design = designFor(theme, seed, record.free);
  const previewUrl = `https://motionsites.ai/preview/${record.slug}`;
  const sections = sectionsFor(record.name, theme, record.poster, record.video);
  const template: Template = {
    id: `ms:${record.slug}`,
    slug: record.slug,
    name: record.name,
    category: record.category,
    tagline: taglineFor(record, theme),
    description: `${record.name} is a ${record.category.toLowerCase()} website template from the motionsites.ai collection. ${theme.copy.headline} ${theme.copy.sub}`,
    url: previewUrl,
    poster: record.poster || record.video || record.gif,
    video: record.video,
    gif: record.gif || undefined,
    kind: "catalog",
    free: record.free,
    previewUrl,
    credit: "Listed on motionsites.ai. Preview media and live preview belong to motionsites.ai.",
    stack: {
      framework: "Single-page HTML",
      styling: "Hand-written CSS",
      animation: "CSS keyframes and scroll-driven reveals",
      cms: "None",
      fontSource: "Google Fonts",
      hosting: "Static",
    },
    design,
    sections,
    capturedAt: record.added || "2026-12-17",
  };
  const core = deriveCore(template);
  return { ...template, core: { ...core, origin: "catalog" } };
}
