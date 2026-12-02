// Seating Chart — a one-line game pitch entry.
// The whole deliverable is a single line: a title, the guests who must
// not sit together, and the war that starts if one chair is wrong.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 140;

const PITCH =
  "SEATING CHART: seat ex-lovers, poisoners and feuding kings at one wedding table—one wrong chair starts a war.";

function charCount(line: string): number {
  // Count code points, matching how the 140-character cap reads.
  return [...line].length;
}

function checkPitch(line: string): void {
  const chars = charCount(line);
  if (chars === 0 || chars > MAX_CHARS) {
    throw new Error(`pitch must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (line.trim() !== line || /[\r\n]/.test(line)) {
    throw new Error("pitch must be one trimmed line");
  }
}

function writePitch(path: string, line: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, line, "utf8");
}

function main(): void {
  checkPitch(PITCH);
  writePitch(OUTPUT_PATH, PITCH);
}

main();
