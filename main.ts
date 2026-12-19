// Entry writer for the make.fun bounty
// "JSON Cleanup Sprint: One Program, Perfect Output".
// Writes the submitted Node.js 22 program (988 characters) to
// /output/entry.txt, where the sealed gate checks it is UTF-8
// text of 1-1000 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = String.raw`// JSON Cleanup Sprint — Node.js 22, standard library only.
// Reads a JSON array of records from stdin, keeps the first record
// for each id, sorts survivors by ascending numeric id (negatives
// sort numerically: -10 < -2 < 0 < 10), preserves every field,
// and writes the JSON array to stdout.
import { readFileSync } from "node:fs";

const input = readFileSync(0, "utf8").trim();
const records = input ? JSON.parse(input) : [];

// One O(n) pass: the Map remembers the first record seen for each id,
// so later duplicates are ignored, whatever they carry.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Compare, don't subtract: exact for every safe-integer id pair;
// sorting the k survivors costs O(k log k).
// An empty array simply stays empty.
const cleaned = [...firstById.values()]
  .sort((a, b) => (a.id > b.id) - (a.id < b.id));

process.stdout.write(JSON.stringify(cleaned) + "\n");
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${[...entry].length} characters)`);
