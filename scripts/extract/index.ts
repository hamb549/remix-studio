import { mkdir, readFile } from "node:fs/promises";
import { join, resolve } from "node:path";

import { acceptCookies, NAV_TIMEOUT, openSession } from "./browser";
import { readPage, toTemplate, type RawPage } from "./analyze";
import { captureFullPage, capturePoster, captureVideo } from "./capture";
import { robotsAllows } from "./robots";
import {
  PUBLIC_DIR,
  slugFromUrl,
  updateQueue,
  writeTemplate,
} from "./store";
import { CATEGORIES, type Category } from "@/lib/types";

type Job = { url: string; category: Category; slug?: string; name?: string };

function parseArgs(argv: string[]): { jobs: Job[]; batch: string | null } {
  const args = [...argv];
  let batch: string | null = null;
  let category: string | null = null;
  let slug: string | undefined;
  let name: string | undefined;
  let url: string | null = null;

  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (arg === "--batch") {
      batch = args[++index] ?? null;
    } else if (arg === "--category" || arg === "-c") {
      category = args[++index] ?? null;
    } else if (arg === "--slug") {
      slug = args[++index];
    } else if (arg === "--name") {
      name = args[++index];
    } else if (!arg.startsWith("-")) {
      url = arg;
    }
  }

  if (batch) return { jobs: [], batch };

  if (!url) {
    throw new Error(
      "Usage: npm run extract -- <url> --category <category> [--slug name] [--name \"Site name\"]\n" +
        `Categories: ${CATEGORIES.join(", ")}`,
    );
  }

  if (!category) throw new Error(`--category is required. One of: ${CATEGORIES.join(", ")}.`);
  if (!CATEGORIES.includes(category as Category)) {
    throw new Error(`Unknown category "${category}". Use one of: ${CATEGORIES.join(", ")}.`);
  }

  return { jobs: [{ url, category: category as Category, slug, name }], batch: null };
}

async function jobsFromBatch(file: string): Promise<Job[]> {
  const text = await readFile(resolve(file), "utf8");
  const jobs: Job[] = [];

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.replace(/(^|\s)#.*$/, "").trim();
    if (!line) continue;
    const [categoryRaw, urlRaw, nameRaw] = line.split("|").map((part) => part.trim());
    if (!categoryRaw || !urlRaw) {
      console.warn(`[batch] skipped malformed line: ${line}`);
      continue;
    }
    if (!CATEGORIES.includes(categoryRaw as Category)) {
      console.warn(`[batch] skipped "${categoryRaw}" (unknown category) in: ${line}`);
      continue;
    }
    jobs.push({
      category: categoryRaw as Category,
      url: urlRaw,
      name: nameRaw || undefined,
    });
  }
  return jobs;
}

type Result = {
  url: string;
  ok: boolean;
  slug?: string;
  sections?: number;
  colors?: number;
  typeSteps?: number;
  videoKb?: number;
  reason?: string;
};

async function extractOne(job: Job, usedSlugs: Set<string>): Promise<Result> {
  const started = Date.now();
  console.log(`\n[extract] ${job.url} (${job.category})`);

  const robots = await robotsAllows(job.url);
  if (!robots.allowed) {
    console.warn(`[skip] ${robots.reason}`);
    await updateQueue(job.url, "failed", `robots.txt: ${robots.reason}`);
    return { url: job.url, ok: false, reason: robots.reason };
  }

  let slug = job.slug || slugFromUrl(job.url);
  while (usedSlugs.has(slug)) slug = `${slug}-2`;
  usedSlugs.add(slug);

  const session = await openSession();
  const { page } = session;
  const headers: Record<string, string> = {};

  try {
    const response = await page.goto(job.url, {
      waitUntil: "domcontentloaded",
      timeout: NAV_TIMEOUT,
    });
    if (!response) throw new Error("No response from the site.");
    if (response.status() >= 400) {
      throw new Error(`HTTP ${response.status()} from the site.`);
    }
    Object.assign(headers, response.headers());

    await page.waitForTimeout(2500);
    await acceptCookies(page);

    // Nudge lazy content, then return to the top for the poster.
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(700);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);

    const raw: RawPage = await readPage(page);
    await mkdir(PUBLIC_DIR, { recursive: true });

    const poster = `/previews/${slug}.jpg`;
    const fullPage = `/previews/${slug}-full.jpg`;
    const video = `/previews/${slug}.mp4`;
    const videoMaster = `/previews/${slug}-master.mp4`;

    console.log(`  page: ${raw.sections.length} sections, ${raw.colors.length} colours, ${raw.fonts.length} fonts`);
    await capturePoster(page, join(PUBLIC_DIR, `${slug}.jpg`));
    const hasFullPage = await captureFullPage(page, join(PUBLIC_DIR, `${slug}-full.jpg`));
    const videoResult = await captureVideo(
      page,
      join(PUBLIC_DIR, `${slug}.mp4`),
      join(PUBLIC_DIR, `${slug}-master.mp4`),
    );

    const capturedAt = new Date().toISOString();
    const template = toTemplate(raw, {
      category: job.category,
      slug,
      name: job.name,
      headers,
      poster,
      fullPage,
      video,
      videoMaster,
      capturedAt,
    });

    await writeTemplate(template, hasFullPage);
    await updateQueue(job.url, "done", slug);
    await session.close();

    console.log(
      `  saved ${slug}.json · ${template.design.colors.length} colours · ${template.design.typeScale.length} type steps · ${template.sections.length} sections · card video ${Math.round(videoResult.cardBytes / 1024)} kB · ${Math.round((Date.now() - started) / 1000)}s`,
    );

    return {
      url: job.url,
      ok: true,
      slug,
      sections: template.sections.length,
      colors: template.design.colors.length,
      typeSteps: template.design.typeScale.length,
      videoKb: Math.round(videoResult.cardBytes / 1024),
    };
  } catch (error) {
    const message = (error as Error).message.split("\n")[0];
    console.error(`  failed: ${message}`);
    await updateQueue(job.url, "failed", message);
    await session.close();
    return { url: job.url, ok: false, reason: message };
  }
}

async function main(): Promise<void> {
  const { jobs, batch } = parseArgs(process.argv.slice(2));
  const list = batch ? await jobsFromBatch(batch) : jobs;
  if (list.length === 0) {
    console.error("No URLs to extract.");
    process.exit(1);
  }

  const usedSlugs = new Set<string>();
  const results: Result[] = [];
  for (const job of list) {
    results.push(await extractOne(job, usedSlugs));
  }

  console.log("\n=== Summary ===");
  for (const result of results) {
    console.log(
      result.ok
        ? `OK   ${result.slug}  (${result.colors} colours, ${result.typeSteps} type steps, ${result.sections} sections, ${result.videoKb} kB)`
        : `FAIL ${result.url}  ${result.reason ?? ""}`,
    );
  }

  if (results.some((result) => !result.ok)) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
