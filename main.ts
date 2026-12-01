// Defend Your Weirdest Food Combo in One Line — make.fun entry.
// Writes one original single-line defense of a strange food pairing to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Fries in a milkshake aren't weird — it's a potato taking a polar plunge into dessert, and it comes out better for it.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's character gate.
