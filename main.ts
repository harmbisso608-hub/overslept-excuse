// Five alarms set, zero of them attended.
// Writes one oversleeping excuse to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const excuse =
  "I set more alarms than boundaries and ignored both with impressive consistency.";

const limit = 120;
if (excuse.length < 1 || excuse.length > limit) {
  throw new Error(`excuse is ${excuse.length} chars, gate allows 1-${limit}`);
}
if (excuse.includes("\n")) {
  throw new Error("excuse must fit on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");

const onDisk = readFileSync("/output/entry.txt", "utf8");
if (onDisk !== excuse) {
  throw new Error("read-back mismatch: entry.txt differs from the excuse");
}
console.log(`excuse verified: ${excuse.length}/${limit} chars in /output/entry.txt`);
