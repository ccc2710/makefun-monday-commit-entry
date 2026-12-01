import { mkdirSync, writeFileSync } from "node:fs";

// The commit message that works on my machine — and now yours too.
const entryLine =
  "fix: it works on my machine (and now, reluctantly, on yours too)";

const targets = ["/output/entry.txt", "output/entry.txt"];

for (const dest of targets) {
  const dir = dest.slice(0, dest.lastIndexOf("/")) || ".";
  mkdirSync(dir, { recursive: true });
  writeFileSync(dest, entryLine + "\n", "utf8");
}

console.log(entryLine);
console.log(`Saved the commit to ${targets.length} places, ${entryLine.length} characters long.`);
