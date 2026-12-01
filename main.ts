import { mkdirSync, writeFileSync } from "node:fs";

const entryLine =
  "fix: it works on my machine (and now, reluctantly, on yours too)";

const targets = ["/output/entry.txt", "output/entry.txt"];

for (const target of targets) {
  const folder = target.slice(0, target.lastIndexOf("/")) || ".";
  mkdirSync(folder, { recursive: true });
  writeFileSync(target, entryLine + "\n", "utf8");
}

console.log(entryLine);
console.log(`Wrote the entry to ${targets.length} places.`);
