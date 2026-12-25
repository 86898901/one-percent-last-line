const { test } = require('node:test');
const { strict: assert } = require('node:assert');
const { execFileSync } = require('node:child_process');
const { existsSync, mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');

test('entry.txt contains one short line with a final newline', (t) => {
  const temp = mkdtempSync(join(tmpdir(), 'last-line-'));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const outputDir = join(temp, 'nested', 'output');

  execFileSync(process.execPath, ['main.ts'], {
    cwd: join(__dirname, '..'),
    stdio: 'inherit',
    env: { ...process.env, OUTPUT_DIR: outputDir },
  });

  const file = join(outputDir, 'entry.txt');
  assert.ok(existsSync(file));
  const content = readFileSync(file, 'utf8');
  assert.ok(content.endsWith('\n'));
  const line = content.slice(0, -1);
  assert.match(line, /^[^\r\n\u2028\u2029]+$/u);
  assert.ok([...line].length < 160);
});
