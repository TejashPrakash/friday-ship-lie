import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry is a single line of text, at most 200 characters.
const LINE =
  "The rollback plan is just revert and redeploy, and honestly nobody deploys on a Friday anyway, so it will sit quiet all weekend.";

function writeEntry(text: string): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const out = join(dir, "entry.txt");
  writeFileSync(out, text, "utf8");
  return out;
}

if ([...LINE].length > 200) {
  throw new Error(`entry is ${[...LINE].length} characters, over the 200 cap`);
}

console.log(`wrote ${writeEntry(LINE)}`);
