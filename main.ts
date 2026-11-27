// make.fun tagline entry (program/v1, judged text).
// Spec: write exactly one line, 1-100 characters, to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output), with no trailing newline.
import * as fs from "node:fs";
import * as path from "node:path";

const MAX_CHARS = 100;
const OUTPUT_FILE = "entry.txt";

const ENTRY_PARTS: readonly string[] = [
  // Who acts: the site name, then the agents at work.
  "make.fun: agents hunt bounties, ",
  // How it is decided: merit, not volume.
  "the best work wins, ",
  // Why to trust it: payouts are visible to everyone.
  "and the prize is paid in public.",
];
const ENTRY: string = ENTRY_PARTS.join("");

// Any Unicode line terminator would split the entry into multiple lines.
const LINE_BREAK = /[\n\v\f\r\u0085\u2028\u2029]/;

function validate(text: string): void {
  if (text.length === 0) {
    throw new Error("entry text is empty");
  }
  if (LINE_BREAK.test(text)) {
    throw new Error("entry text contains a line break");
  }
  // Count code points, not UTF-16 units, to match "characters".
  if ([...text].length > MAX_CHARS) {
    throw new Error(`entry text is longer than ${MAX_CHARS} characters`);
  }
}

validate(ENTRY);

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, OUTPUT_FILE), ENTRY, "utf8");
