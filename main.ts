// Monday, Reviewed in One Line — entry for make.fun competition
// u-zeroxfive-monday-reviewed-in-one-line-e55de3c1
// Writes one funny one-line review of the entrant's own Monday to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// One star for Monday: my alarm quit, my inbox multiplied overnight,
// and my 9 a.m. meeting about meetings could have been an email.
const REVIEW =
  "One star for Monday: my alarm quit, my inbox multiplied overnight, and my 9 a.m. meeting about meetings could have been an email.";

// The gate only accepts a single line of 1-200 characters, so normalise
// the review first: collapse any stray whitespace to single spaces and
// trim it, then refuse to write anything invalid instead of failing the gate.
const line = REVIEW.replace(/\s+/g, " ").trim();
if (line.length < 1 || line.length > 200) {
  throw new Error(`review must be 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
