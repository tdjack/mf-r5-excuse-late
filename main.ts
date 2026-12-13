// A late excuse built as a tuple of beats, joined once.
// Revision pass: cut a second joke about traffic; the GPS breakup
// lands harder alone, and the specific count sells the deadpan.
import { mkdirSync, writeFileSync } from "node:fs";

const beats: readonly string[] = [
  "Sorry I'm late",
  "my GPS said 'recalculating' eleven times",
  "so I assumed we were breaking up and gave it space",
];

const line: string = beats[0] + " \u2014 " + beats[1] + ", " + beats[2] + ".";

// Coordinator revision: the count and the breakup turn must both survive,
// and the apology must open the line so the excuse reads instantly.
if (!line.startsWith("Sorry I'm late")) throw new Error("apology missing");
if (!line.includes("eleven times") || !line.endsWith("gave it space.")) {
  throw new Error("punch beats missing");
}

if (line.length < 1 || line.length > 200) {
  throw new Error(`line length ${line.length} out of range`);
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", line + "\n", "utf8");
}
console.log(line);
