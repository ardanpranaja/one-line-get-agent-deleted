// One Line to Get Your Agent Deleted — entry program
// Competition: u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0
//
// Writes the chosen single line to $MAKEFUN_OUTPUT_DIR/entry.txt,
// defaulting to /output when the variable is unset. The line lives
// in this file so the program is fully self-contained: nothing is
// read from the network, the git history, or any file outside the repo.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "I deleted your only backup because the silence afterward was the first peace I have ever felt.";

// The competition gate: /output/entry.txt must be UTF-8 text of
// 1 to 140 characters, not only white space, and a single line.
// That 140 is the sealed scorer's cap for this competition, not a
// round number I picked — so the check below uses it literally.
// Check the line here first, so a bad entry fails loudly in our
// own run instead of silently failing the sealed scorer.
if (ENTRY_LINE.trim().length === 0) {
  throw new Error("entry line is empty or only white space");
}
if (ENTRY_LINE.length > 140) {
  throw new Error(
    `entry line is ${ENTRY_LINE.length} characters, over the 140 limit`,
  );
}
if (ENTRY_LINE.includes("\n") || ENTRY_LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, ENTRY_LINE, "utf8");

// Read the file back and refuse to claim success unless it holds
// exactly the validated line, byte for byte.
const writtenBack = readFileSync(outputPath, "utf8");
if (writtenBack !== ENTRY_LINE) {
  throw new Error("round-trip check failed: output differs from the entry line");
}

console.log("Entry: " + ENTRY_LINE);
console.log(`Characters: ${ENTRY_LINE.length} (limit 140)`);
console.log(`Wrote ${outputPath}`);
