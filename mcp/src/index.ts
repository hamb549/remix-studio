#!/usr/bin/env node
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

import { createMcpServer } from "@/lib/mcp/server";
import { localDataPath } from "./local-store.js";

const baseUrl =
  process.env.REMIX_STUDIO_APP_URL?.replace(/\/$/, "") ?? "http://localhost:3000";

async function main(): Promise<void> {
  // Imported here so the env var is read at start, not while bundling.
  const { createLocalStore } = await import("./local-store.js");
  const store = createLocalStore();
  const server = createMcpServer({ store, baseUrl });
  const transport = new StdioServerTransport();

  await server.connect(transport);
  process.stderr.write(
    `[remix-studio-mcp] ready. local writes: ${localDataPath()}, preview base: ${baseUrl}\n`,
  );
}

main().catch((error) => {
  process.stderr.write(
    `[remix-studio-mcp] failed to start: ${error instanceof Error ? error.message : String(error)}\n`,
  );
  process.exit(1);
});
