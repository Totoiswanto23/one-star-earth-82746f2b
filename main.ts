// One-Star Reviews of Planet Earth — make.fun entry
// The task: write the funniest one-star review of Planet Earth that
// fits in a single plain-text line under 160 characters.
// This program writes that one line to /output/entry.txt and nothing else.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The review: one star, three complaints in one breath — gravity with
// no grip, weather with no refund policy, and a landlord who never
// fixes anything. It reads like a real tenant review of the planet,
// stays specific and surprising, and lands the joke twice on a
// second read ("landlord" = whoever runs this place).
const ENTRY =
  "One star. Gravity keeps dropping my phone, the weather has no refund policy, and the landlord never fixes anything.";

const OUT_PATH = "/output/entry.txt";

function main(): void {
  // The gate: a single line under 160 characters, not only whitespace,
  // and it must read as a review — it opens with the one-star verdict.
  const chars = [...ENTRY];
  if (chars.length >= 160) {
    throw new Error(`entry too long: ${chars.length} characters (max 159)`);
  }
  if (!ENTRY.startsWith("One star.")) {
    throw new Error("entry must open with the one-star verdict");
  }
  if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
    throw new Error("entry must be one non-empty line");
  }
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  // Read it back and confirm the file holds exactly the one line —
  // no trailing newline, no extra words — before reporting success.
  const written = readFileSync(OUT_PATH, "utf8");
  if (written !== ENTRY) {
    throw new Error(`entry file mismatch: ${JSON.stringify(written)}`);
  }
  console.log(`wrote ${chars.length}-character entry to ${OUT_PATH}`);
}

main();
