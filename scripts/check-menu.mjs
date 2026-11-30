// Cross-checks every price in src/data/menu.ts against the text of the original PDF menu.
// Usage: node scripts/check-menu.mjs path/to/menu.txt   (text from `pdftotext -layout menu.pdf menu.txt`)
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { createServer } from 'vite';

const txtPath = process.argv[2];
if (!txtPath) {
  console.error('Usage: node scripts/check-menu.mjs <menu.txt>');
  process.exit(1);
}
const pdfText = readFileSync(txtPath, 'utf8').replace(/\s+/g, ' ');
const pdfPrices = new Map();
for (const m of pdfText.matchAll(/\$\s?(\d+(?:\.\d{2})?)|\.(\d{2})¢/g)) {
  const v = m[1] ? Number(m[1]) : Number(`0.${m[2]}`);
  pdfPrices.set(v.toFixed(2), (pdfPrices.get(v.toFixed(2)) || 0) + 1);
}

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'silent' });
const { menu, drinks } = await server.ssrLoadModule(pathToFileURL(new URL('../src/data/menu.ts', import.meta.url).pathname).href);
await server.close();

const missing = [];
let count = 0;
const check = (where, p) => {
  count++;
  if (!pdfPrices.has(p.toFixed(2))) missing.push(`${where}: $${p.toFixed(2)}`);
};
for (const meal of menu)
  for (const sec of meal.sections) {
    for (const it of sec.items ?? []) {
      if (it.price !== undefined) check(it.name.es, it.price);
      it.sizes?.forEach((s) => s.price !== undefined && check(`${it.name.es} ${s.label}`, s.price));
      it.tiers?.forEach((t) => check(`${it.name.es} / ${t.label.es}`, t.price));
      it.addons?.forEach((a) => a.price !== undefined && check(`${it.name.es} + ${a.text.es.slice(0, 30)}`, a.price));
    }
    for (const r of sec.rows ?? []) if (r.price !== undefined) check(r.name.es, r.price);
  }
check('Sabores', drinks.flavors.price);

console.log(`Checked ${count} prices against the PDF.`);
if (missing.length) {
  console.log('Not found in PDF text:\n  ' + missing.join('\n  '));
  process.exit(1);
}
console.log('All prices appear in the source menu ✓');
