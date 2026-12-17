import { rebuildLiveIndex } from "./store";

async function main(): Promise<void> {
  await rebuildLiveIndex();
  console.log("Rebuilt lib/catalog/live.ts from /catalog.");
}

void main();
