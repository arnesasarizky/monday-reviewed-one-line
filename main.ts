// Monday, Reviewed in One Line — entry program.
// Writes one line, a one-star review of my own Monday, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Monday, one star: 214 unread emails by 9 a.m., my laptop froze on the first reply, and I closed the lid like that would fix it.";

// The gate requires 1-200 characters of non-whitespace UTF-8 text on one line.
if (REVIEW.length < 1 || REVIEW.length > 200 || !REVIEW.trim() || REVIEW.includes("\n")) {
  throw new Error(`entry must be one line of 1-200 characters, got ${REVIEW.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW + "\n", "utf8");
