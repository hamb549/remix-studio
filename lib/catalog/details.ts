import type { Category, CoreDetails, Template } from "@/lib/types";

/**
 * One place that builds the extra core-detail groups for templates that were
 * written before those groups existed. Values come from the template itself
 * (fonts, colours, sections, motion, stack) where visible, and from a
 * category-level fit otherwise.
 */

type CategoryProfile = {
  tone: string;
  personality: string[];
  audience: string;
  promise: string;
  imageStyle: string;
  videoStyle: string;
  iconStyle: string;
  libraries: string[];
  components: string[];
  doNots: string[];
};

const PROFILES: Record<Category, CategoryProfile> = {
  Restaurant: {
    tone: "Warm, sensory and unhurried",
    personality: ["Hospitable", "Crafted", "Seasonal"],
    audience: "Diners choosing where to eat tonight",
    promise: "Show the room, the plate and the welcome before the first scroll ends.",
    imageStyle: "Warm low-light food and room photos, 4:5 and 3:2 crops, close textures of ingredients.",
    videoStyle: "Short silent loop of steam, pouring and plating; poster frame carries the mood.",
    iconStyle: "Fine 1.5px line icons for menu, hours and location.",
    libraries: ["IntersectionObserver", "CSS scroll-driven animations"],
    components: ["Sticky reservation bar", "Menu tabs", "Hours and map card", "Gallery strip"],
    doNots: ["Do not hide the booking button on small screens.", "Do not autoplay sound."],
  },
  Portfolio: {
    tone: "Quiet, confident and first-person",
    personality: ["Selective", "Precise", "Personal"],
    audience: "Clients and studios reviewing recent work",
    promise: "Put the work first and make the contact step one click away.",
    imageStyle: "Large project stills on neutral ground, consistent aspect ratio per row.",
    videoStyle: "Muted case-study loops that play only while the card is in view.",
    iconStyle: "Minimal arrows and index numbers, no filled icons.",
    libraries: ["CSS grid", "IntersectionObserver"],
    components: ["Project index", "Case study rows", "About block", "Contact footer"],
    doNots: ["Do not bury the email link.", "Do not use more than two type families."],
  },
  Agency: {
    tone: "Bold, direct and outcome-led",
    personality: ["Sharp", "Ambitious", "Collaborative"],
    audience: "Marketing leads comparing partner studios",
    promise: "State the offer in one line and prove it with named results.",
    imageStyle: "High-contrast art direction with one bold focal image per section.",
    videoStyle: "Short cut-downs of hero motion, muted and looping on view.",
    iconStyle: "Geometric 2px icons and marquee marks.",
    libraries: ["IntersectionObserver", "CSS marquee"],
    components: ["Marquee strip", "Services grid", "Case study cards", "Contact call-to-action"],
    doNots: ["Do not stack more than two calls to action in one screen.", "Do not ship unlabelled decorative motion."],
  },
  SaaS: {
    tone: "Clear, calm and useful",
    personality: ["Trustworthy", "Fast", "Product-led"],
    audience: "Team leads and operators evaluating software",
    promise: "Show the product working and the price without a sales call.",
    imageStyle: "Product UI captures in real states, not decorative dashboards.",
    videoStyle: "Short screen recordings of one workflow, muted, captioned on screen.",
    iconStyle: "Consistent 1.5px UI icons in a 24px box.",
    libraries: ["IntersectionObserver", "View Transitions API"],
    components: ["Product tour", "Feature grid", "Pricing toggle", "FAQ accordion", "Sign-up form"],
    doNots: ["Do not use vague AI claims without proof.", "Do not hide pricing behind a form."],
  },
  "E-commerce": {
    tone: "Inviting, tactile and brisk",
    personality: ["Curated", "Honest", "Editorial"],
    audience: "Shoppers who buy on a phone",
    promise: "Make the product feel real in the first screen and the checkout close.",
    imageStyle: "Clean product detail shots plus one lifestyle frame per product.",
    videoStyle: "Short silent product loops; poster image stays for reduced motion.",
    iconStyle: "Thin cart, search and quantity icons.",
    libraries: ["IntersectionObserver", "CSS scroll snap"],
    components: ["Product carousel", "Quick add button", "Bundle cards", "Reviews strip"],
    doNots: ["Do not move the add-to-cart button between screens.", "Do not make product text unreadable on photos."],
  },
  "3D & Cinematic": {
    tone: "Immersive, technical and dramatic",
    personality: ["Dimensional", "Cinematic", "Precise"],
    audience: "Visitors exploring an interactive experience",
    promise: "Let the scene lead and keep controls obvious for every input.",
    imageStyle: "Hero frame grabs from the 3D scene with depth and one light source.",
    videoStyle: "Short render loop; a static poster stands in for reduced motion.",
    iconStyle: "Sparse overlay controls with clear labels.",
    libraries: ["Three.js or WebGL", "requestAnimationFrame", "IntersectionObserver"],
    components: ["Scene canvas", "Scroll timeline", "Loading progress", "Motion toggle"],
    doNots: ["Do not block scroll until the scene loads.", "Do not run the render loop off screen."],
  },
  Editorial: {
    tone: "Considered, literate and calm",
    personality: ["Curious", "Structured", "Timeless"],
    audience: "Readers who came for a story or archive",
    promise: "Give the text room and lead with one strong image.",
    imageStyle: "Documentary photos with generous captions and consistent column width.",
    videoStyle: "Rare, short loops inside article features.",
    iconStyle: "Type-led navigation, almost no icons.",
    libraries: ["CSS grid", "IntersectionObserver"],
    components: ["Article header", "Feature grid", "Issue archive", "Newsletter form"],
    doNots: ["Do not break long-form line length past 70 characters.", "Do not autoplay media inside articles."],
  },
  Motion: {
    tone: "Playful, kinetic and rhythmic",
    personality: ["Expressive", "Layered", "Precise"],
    audience: "Designers and brands looking at motion work",
    promise: "Show the movement first and make the timing feel intentional.",
    imageStyle: "Frame grabs that show motion blur and layered composition.",
    videoStyle: "Tight silent loops timed to the section entrance.",
    iconStyle: "Simple glyphs and playback marks.",
    libraries: ["CSS animations", "IntersectionObserver", "Web Animations API"],
    components: ["Hero reel", "Marquee", "Hover previews", "Reel index"],
    doNots: ["Do not animate more than three elements at once.", "Do not ignore prefers-reduced-motion."],
  },
  Fintech: {
    tone: "Precise, calm and factual",
    personality: ["Secure", "Transparent", "Modern"],
    audience: "People comparing financial products",
    promise: "Make fees, security and next steps plain in one screen.",
    imageStyle: "Clean data visuals and product UI; no stock handshakes.",
    videoStyle: "Short UI walkthroughs with clear labels.",
    iconStyle: "Uniform 1.5px line icons for security and payments.",
    libraries: ["IntersectionObserver", "View Transitions API"],
    components: ["Rate table", "Security proof row", "Calculator card", "Compliance footer"],
    doNots: ["Do not promise returns.", "Do not hide fees in small print."],
  },
  Travel: {
    tone: "Open, vivid and reassuring",
    personality: ["Airy", "Inviting", "Practical"],
    audience: "Travellers planning a trip on a phone",
    promise: "Show the place and the next booking step together.",
    imageStyle: "Wide destination landscapes with one portrait detail per stop.",
    videoStyle: "Slow silent pans that loop while in view.",
    iconStyle: "Map, calendar and weather line icons.",
    libraries: ["IntersectionObserver", "CSS scroll snap"],
    components: ["Destination cards", "Itinerary timeline", "Booking bar", "Map panel"],
    doNots: ["Do not hide dates and price behind multiple screens.", "Do not autoplay full video with sound."],
  },
  Fashion: {
    tone: "Assured, spare and editorial",
    personality: ["Modern", "Textural", "Confident"],
    audience: "Shoppers and stylists browsing a new drop",
    promise: "Lead with the silhouette and make size and fit easy to find.",
    imageStyle: "Full-bleed lookbook shots and tight fabric details.",
    videoStyle: "Short silent runway or fabric loops.",
    iconStyle: "Fine-line icons for bag, search and wishlist.",
    libraries: ["IntersectionObserver", "CSS scroll snap"],
    components: ["Lookbook grid", "Drop countdown", "Size guide", "Bag drawer"],
    doNots: ["Do not use playful clip art.", "Do not squeeze product photography on mobile."],
  },
  "Real Estate": {
    tone: "Composed, spacious and trustworthy",
    personality: ["Architectural", "Calm", "Grounded"],
    audience: "Buyers and renters scanning listings",
    promise: "Show the space clearly and put the viewing request within reach.",
    imageStyle: "Wide architectural photography with one floor-plan or detail image.",
    videoStyle: "Slow walkthrough loops of the space, muted.",
    iconStyle: "Property line icons for beds, area and location.",
    libraries: ["IntersectionObserver", "CSS grid"],
    components: ["Listing cards", "Gallery viewer", "Key facts row", "Viewing form"],
    doNots: ["Do not crop rooms into unreadable thumbnails.", "Do not hide the price."],
  },
  "Health & Wellness": {
    tone: "Gentle, clear and supportive",
    personality: ["Calm", "Evidence-led", "Kind"],
    audience: "People looking for care or daily habits",
    promise: "Explain the benefit simply and make the first step feel small.",
    imageStyle: "Soft natural light, people in real settings, calm colour.",
    videoStyle: "Slow breathing-paced loops, always optional.",
    iconStyle: "Round 1.5px line icons for body, mind and routines.",
    libraries: ["IntersectionObserver", "CSS animations"],
    components: ["Program cards", "Practitioner list", "Booking steps", "FAQ"],
    doNots: ["Do not make medical claims without a source.", "Do not use alarm-red accents."],
  },
  Automotive: {
    tone: "Engineered, bold and fast",
    personality: ["Dynamic", "Technical", "Exact"],
    audience: "Enthusiasts and buyers researching a vehicle",
    promise: "Put the machine in motion and show real numbers.",
    imageStyle: "Low-angle vehicle photography with clean spec panels.",
    videoStyle: "Short engine or drive-by loops with poster fallback.",
    iconStyle: "Bold gauge and spec icons.",
    libraries: ["IntersectionObserver", "requestAnimationFrame"],
    components: ["Model showcase", "Spec sheet", "Configurator row", "Book a drive form"],
    doNots: ["Do not blur performance numbers.", "Do not run heavy video off screen."],
  },
};

function hexList(template: Template): string {
  return template.design.colors
    .slice(0, 4)
    .map((color) => `${color.name} ${color.hex}`)
    .join(", ");
}

function fontList(template: Template): string {
  return template.design.fonts.map((font) => font.family).join(" and ") || "one display and one text family";
}

function motionList(template: Template): string {
  const names = new Set<string>();
  for (const section of template.sections) {
    for (const motion of section.motions) names.add(motion.name);
  }
  return [...names].slice(0, 3).join(", ");
}

export function deriveCore(template: Template): CoreDetails {
  const profile = PROFILES[template.category] ?? PROFILES.Agency;
  const sectionNames = template.sections.map((section) => section.name);
  const sectionText = sectionNames.join(" ").toLowerCase();
  const components = [...profile.components];
  if (/pricing|plan/.test(sectionText) && !components.some((item) => /pricing/i.test(item))) components.push("Pricing cards");
  if (/faq|question/.test(sectionText) && !components.some((item) => /faq/i.test(item))) components.push("FAQ accordion");
  if (/hero|header|nav/.test(sectionText)) components.unshift("Sticky header and hero");

  const motion = motionList(template);
  const palette = hexList(template);
  const fonts = fontList(template);
  const observed = template.kind === "live";

  return {
    brandVoice: {
      tone: profile.tone,
      personality: profile.personality,
      audience: profile.audience,
      promise: profile.promise,
    },
    mediaPlan: {
      images: `${profile.imageStyle} Palette in use: ${palette}.`,
      video: `${profile.videoStyle}${motion ? ` Motion keys: ${motion}.` : ""}`,
      icons: profile.iconStyle,
      logo: `One clean wordmark in ${template.design.fonts[0]?.family ?? "the display face"}, set in ${template.design.colors[0]?.hex ?? "the ink colour"}.`,
    },
    accessibility: {
      contrast: `Text pairs use ${template.design.colors[0]?.name ?? "base"} and ${template.design.colors[1]?.name ?? "ink"} at 4.5:1 or more; check any accent on light surfaces.`,
      keyboard: "Every link, button, tab and form field has a visible focus ring and follows page order.",
      reducedMotion: "With prefers-reduced-motion, entrances become instant and video stays on its poster.",
      altText: "Decorative media is hidden; every meaningful image gets a short description of what it shows.",
    },
    seo: {
      title: `${template.name} — ${template.category} website template`,
      description: template.tagline,
      keywords: [template.category.toLowerCase(), template.kind ?? "template", template.stack.framework, ...sectionNames.slice(0, 3).map((name) => name.toLowerCase())],
    },
    components,
    responsive: template.design.breakpoints.map((breakpoint) => `${breakpoint.name} ${breakpoint.px}px: ${breakpoint.note}`),
    libraries: [...new Set([template.stack.animation, ...profile.libraries].filter(Boolean))],
    doNots: profile.doNots,
    origin: observed ? "observed" : "filled",
  };
}

/** Adds the core-detail groups without touching existing values. */
export function withCoreDetails(template: Template): Template {
  return template.core ? template : { ...template, core: deriveCore(template) };
}
