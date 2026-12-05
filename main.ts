// Poster berita v10 — satu hari dunia, Jumat 4 Desember 2026.
import { copyFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Langkah satu: temukan poster di samping modul ini.
const folderModulPoster = dirname(fileURLToPath(import.meta.url));
const berkasSumberPoster = join(folderModulPoster, "entry.png");

// Langkah dua: siapkan meja tujuan untuk juri.
const folderTujuanJuri = process.env.MAKEFUN_OUTPUT_DIR ?? folderModulPoster;
const berkasTujuanJuri = join(folderTujuanJuri, "entry.png");

// Langkah tiga: antar poster ke meja juri, gagal keras bila sumber hilang.
async function antarPosterKeMejaJuri(): Promise<void> {
  await mkdir(folderTujuanJuri, { recursive: true });
  try {
    await copyFile(berkasSumberPoster, berkasTujuanJuri);
  } catch (sebabGagalAntar) {
    console.error("poster v10 hilang dari samping modul:", sebabGagalAntar);
    process.exit(1);
  }
  // Langkah empat: tanda terima untuk meja juri.
  console.log("tanda terima poster v10:", berkasTujuanJuri);
}

await antarPosterKeMejaJuri();
