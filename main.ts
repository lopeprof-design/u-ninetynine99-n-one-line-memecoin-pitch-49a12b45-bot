// SNOOZE — One-Line Memecoin Pitch (make.fun bounty
// u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
//
// The entry is a program: it writes exactly one text to /output/entry.txt —
// an invented memecoin name plus one straight-faced, one-sentence pitch.
// The gate requires UTF-8 text of 1 to 160 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

// The coin: SNOOZE. The pitch: it pays you to stay in bed — every snooze
// mints new coins, so sleeping in is the yield strategy.
const ENTRY =
  "SNOOZE pays you to stay in bed: every snooze mints new coins, so the longer you sleep in, the richer you wake up.";

if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${ENTRY.length}`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
console.log(ENTRY);
