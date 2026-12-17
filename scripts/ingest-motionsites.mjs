/**
 * Pulls the public motionsites.ai catalog index (id, title, category, poster,
 * preview clip) and writes a compact local index for Remix Studio.
 *
 * Only public catalog metadata is stored. Prompt bodies are never stored or
 * shown. Run with: node scripts/ingest-motionsites.mjs
 */
import { writeFile } from "node:fs/promises";

const SUPABASE_URL = "https://mjofeydconwqhnyyylsd.supabase.co";
// Public publishable key that motionsites.ai ships in its own browser bundle.
const PUBLISHABLE_KEY = "sb_publishable_m58T-CGj4u5RoaWo2-1ILw_meZ7yjDk";
const PER_PAGE = 500;

/** Ordered rules: first match wins. Order matters (fashion before store, ...). */
const RULES = [
  [/restaurant|food|bakery|cafe|coffee|cocktail|ramen|kitchen|dish|menu|beverage|drink|pizza|sushi|dessert|chocolate|wine|winery|tea\b|matcha|honey|pasta|bar\b/iu, "Restaurant"],
  [/real estate|realty|property|architecture|interior|construction|rental|villa|home/iu, "Real Estate"],
  [/health|wellness|medical|clinic|dental|fitness|gym|yoga|mental|therapy|spa|beauty|skincare|pharma|hospital|nutrition|pet|mindful/iu, "Health & Wellness"],
  [/automotive|car\b|cars|vehicle|racing|motor|driving|f1/iu, "Automotive"],
  [/fintech|finance|crypto|bank|trading|invest|payment|insurance|accounting|web3|wallet|tax|defi|trade/iu, "Fintech"],
  [/travel|hotel|hospitality|tourism|flight|airline|resort|booking|trip|adventure|hiking|ski\b/iu, "Travel"],
  [/fashion|apparel|jewelry|clothing|sneaker|wear|eyewear|luxury/iu, "Fashion"],
  [/e-?co?m+erce|shop|store|product|retail|loyalty/iu, "E-commerce"],
  [/\b3d\b|webgl|three|cinematic|character|space|game|gaming|viewer|scroll-driven/iu, "3D & Cinematic"],
  [/portfolio|photograph|personal|profile|designer|resume|webgl portfolio/iu, "Portfolio"],
  [/editorial|publishing|blog|book|magazine|news|museum|culture|archive|history|storytelling/iu, "Editorial"],
  [/motion design|animation|marquee|loader|reveal|carousel|slider|hover|tabs|accordion|transition|motion\b/iu, "Motion"],
  [/saas|tech|ai\b|ai\s|\bai\b|software|app\b|dashboard|platform|developer|security|cyber|data|analytics|b2b|tool|startup|cloud|api|artificial intelligence|robotics|model|learning/iu, "SaaS"],
  [/agency|creative|studio|marketing|brand|service|design/iu, "Agency"],
];

/** Raw categories that only say "a section" get classified from the title. */
const GENERIC = new Set([
  "landing page", "landing pages", "hero", "hero section", "hero sections", "cta", "cta section",
  "footer", "footer section", "features", "features section", "pricing", "sections", "about",
  "navbar", "nav", "cards", "form", "stats", "benefits", "why us", "use case", "testimonials",
  "testimonial", "faq", "faq page", "slider", "tabs", "hover", "accordion", "component",
  "marquee", "reveal", "loader", "waitlist", "contact us", "case studies", "process", "projects",
  "services", "feature", "categories", "products", "bento", "stats", "product launch",
]);

export function cleanCategory(rawCategory, title) {
  const text = `${rawCategory || ""} ${title || ""}`;
  for (const [rule, category] of RULES) {
    if (rule.test(text)) return category;
  }
  return "Agency";
}

/** Smaller, sharper poster image for cards (images.higgs.ai resize params). */
function posterFor(url) {
  if (!url) return "";
  if (url.includes("images.higgs.ai")) {
    return url.replace(/([?&])w=\d+/, "$1w=560").replace(/([?&])q=\d+/, "$1q=72");
  }
  return url;
}

function slugFor(id) {
  return String(id).trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "");
}

async function fetchAll() {
  const rows = [];
  for (let from = 0; ; from += PER_PAGE) {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/prompts?select=id,title,category,image_preview_url,video_preview_url,is_free,created_at&order=created_at.desc&limit=${PER_PAGE}&offset=${from}`,
      {
        headers: {
          apikey: PUBLISHABLE_KEY,
          Authorization: `Bearer ${PUBLISHABLE_KEY}`,
          Prefer: "count=exact",
        },
      },
    );
    if (!response.ok) throw new Error(`Supabase ${response.status}`);
    const page = await response.json();
    rows.push(...page);
    if (page.length < PER_PAGE) break;
  }
  return rows;
}

const rows = await fetchAll();
const seen = new Set();
const records = [];

for (const row of rows) {
  const slug = slugFor(row.id);
  if (!slug || seen.has(slug)) continue;
  seen.add(slug);
  const video = row.video_preview_url || "";
  const isGif = /\.gif(\?|$)/i.test(video);
  const poster = posterFor(row.image_preview_url) || (isGif ? video : "");
  const rawCategory = row.category || "";
  const category = GENERIC.has(rawCategory.toLowerCase())
    ? cleanCategory("", row.title)
    : cleanCategory(rawCategory, "");
  records.push({
    slug,
    name: String(row.title || row.id).trim(),
    rawCategory,
    category,
    poster,
    video: isGif ? "" : video,
    gif: isGif ? video : "",
    free: Boolean(row.is_free),
    added: row.created_at ? String(row.created_at).slice(0, 10) : "",
  });
}

records.sort((a, b) => (a.added < b.added ? 1 : a.added > b.added ? -1 : a.name.localeCompare(b.name)));

const counts = {};
for (const record of records) counts[record.category] = (counts[record.category] || 0) + 1;

await writeFile(
  new URL("../lib/catalog/motionsites/records.json", import.meta.url),
  `${JSON.stringify(records)}\n`,
);

console.log(JSON.stringify({ total: records.length, withVideo: records.filter((r) => r.video).length, withGif: records.filter((r) => r.gif).length, withPoster: records.filter((r) => r.poster).length, counts }, null, 2));
