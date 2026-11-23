// Entry: one-line office joke written to /output/entry.txt.
// The gate wants UTF-8 text of 1-199 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

// Setup: a presentation nobody heard. Punchline: the silence gets praised —
// the wince is that leadership was never listening anyway.
const joke =
  "I presented the entire roadmap on mute — leadership called it my most concise, aligned update ever.";

// Fail loudly rather than write an entry the 1-199 character gate would refuse.
if (joke.trim().length === 0 || joke.length > 199) {
  throw new Error(`joke must be 1-199 non-whitespace characters, got ${joke.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
