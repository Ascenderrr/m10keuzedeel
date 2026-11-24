import { readFile } from 'node:fs/promises';
import { contrastRatio } from './contrast.mjs';

const css = await readFile(new URL('../assets/css/tokens.css', import.meta.url), 'utf8');
const tokens = new Map();
for (const match of css.matchAll(/--color-([a-z-]+):\s*(#[0-9a-f]{6})/gi)) {
  tokens.set(match[1], match[2]);
}

const checks = [
  { fg: 'text', bg: 'bg', min: 7, use: 'body text on white' },
  { fg: 'text-muted', bg: 'bg', min: 4.5, use: 'muted text on white' },
  { fg: 'brand', bg: 'bg', min: 4.5, use: 'brand red on white (large accents only)' },
  { fg: 'brand', bg: 'surface', max: 4.49, use: 'brand red must not be used on tinted surfaces' },
  { fg: 'brand-strong', bg: 'surface', min: 4.5, use: 'red text on tinted surfaces' },
  { fg: 'on-dark', bg: 'dark', min: 7, use: 'white text on the dark footer' },
  { fg: 'focus', bg: 'bg', min: 3, use: 'focus ring on white' },
  { fg: 'error', bg: 'bg', min: 4.5, use: 'error text on white' },
  { fg: 'border-strong', bg: 'bg', min: 3, use: 'strong borders and controls' }
];

let failed = 0;
console.log('Colour pairing checks');
for (const check of checks) {
  const fg = tokens.get(check.fg);
  const bg = tokens.get(check.bg);
  if (!fg || !bg) {
    console.error(`MISSING ${check.fg} or ${check.bg}`);
    failed += 1;
    continue;
  }
  const ratio = contrastRatio(fg, bg);
  const passes = check.min ? ratio >= check.min : ratio <= check.max;
  const target = check.min ? `>= ${check.min}` : `<= ${check.max}`;
  console.log(
    `${passes ? 'PASS' : 'FAIL'} ${ratio.toFixed(2)}:1 (${target}) ${check.fg} on ${check.bg} — ${check.use}`
  );
  if (!passes) failed += 1;
}

if (failed > 0) {
  console.error(`${failed} colour pairing(s) failed.`);
  process.exit(1);
}

console.log(`All ${checks.length} colour pairings pass.`);
