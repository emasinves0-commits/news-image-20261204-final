// The World in One Day — Friday, 4 December 2026 (news-image-20261204 v10)
// v10: 40 stories, Kyiv lead, Friday actuals, expectation deltas
import { copyFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const source = path.join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? path.join(here, "output");
const dest = path.join(outDir, "entry.png");

try {
  await mkdir(outDir, { recursive: true });
  await copyFile(source, dest);
  console.log(`Poster written to ${dest}`);
} catch (err) {
  console.error(`Failed to write poster: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
}
