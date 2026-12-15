import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const expected =
  'Good news: my five-minute patch is now a gleaming three-day rewrite, the tests are mostly green, and I replaced everything except the bug — shipping just as soon as I remember what it was.';

test('writes the exact status line within the 280-character cap', () => {
  const outputDir = mkdtempSync(join(tmpdir(), 'quick-fix-'));
  const run = spawnSync(process.execPath, [join(root, 'main.ts')], {
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: outputDir },
    encoding: 'utf8',
  });

  assert.equal(run.status, 0, run.stderr);
  assert.equal(run.stdout, `${expected}\n`);
  assert.equal(readFileSync(join(outputDir, 'entry.txt'), 'utf8'), `${expected}\n`);
  assert.ok(expected.length <= 280, `line is ${expected.length} characters`);
  assert.ok(!expected.includes('\n'), 'entry must be a single line');
});
