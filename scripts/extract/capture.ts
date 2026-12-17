import { execFile } from "node:child_process";
import { mkdtemp, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import { createRequire } from "node:module";
import type { Page } from "playwright";
import sharp from "sharp";

const run = promisify(execFile);
const require = createRequire(import.meta.url);

function ffmpegPath(): string {
  const mod = require("@ffmpeg-installer/ffmpeg") as { path: string };
  return mod.path;
}

export const FPS = 25;
export const FRAMES = 150; // 6 seconds
export const MAX_VIDEO_BYTES = 1_450_000;

export async function capturePoster(page: Page, outFile: string): Promise<void> {
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(700);
  const png = await page.screenshot({ type: "png", scale: "css" });
  await sharp(png)
    .resize(1440, 900, { fit: "cover", position: "top" })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(outFile);
}

export async function captureFullPage(page: Page, outFile: string): Promise<boolean> {
  try {
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    if (height > 14_000) {
      console.warn(`  full-page capture skipped: page is ${height}px tall`);
      return false;
    }
    const png = await page.screenshot({ fullPage: true, type: "png", timeout: 45_000, scale: "css" });
    await sharp(png)
      .resize({ width: 1440, withoutEnlargement: true })
      .jpeg({ quality: 68, mozjpeg: true })
      .toFile(outFile);
    return true;
  } catch (error) {
    console.warn(`  full-page capture skipped: ${(error as Error).message.split("\n")[0]}`);
    return false;
  }
}

async function encode(
  framesDir: string,
  pattern: string,
  outFile: string,
  size: string,
  crf: number,
): Promise<void> {
  await run(
    ffmpegPath(),
    [
      "-y",
      "-framerate",
      String(FPS),
      "-i",
      join(framesDir, pattern),
      "-vf",
      `scale=${size}:flags=lanczos,format=yuv420p`,
      "-c:v",
      "libx264",
      "-preset",
      "medium",
      "-crf",
      String(crf),
      "-r",
      String(FPS),
      "-an",
      "-movflags",
      "+faststart",
      outFile,
    ],
    { timeout: 120_000 },
  );
}

export type VideoResult = {
  cardBytes: number;
  masterBytes: number;
  frames: number;
  crf: number;
};

/**
 * Scroll the page top to bottom, shoot one frame per step at 25fps, then encode
 * two cuts: 1440x900 for the study page and 720x450 for the gallery card.
 */
export async function captureVideo(
  page: Page,
  cardFile: string,
  masterFile: string,
): Promise<VideoResult> {
  const framesDir = await mkdtemp(join(tmpdir(), "remix-frames-"));
  try {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);

    const { scrollHeight, innerHeight } = await page.evaluate(() => ({
      scrollHeight: document.documentElement.scrollHeight,
      innerHeight: window.innerHeight,
    }));
    const distance = Math.max(0, scrollHeight - innerHeight);

    const easeInOut = (value: number) => (value < 0.5 ? 4 * value ** 3 : 1 - (-2 * value + 2) ** 3 / 2);

    for (let index = 0; index < FRAMES; index += 1) {
      const progress = index / (FRAMES - 1);
      const y = Math.round(distance * easeInOut(progress));
      await page.evaluate((scrollY) => window.scrollTo(0, scrollY), y);
      await page.waitForTimeout(index % 25 === 0 ? 80 : 15);
      await page.screenshot({
        path: join(framesDir, `frame-${String(index + 1).padStart(4, "0")}.png`),
        type: "png",
        scale: "css",
      });
    }

    const pattern = "frame-%04d.png";
    let crf = 30;
    await encode(framesDir, pattern, masterFile, "1440:900", crf);
    let size = (await stat(masterFile)).size;

    while (size > MAX_VIDEO_BYTES && crf < 38) {
      crf += 2;
      await encode(framesDir, pattern, masterFile, "1440:900", crf);
      size = (await stat(masterFile)).size;
    }

    await encode(framesDir, pattern, cardFile, "720:450", Math.max(crf, 30));
    const cardBytes = (await stat(cardFile)).size;

    return { cardBytes, masterBytes: size, frames: FRAMES, crf };
  } finally {
    await rm(framesDir, { recursive: true, force: true });
  }
}
