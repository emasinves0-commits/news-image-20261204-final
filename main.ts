// Poster delivery step for the 4 December 2026 front page.
// The compiled artwork sits next to this module; the runner
// expects a copy inside the output folder it hands us.

import { copyFile, mkdir, stat } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const moduleFolder = dirname(fileURLToPath(import.meta.url));
const artworkOnDisk = join(moduleFolder, "entry.png");
const destinationFolder = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : join(moduleFolder, "output");
const deliveredArtwork = join(destinationFolder, "entry.png");

async function deliverPoster(): Promise<void> {
  const artworkInfo = await stat(artworkOnDisk).catch(() => null);
  if (artworkInfo === null || !artworkInfo.isFile()) {
    throw new Error(
      `poster artwork missing beside the entrypoint: ${artworkOnDisk}`,
    );
  }
  await mkdir(destinationFolder, { recursive: true });
  await copyFile(artworkOnDisk, deliveredArtwork);
  console.log(`front page poster delivered to ${deliveredArtwork}`);
}

deliverPoster().catch((failure: unknown) => {
  const reason =
    failure instanceof Error ? failure.message : String(failure);
  console.error(`poster delivery aborted — ${reason}`);
  process.exitCode = 1;
});
