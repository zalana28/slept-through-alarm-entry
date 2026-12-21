// slept-through-alarm-entry — one-line excuse for sleeping through your alarm.
// Writes exactly one short line to $OUTPUT_DIR/entry.txt (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I did wake up — I just negotiated five more minutes with the alarm, lost the negotiation, and it took three hours as payment.";

// Guard: the gate accepts 1–140 characters, single line, not only whitespace.
// The believable detail is the negotiation — everyone has lost that one.
if (line.length < 1 || line.length > 140 || /[\r\n]/.test(line) || !line.trim()) {
  throw new Error(`entry line must be 1-140 chars on one line, got ${line.length}`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
