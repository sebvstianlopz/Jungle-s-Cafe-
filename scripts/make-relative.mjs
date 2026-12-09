// Rewrites root-absolute URLs in the built pages to relative ones, so `dist/` works when it is
// served from a sub-path (e.g. a preview link) instead of the root of a domain.
// Usage: npm run build:portable   (runs `astro build` first)
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));

const pages = [
  { file: 'index.html', prefix: '', home: './', en: 'en/index.html' },
  { file: 'en/index.html', prefix: '../', home: '../', en: 'index.html' },
];

let problems = 0;
for (const { file, prefix, home, en } of pages) {
  const path = dist + file;
  let html = readFileSync(path, 'utf8');
  html = html
    .replace(/(?<![\w.:/])\/_astro\//g, `${prefix}_astro/`)
    .replace(/href="\/favicon\.svg"/g, `href="${prefix}favicon.svg"`)
    .replace(/href="\/en\/"/g, `href="${en}"`)
    .replace(/href="\/"/g, `href="${home}"`);
  writeFileSync(path, html);
  const left = html.match(/(?<![\w.:/])\/_astro\/|href="\/"|href="\/en\/"/g);
  if (left) {
    problems += left.length;
    console.error(`${file}: ${left.length} absolute URLs left`);
  } else console.log(`${file}: rewritten to relative URLs`);
}
process.exit(problems ? 1 : 0);
