import type { BrandKitRecord, Category, RemixContent, RemixService } from "@/lib/types";
import { contactFromLinks } from "@/lib/brand";

/**
 * Deterministic local copy generator.
 *
 * No randomness, no lorem ipsum, no network. The same brand and template always
 * produce the same copy, and every line is meant to be edited by the user.
 */

type BrandInput = Pick<
  BrandKitRecord,
  "name" | "tagline" | "description" | "category" | "audience" | "cta" | "links"
>;

function hash(input: string): number {
  let value = 5381;
  for (let index = 0; index < input.length; index += 1) {
    value = (value * 33 + input.charCodeAt(index)) | 0;
  }
  return Math.abs(value);
}

function pick<T>(items: T[], seed: string): T {
  return items[hash(seed) % items.length];
}

const HEADLINES: Record<Category, string[]> = {
  Restaurant: [
    "Dinner, cooked this morning.",
    "A short menu. A long table.",
    "Seasonal plates, six nights a week.",
    "Come hungry. Stay late.",
  ],
  Portfolio: [
    "Work that holds up in daylight.",
    "Interfaces with a pulse.",
    "Pictures that ask a question.",
    "Selected work, 2021 to now.",
  ],
  Agency: [
    "Brands built to be remembered.",
    "Strategy you can put on a wall.",
    "Design with a point of view.",
    "Small team. Long attention span.",
  ],
  SaaS: [
    "One metric. One truth.",
    "Numbers your team can trust.",
    "Less dashboard, more decision.",
    "Set it once. Trust it everywhere.",
  ],
  "E-commerce": [
    "Made by hand, in small batches.",
    "Objects worth keeping.",
    "Every piece, a little different.",
    "Buy less. Choose well.",
  ],
  "3D & Cinematic": [
    "Form follows feeling.",
    "Light, space and concrete.",
    "Worlds built frame by frame.",
    "Cinema for the built world.",
  ],
  Editorial: [
    "Ideas that ask for a slow read.",
    "Long stories, carefully set.",
    "On craft, cities and design.",
    "Words worth the paper.",
  ],
  Motion: [
    "The first four seconds, earned.",
    "Type that refuses to sit still.",
    "Titles with a heartbeat.",
    "Motion with a reason.",
  ],
  Fintech: [
    "Small change, quietly working.",
    "Money, made clear.",
    "Save without thinking about it.",
    "A calmer place for your cash.",
  ],
  Travel: [
    "Go the long way.",
    "Slow routes, small groups.",
    "The map is the trip.",
    "A week that moves at walking pace.",
  ],
  Fashion: [
    "Cut for the long evening.",
    "Made to be worn for years.",
    "A small collection, made slowly.",
    "Quiet clothes with a clear line.",
  ],
  "Real Estate": [
    "A home with room to breathe.",
    "Quiet streets, considered spaces.",
    "Find your next address.",
    "Homes shown clearly, priced honestly.",
  ],
  "Health & Wellness": [
    "Feel better, one small step at a time.",
    "Care that fits your day.",
    "Steadier nights. Calmer days.",
    "A plan you can actually keep.",
  ],
  Automotive: [
    "Built for the long road.",
    "Every number, earned.",
    "The drive is the point.",
    "Engineered to feel alive.",
  ],
};

const SUBHEADS: Record<Category, string[]> = {
  Restaurant: [
    "A small room, a short menu and produce from people we know. Walk-ins welcome at the bar.",
    "Open for dinner, Tuesday to Saturday. The menu changes when the market does.",
    "Cooking that stays close to the ingredient. No long list, no noise.",
  ],
  Portfolio: [
    "Independent practice working with studios, founders and cultural clients.",
    "Selected projects from the last four years, with the thinking behind each one.",
    "Available for collaborations and commissions from next season.",
  ],
  Agency: [
    "We build identities and websites for teams that plan in years, not quarters.",
    "Strategy, design and build, delivered by one small senior team.",
    "Four people, no handovers, no account layer.",
  ],
  SaaS: [
    "Define a metric once and use it in dashboards, alerts and the API.",
    "Built for teams whose numbers stopped matching the warehouse.",
    "Start free in an afternoon. No credit card, no sales call.",
  ],
  "E-commerce": [
    "Each piece is made in the studio, fired twice and packed by hand.",
    "Small runs, honest materials and a small range that stays in stock.",
    "Worldwide shipping, wrapped properly, no plastic.",
  ],
  "3D & Cinematic": [
    "Visual studies for architects, developers and film teams.",
    "Modelled, lit and rendered in house.",
    "A slow, deliberate approach to spaces that do not exist yet.",
  ],
  Editorial: [
    "An independent journal about design, craft and the people behind it.",
    "Four issues a year, printed on uncoated paper.",
    "Reporting that takes the time it needs.",
  ],
  Motion: [
    "Title design and brand films for studios and festivals.",
    "Design, direction and sound in one room.",
    "A reel that moves because the story needs it to.",
  ],
  Fintech: [
    "A simple account that rounds up everyday spending into a high-yield vault.",
    "Rates and fees in plain words, with no monthly charge and no surprise terms.",
    "Built with regulated partners, so your money stays protected and easy to reach.",
  ],
  Travel: [
    "Small-group rail and coast trips for eight people at most, planned at a human pace.",
    "Every route includes local stays, slow trains and time to stay put.",
    "No discount badges, no countdown timers. Just clear dates and honest prices.",
  ],
  Fashion: [
    "A small atelier making a seasonal collection in natural cloth, cut and finished by hand.",
    "Twelve looks, made in short runs so every piece gets the time it needs.",
    "Quiet tailoring for evenings, weekends and the years in between.",
  ],
  "Real Estate": [
    "Thoughtful homes in quiet streets, with plans, surveys and running costs shown up front.",
    "Local agents who know every street, and viewings you can book in a day.",
    "Homes chosen for light, space and a sense of place, priced without games.",
  ],
  "Health & Wellness": [
    "Gentle programmes and real practitioners for sleep, movement and calm, built around a normal week.",
    "Start with five simple questions and get matched to the right guide.",
    "Practical care that meets you where you are, in person or at home.",
  ],
  Automotive: [
    "Instant torque, a planted chassis and a cabin made for distance.",
    "Book a drive with a local dealer and take the route you like.",
    "Clear specs, honest pricing and service that keeps it on the road.",
  ],
};

const ABOUT: Record<Category, string[]> = {
  Restaurant: [
    "We cook what the season gives us and keep the list small on purpose.",
    "It started as a two-person kitchen and still cooks the way it did on day one: carefully, and not too fast.",
    "Plates are made to be shared, and the wine list stays close to growers we know.",
  ],
  Portfolio: [
    "The studio takes on a small number of clients each year, usually identity, product or editorial work.",
    "The work is quiet on the surface and rigorous underneath: research first, then shape.",
    "You work with the person who does the work, from the first call to the launch.",
  ],
  Agency: [
    "We listen, decide one idea, then build it properly.",
    "The work happens in three phases: listen, decide, build. No decks that do not ship.",
    "We build identities and websites that survive a change of team, tool or fad.",
  ],
  SaaS: [
    "It gives product teams one place to define, version and trust their metrics.",
    "It connects to the warehouse and keeps definitions under version control.",
    "It replaces the spreadsheet of metric definitions that nobody trusts.",
  ],
  "E-commerce": [
    "The studio makes objects for daily use, in runs of twenty or fewer.",
    "Everything is thrown, fired and glazed in one room, so no two pieces are identical.",
    "We sell directly, pack carefully and keep the range short.",
  ],
  "3D & Cinematic": [
    "The studio builds visual worlds for architecture, property and film, all modelled and lit in house.",
    "A render is treated like a film frame: camera, light, weather and time.",
    "We work slowly with a small number of clients, from the first sketch to the final frame.",
  ],
  Editorial: [
    "It is an independent journal about the way things are made.",
    "It publishes long-form reporting, interviews and photo essays four times a year.",
    "The pages stay quiet so the writing and the pictures can do the work.",
  ],
  Motion: [
    "The studio designs titles, brand films and sound for screens of every size.",
    "It builds motion systems, not one-off clips: type, timing and sound that repeat.",
    "We work with directors, studios and festivals from treatment to delivery.",
  ],
  Fintech: [
    "The account rounds up everyday purchases and moves the change into a savings vault.",
    "Payday surplus can sweep across automatically, and saving pauses when funds run low.",
    "Everything is shown in one calm balance card, with clear rates and no hidden fees.",
  ],
  Travel: [
    "The studio plans small-group rail and coast trips, from the first train to the last night.",
    "Routes are built around four to six stops, with local guides and time to walk.",
    "We keep groups at eight people or fewer so every day stays flexible.",
  ],
  Fashion: [
    "The atelier designs and makes each collection in its own studio, in short runs.",
    "Natural cloth is cut, sewn and finished by a small team, with repairs offered for life.",
    "Collections stay small so every look can be properly made.",
  ],
  "Real Estate": [
    "The agency handles sales and lettings for a small set of characterful homes.",
    "Every listing includes a full home report: floor plan, survey notes and running costs.",
    "Agents live locally and visit every home before it goes on the market.",
  ],
  "Health & Wellness": [
    "The practice brings together practitioners for sleep, movement and stress care under one roof.",
    "Programmes last four weeks and fit around work and family.",
    "Sessions are guided by qualified practitioners and reviewed every week.",
  ],
  Automotive: [
    "The range is built around one platform: efficient, fast and safe on every trim.",
    "Every dealer holds demonstration models for a proper test drive.",
    "Service plans and parts are handled by the same team that built the car.",
  ],
};

const SERVICES: Record<Category, RemixService[]> = {
  Restaurant: [
    { title: "Oysters and chilled seafood", description: "Six on the half shell, lemon, rye and butter." },
    { title: "One seasonal main", description: "Whatever the market had this morning, cooked simply." },
    { title: "Something sweet", description: "One dessert, changed weekly, made in the kitchen." },
  ],
  Portfolio: [
    { title: "Brand identity", description: "Wordmark, type, colour and the rules that keep them together." },
    { title: "Product interfaces", description: "Flows, screens and prototypes ready for engineering." },
    { title: "Website design", description: "Design and build, fast to load and easy to edit." },
  ],
  Agency: [
    { title: "Strategy", description: "One page that decides what the brand stands for." },
    { title: "Identity systems", description: "Logo, type, colour and motion, documented for real use." },
    { title: "Websites", description: "Marketing sites that load fast and age well." },
  ],
  SaaS: [
    { title: "One metric definition", description: "Versioned in Git and reviewed like code." },
    { title: "Live lineage", description: "See every dashboard and alert a change will touch." },
    { title: "Warehouse sync", description: "Query in place, with no nightly copy jobs." },
  ],
  "E-commerce": [
    { title: "Cups and bowls", description: "Stoneware for everyday use, glazed in small batches." },
    { title: "Vases and vessels", description: "Hand-thrown pieces for the table and the shelf." },
    { title: "Gift sets", description: "Two or three pieces, boxed and ready to send." },
  ],
  "3D & Cinematic": [
    { title: "Architectural visuals", description: "Stills for competitions, planning and launch." },
    { title: "Motion studies", description: "Short camera moves that explain a space." },
    { title: "Art direction", description: "Light, mood and materials, decided before the first frame." },
  ],
  Editorial: [
    { title: "Long reads", description: "Reporting on design, craft and the people behind it." },
    { title: "Interviews", description: "Conversations with makers, edited for clarity." },
    { title: "Photo essays", description: "Image-led stories, printed with room to breathe." },
  ],
  Motion: [
    { title: "Title sequences", description: "Openers for film, series and festivals." },
    { title: "Brand films", description: "Short films that carry the identity, not just the logo." },
    { title: "Sound design", description: "Rhythm, texture and mix, made with the picture." },
  ],
  Fintech: [
    { title: "Round-ups", description: "Every purchase rounds up and the change lands in your vault." },
    { title: "Auto-sweep", description: "Move a slice of payday surplus across without lifting a finger." },
    { title: "Pause guard", description: "Saving pauses automatically when the month gets tight." },
  ],
  Travel: [
    { title: "Rail and coast routes", description: "Nine days, six stops, one easy pace." },
    { title: "Small group departures", description: "Eight travellers at most, with a local guide on every leg." },
    { title: "Slow stays", description: "Two nights or more in each place, chosen for comfort and character." },
  ],
  Fashion: [
    { title: "Seasonal collection", description: "Twelve looks cut in natural cloth and finished by hand." },
    { title: "Made to order", description: "Choose your size and cloth; we cut and sew it for you." },
    { title: "Repairs for life", description: "Free repairs on every piece, for as long as you wear it." },
  ],
  "Real Estate": [
    { title: "Featured homes", description: "A short list of homes that passed our survey check." },
    { title: "Full home reports", description: "Plans, surveys and running costs in one place." },
    { title: "Viewings in a day", description: "Book and visit the same week, with a local agent." },
  ],
  "Health & Wellness": [
    { title: "Sleep reset", description: "Four weeks of simple habits for steadier nights." },
    { title: "Daily movement", description: "Short guided sessions for every body and schedule." },
    { title: "Stress care", description: "Practical tools and check-ins with a practitioner." },
  ],
  Automotive: [
    { title: "Model showcase", description: "Every trim and colour, with real performance numbers." },
    { title: "Spec sheet", description: "Range, charge time, safety and running costs." },
    { title: "Book a drive", description: "Pick a dealer and a time; we bring the car." },
  ],
};

const CTA_DEFAULTS: Record<Category, string> = {
  Restaurant: "Book a table",
  Portfolio: "Start a project",
  Agency: "Start a project",
  SaaS: "Start free",
  "E-commerce": "Shop the collection",
  "3D & Cinematic": "Start a project",
  Editorial: "Subscribe",
  Motion: "Play the reel",
  Fintech: "Open an account",
  Travel: "Plan my trip",
  Fashion: "Shop the collection",
  "Real Estate": "Book a viewing",
  "Health & Wellness": "Start your plan",
  Automotive: "Book a drive",
};

const CATEGORY_NOUN: Record<Category, string> = {
  Restaurant: "restaurant",
  Portfolio: "studio",
  Agency: "agency",
  SaaS: "product",
  "E-commerce": "shop",
  "3D & Cinematic": "studio",
  Editorial: "journal",
  Motion: "studio",
  Fintech: "app",
  Travel: "travel company",
  Fashion: "atelier",
  "Real Estate": "estate agency",
  "Health & Wellness": "wellness practice",
  Automotive: "car maker",
};

export function generateContent(
  brand: BrandInput,
  templateSlug: string,
  variant = 0,
): RemixContent {
  const seed = `${brand.name}|${brand.category}|${templateSlug}|${variant}`;
  const name = brand.name.trim() || "Your brand";
  const category = brand.category;
  const audience = brand.audience.trim();
  const description = brand.description.trim();

  const headline = pick(HEADLINES[category], `${seed}-h`);
  const tagline = brand.tagline.trim();
  const taglineSentence = tagline
    ? /[.!?]$/.test(tagline)
      ? `${tagline} `
      : `${tagline}. `
    : "";
  const seedWords = `${taglineSentence}${pick(SUBHEADS[category], `${seed}-s`)}`;

  const aboutParts = [
    description
      ? `${name} is a ${CATEGORY_NOUN[category]}. ${description}`
      : `${name} is a ${CATEGORY_NOUN[category]}.`,
    pick(ABOUT[category], `${seed}-a`),
    audience ? `Made for ${audience}.` : "",
  ].filter(Boolean);

  const contact = contactFromLinks(brand.links ?? []);
  const ctaLabel = brand.cta.trim() || CTA_DEFAULTS[category];

  return {
    headline,
    subheadline: seedWords,
    about: aboutParts.join(" "),
    services: SERVICES[category].map((service) => ({ ...service })),
    ctaLabel,
    contact,
  };
}

/** Single-field regeneration keeps the other edited lines intact. */
export function generateField(
  field: "headline" | "subheadline" | "about" | "services",
  brand: BrandInput,
  templateSlug: string,
  current: RemixContent,
): Partial<RemixContent> {
  // Deterministic variation: each press moves to the next wording bank.
  const variant = (current.headline.length + current.about.length) % 4;
  const base = generateContent(brand, templateSlug, variant);
  switch (field) {
    case "headline":
      return { headline: base.headline };
    case "subheadline":
      return { subheadline: base.subheadline };
    case "about":
      return { about: base.about };
    case "services":
      return { services: base.services };
    default:
      return current;
  }
}

/** Short text for the review step and cards. */
export function copySummary(content: RemixContent): string {
  return content.headline || content.subheadline || "Untitled remix";
}
