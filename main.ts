// One Word for Your Wi-Fi — make.fun entry
//
// Writes a single word describing the entrant's Wi-Fi to
// $MAKEFUN_OUTPUT_DIR/entry.txt. The word is "ghosting": the Wi-Fi
// vanishes mid-call without a word, like a bad date. Funny at once,
// true to how home Wi-Fi actually behaves, and not the word everyone
// reaches for (slow, buffering, laggy).
//
// Deterministic, stdlib-only, Node 22.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One word, 8 characters, instantly readable. No context needed.
const WORD = "ghosting";

const repoDir = dirname(fileURLToPath(import.meta.url));
void repoDir; // resolved from the script location, never process.cwd()

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), WORD, "utf8");
