import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function walkFiles(dir, exts) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, exts));
    } else if (exts.includes(path.extname(entry.name))) {
      const rel = './' + path.relative(ROOT, full).replace(/\\/g, '/');
      results.push(rel);
    }
  }
  return results;
}

console.log('Verifying PWA manifest and Service Worker precache coverage...');

// 1. Validate manifest.json
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));
assert.ok(manifest.name && manifest.short_name, 'manifest requires name and short_name');
assert.equal(manifest.display, 'standalone', 'manifest display should be standalone');
assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 2, 'manifest needs icons');

let has192 = false;
let has512 = false;
for (const ic of manifest.icons) {
  const diskPath = path.join(ROOT, ic.src.replace(/^\.\//, ''));
  assert.ok(fs.existsSync(diskPath), `Manifest icon missing on disk: ${ic.src}`);
  if (ic.sizes === '192x192' && ic.type === 'image/png') has192 = true;
  if (ic.sizes === '512x512' && ic.type === 'image/png') has512 = true;
}
assert.ok(has192, 'manifest needs 192x192 PNG icon for Android installability');
assert.ok(has512, 'manifest needs 512x512 PNG icon for Android installability');

// 2. Validate sw.js APP_SHELL_ASSETS
const swSource = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
const match = swSource.match(/const APP_SHELL_ASSETS\s*=\s*\[([\s\S]*?)\];/);
assert.ok(match, 'Could not find APP_SHELL_ASSETS array in sw.js');
const cachedAssets = [...match[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
const cachedSet = new Set(cachedAssets);

// Every listed asset must exist on disk
for (const asset of cachedAssets) {
  if (asset === './') continue;
  const diskPath = path.join(ROOT, asset.replace(/^\.\//, ''));
  assert.ok(fs.existsSync(diskPath), `SW precache references missing file: ${asset}`);
}

// Every runtime source file must be precached
const runtimeFiles = [
  './index.html',
  './manifest.json',
  ...walkFiles(path.join(ROOT, 'src'), ['.js']),
  ...walkFiles(path.join(ROOT, 'styles'), ['.css']),
  ...walkFiles(path.join(ROOT, 'assets'), ['.png', '.svg']),
];

const missingFromSW = runtimeFiles.filter((f) => !cachedSet.has(f));
assert.equal(
  missingFromSW.length,
  0,
  `Runtime files missing from sw.js APP_SHELL_ASSETS:\n  ${missingFromSW.join('\n  ')}`
);

console.log(`PWA CHECKS PASSED: ${cachedAssets.length} precached assets cover 100% of ${runtimeFiles.length} runtime files.`);
