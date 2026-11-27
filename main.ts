// The Printer Finally Answers — make.fun entry
// Writes the printer's single comeback line to /output/entry.txt.
// Deterministic: the same line, byte for byte, on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The line is a constant on purpose: no randomness, no clock, no input.
// The grader runs the program twice and must see the same bytes both times.
const ENTRY =
  "Error E-47: paper jam. I have fed 12,847 sheets this month and you have read zero manuals. Please stop hitting me; I bruise in toner.\n";

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.trim().length} characters to ${outPath}`);
