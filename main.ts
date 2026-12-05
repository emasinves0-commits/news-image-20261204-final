// The World in One Day — Friday, 4 December 2026 (v10)
// v10: 40 stories, Kyiv lead, Friday actuals, expectation deltas.
// Entry point for the make.fun bounty news-image-20261204.
//
// The finished poster ships beside this file as entry.png. Grading
// runs the entry point from an unknown working directory, so every
// path here is anchored to this module instead of the process CWD.
// Uses node:fs only — runs under both Node and Bun.

import { access, copyFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const destination = join(outputDir, "entry.png");

try {
  await access(source);
} catch {
  console.error(
    `Error: poster source not found at ${source}. ` +
      "entry.png must sit beside main.ts before this entry point runs.",
  );
  process.exit(1);
}

try {
  await mkdir(outputDir, { recursive: true });
  await copyFile(source, destination);
} catch (error) {
  console.error(`Error: could not write poster to ${destination}:`, error);
  process.exit(1);
}

console.log(`Poster written to ${destination}`);
