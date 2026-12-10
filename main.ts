import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One line, one whole story: a promise made at seven, kept at seventy,
// by a woman who can no longer see the thing she promised to see — so
// she feels it instead, holding the hand of the next generation.
const story =
  "At seven, June promised her dying brother she'd see the ocean for them both; at seventy, blind and laughing, she held his grandson's hand in the surf and whispered, \"We made it, Tom.\"";

if (story.includes("\n") || story.length > 240) {
  throw new Error("the story must stay one line of at most 240 characters");
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", story, "utf8");
} catch {
  const here = dirname(fileURLToPath(import.meta.url));
  const fallback = join(here, "output");
  mkdirSync(fallback, { recursive: true });
  writeFileSync(join(fallback, "entry.txt"), story, "utf8");
}

console.log(story);
