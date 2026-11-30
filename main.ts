// Entry for "Cat Hotel Review: One Line, No Mercy" (make.fun).
// The program writes one line to /output/entry.txt: a cat's one-line
// hotel review of its human. Deterministic, offline, Node stdlib only.
// No network, no randomness, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Housekeeping folded the blanket I was sleeping under, while I was sleeping under it — five stars for audacity, one star for the stay.";

// The gate only accepts 1 to 159 characters: refuse to write anything else.
if (REVIEW.length < 1 || REVIEW.length > 159) {
  throw new Error(`entry line is ${REVIEW.length} characters, outside the 1-159 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
