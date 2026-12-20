import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I did not forget your birthday, I was respecting the cake's privacy until it was emotionally ready to be surprised, which apparently was yesterday.";
const target = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line must be 1 to 200 characters, got ${line.length}`);
}

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, line, "utf8");
