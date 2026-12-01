// STATIC — one-line game pitch.
// Writes the pitch to /output/entry.txt (UTF-8, 1-140 chars, no trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "STATIC: the last radio operator on a drowned Earth fakes the weather to keep the bunker calm — one wrong forecast and they open the door.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
