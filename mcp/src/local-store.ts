import { mkdir, readFile, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { dirname, join } from "node:path";

import type { ToolStore } from "@/lib/mcp/tools";
import type { BrandKitRecord, RemixRecord } from "@/lib/types";

type Data = {
  brandKits: BrandKitRecord[];
  remixes: RemixRecord[];
};

/**
 * Local stdio mode keeps writes in one JSON file, so no token and no database
 * are needed. Point REMIX_STUDIO_MCP_DATA at another path to change it.
 */
export function localDataPath(): string {
  return (
    process.env.REMIX_STUDIO_MCP_DATA ??
    join(homedir(), ".remix-studio", "mcp-data.json")
  );
}

export function createLocalStore(): ToolStore {
  const file = localDataPath();
  let cache: Data | null = null;

  async function read(): Promise<Data> {
    if (cache) return cache;
    try {
      const parsed = JSON.parse(await readFile(file, "utf8")) as Partial<Data>;
      cache = {
        brandKits: Array.isArray(parsed.brandKits) ? parsed.brandKits : [],
        remixes: Array.isArray(parsed.remixes) ? parsed.remixes : [],
      };
    } catch {
      cache = { brandKits: [], remixes: [] };
    }
    return cache;
  }

  async function persist(data: Data): Promise<void> {
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, `${JSON.stringify(data, null, 2)}\n`, "utf8");
    cache = data;
  }

  return {
    async listBrandKits() {
      return (await read()).brandKits.slice().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    },

    async getBrandKit(id) {
      return (await read()).brandKits.find((kit) => kit.id === id) ?? null;
    },

    async createBrandKit(kit) {
      const data = await read();
      const next: Data = {
        ...data,
        brandKits: [kit, ...data.brandKits.filter((item) => item.id !== kit.id)],
      };
      await persist(next);
      return kit;
    },

    async listRemixes() {
      return (await read()).remixes.slice().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    },

    async createRemix(remix) {
      const data = await read();
      const next: Data = {
        ...data,
        remixes: [remix, ...data.remixes.filter((item) => item.id !== remix.id)],
      };
      await persist(next);
      return remix;
    },
  };
}
