import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function walkJs(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkJs(full));
    else if (entry.name.endsWith('.js') || entry.name.endsWith('.mjs')) out.push(full);
  }
  return out;
}

console.log('=== IronGuide Full Verification Suite ===\n');

// 1. Syntax check every JS/MJS file
const jsFiles = [...walkJs(path.join(ROOT, 'src')), path.join(ROOT, 'sw.js')];
for (const file of jsFiles) {
  execFileSync(process.execPath, ['--check', file], { stdio: 'inherit' });
}
console.log(`Syntax checks passed for ${jsFiles.length} JS modules.\n`);

// 2. Run all 4 test suites
const suites = [
  'tests/validate-data.mjs',
  'tests/unit-tests.mjs',
  'tests/verify-pwa.mjs',
  'tests/perf-benchmark.mjs',
];

for (const suite of suites) {
  console.log(`--- Running ${suite} ---`);
  execFileSync(process.execPath, [path.join(ROOT, suite)], { stdio: 'inherit' });
  console.log('');
}

console.log('=== ALL IRONGUIDE VERIFICATION SUITES PASSED ===');
