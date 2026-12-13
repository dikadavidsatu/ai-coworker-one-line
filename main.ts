// SPDX-License-Identifier: MIT
// ai-coworker-one-line — entry for make.fun competition
// u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604 ("AI Coworker One-Liner Sprint")
//
// The competition asks for one funny line about working with an AI coworker.
// This program writes that single line to /output/entry.txt.
//
// The line: hired an AI to save time, and the saved time got eaten by meetings
// about saving time — the one productivity gain office life can never keep.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I hired an AI coworker to save time — now I spend the saved time in meetings about saving time.";

// The gate the grader applies to /output/entry.txt: UTF-8 text, 1-120
// characters, a single line, not only whitespace. Check it here first
// so a bad line fails loudly at build time instead of silently at
// the gate.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 120) {
    throw new Error(`line must be 1-120 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
}

validateLine(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
