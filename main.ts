import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Shuttle gratis hotel ini ternyata ke dokter hewan: kasur bintang lima, staf bintang satu, tidak akan kembali — kecuali diculik lagi.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
