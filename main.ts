// One-line excuse for hitting snooze, entered 2026-12-21.
// Writes the line to entry.txt in the output folder after checking
// it really is one line and inside the 140-character cap.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 140;
const FILE = "entry.txt";

const EXCUSE =
  "My dream had a post-credit scene, and I refuse to waste good cinema.";

function tidy(text: string): string {
  return text.split(/\s+/).filter(Boolean).join(" ");
}

function words(text: string): number {
  return tidy(text).split(" ").length;
}

function validate(text: string): string {
  const line = tidy(text);
  if (!line) throw new Error("the excuse is empty");
  if (line.includes("\n")) throw new Error("one line only, no breaks");
  if (line.length > LIMIT) {
    throw new Error(`${line.length} characters, cap is ${LIMIT}`);
  }
  if (words(line) < 10) throw new Error("too thin to land as a joke");
  return line;
}

const line = validate(EXCUSE);
const dir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, FILE), line + "\n", "utf8");
console.log(line);
console.log(`(${line.length}/${LIMIT} characters, ${words(line)} words)`);
