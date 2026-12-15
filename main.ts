import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line: string =
  'Good news: my five-minute patch is now a gleaming three-day rewrite, the tests are mostly green, and I replaced everything except the bug — shipping just as soon as I remember what it was.';
const cap = 280;

if (line.length > cap) {
  throw new Error(`Entry is ${line.length} characters, over the ${cap}-character cap.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${line}\n`);
console.log(line);
