// Cat Hotel Review — one-line review written by a cat about its human hotel.
// Writes exactly one line to entry.txt inside the output directory.
// Uses only the Node standard library; no network, no subprocesses.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "Shuttle gratis hotel ini ternyata ke dokter hewan: kasur bintang lima, staf bintang satu, tidak akan kembali — kecuali diculik lagi.";

const MAX_LINE_LENGTH = 159;

function pickOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

function guardLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("review line must not be blank");
  }
  if (line.length > MAX_LINE_LENGTH) {
    throw new Error(
      `review line is ${line.length} characters, over the ${MAX_LINE_LENGTH} limit`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("review line must be a single line with no line breaks");
  }
  if (line.endsWith("\n") || line.endsWith("\r")) {
    throw new Error("review line must not end with a newline");
  }
}

function main(): void {
  guardLine(REVIEW);
  const dir = pickOutputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), REVIEW, "utf8");
}

main();
