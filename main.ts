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

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
