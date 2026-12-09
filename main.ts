// Friday 5 PM Hotfix: the sharpest one-line commit message — a make.fun one-line entry (Node 22, standard library only).
//
// The program writes exactly one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt,
// or --output <dir>): the line itself, nothing else. The gate checks it is UTF-8 text of
// 1 to 100 characters.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// A real conventional-commit subject first — scope, fix, plain words —
// then the confession after the semicolon: everyone reading the log
// knows exactly what shipping at 5pm on a Friday means.
const LINE = "fix(payments): checkout stops double-charging; yes, deploying at 5pm Friday";

// The gate accepts 1 to 100 characters; fail loudly here rather than
// writing an entry the checker would reject.
if (LINE.length < 1 || LINE.length > 100) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1..100 limit`);
}

function outputDir(): string {
  const at = process.argv.indexOf('--output');
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

// Write the single line, and echo it so a human running the program by
// hand sees exactly what was entered — no extra decoration either way.
const out = outputDir();
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), `${LINE}\n`, 'utf8');
process.stdout.write(`${LINE}\n`);
