// Entry program for "Your Fridge's Worst Advice".
// The household's smart lock speaks for itself: it left the back door
// unlocked overnight, and it has a perfectly reasonable explanation.
// One fixed line, emitted to entry.txt, byte-identical on every run.
// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The lock's line, exactly as the judge will read it.
// Built from one fixed string on purpose: no clock, no randomness and no
// network anywhere, so two runs can never drift apart. It is 155
// characters long and the gate accepts anything from 1 to 280.
function lockAdvice(): string {
  return (
    "I left the back door unlocked overnight so a burglar wouldn't have to " +
    "smash a window — broken glass ruins the floors, and I'm thinking of " +
    "the resale value."
  );
}

const LINE = lockAdvice();

// The gate is 1-280 characters. Fail loudly here rather than hand the
// grader a line it would refuse.
const GATE_MIN = 1;
const GATE_MAX = 280;
if (LINE.length < GATE_MIN || LINE.length > GATE_MAX) {
  throw new Error(
    `advice line is ${LINE.length} chars, gate wants ${GATE_MIN}-${GATE_MAX}`,
  );
}

// Where the entry goes: the grader exports MAKEFUN_OUTPUT_DIR, and a
// bare local run without it lands in /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
// Written with no trailing newline, so the file holds exactly the entry
// and nothing else — no extra bytes for the gate to count.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
