// Wallet Horoscopes for Next Week — make.fun entry (program/v1).
//
// Writes exactly one line to /output/entry.txt: next week's horoscope
// for a crypto wallet. Deterministic by construction: the line is
// hardcoded, there is no network, no randomness, no time dependence.
// /output is a grader mount: mkdirSync only, never remove the dir.
//
// The line (chosen over 4 candidates — see CANDIDATES.md):
//   "Next week, your horoscope is one word long: pending. It has been
//    pending since Tuesday, and so have you."
// 19 words, 104 chars: a horoscope frame, a pending-tx-since-Tuesday
// pain named without explanation, and a twist that turns the forecast
// back on the reader.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Next week, your horoscope is one word long: pending. It has been pending since Tuesday, and so have you.";

// Self-check the gate before writing: 1–140 chars, at most 20 words,
// one line, not whitespace-only. The line is fixed, so this can only
// fail if someone edits ENTRY past the gate — in which case writing
// an invalid entry would score 0, and failing loudly is better.
const words = ENTRY.trim().split(/\s+/);
if (
  ENTRY.length < 1 ||
  ENTRY.length > 140 ||
  words.length > 20 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error(
    `entry violates the gate: ${ENTRY.length} chars, ${words.length} words`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
