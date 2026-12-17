import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { randomUUID } from "node:crypto";

export type QueueItem = {
  id: string;
  url: string;
  status: "pending" | "done" | "failed";
  addedAt: string;
  note?: string;
};

const FILE = join(process.cwd(), "data", "extraction-queue.json");
const MAX_PENDING = 30;

export async function readQueue(): Promise<QueueItem[]> {
  try {
    const parsed = JSON.parse(await readFile(FILE, "utf8")) as { items?: QueueItem[] };
    return Array.isArray(parsed.items) ? parsed.items : [];
  } catch {
    return [];
  }
}

export async function addToQueue(rawUrl: string): Promise<QueueItem> {
  let url: URL;
  try {
    url = new URL(rawUrl.trim());
  } catch {
    throw new Error("That is not a valid link.");
  }
  if (!/^https?:$/.test(url.protocol)) {
    throw new Error("Use an http or https link.");
  }

  const items = await readQueue();
  const normalised = `${url.origin}${url.pathname}`.replace(/\/$/, "");
  const duplicate = items.find(
    (item) =>
      item.status === "pending" &&
      item.url.replace(/\/$/, "").toLowerCase() === normalised.toLowerCase(),
  );
  if (duplicate) return duplicate;

  if (items.filter((item) => item.status === "pending").length >= MAX_PENDING) {
    throw new Error("The queue is full. Run the extractor to clear it.");
  }

  const item: QueueItem = {
    id: randomUUID(),
    url: normalised,
    status: "pending",
    addedAt: new Date().toISOString(),
  };

  const next = [item, ...items].slice(0, 100);
  try {
    await mkdir(dirname(FILE), { recursive: true });
    await writeFile(FILE, `${JSON.stringify({ items: next }, null, 2)}\n`, "utf8");
  } catch {
    throw new Error(
      "The queue file is read-only on this host. Run `npm run extract -- <url>` on your machine instead.",
    );
  }

  return item;
}
