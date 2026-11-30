import { menu } from '../data/menu';
import type { Item } from '../data/types';

const byId = new Map<string, Item>();
for (const meal of menu) for (const sec of meal.sections) for (const it of sec.items ?? []) byId.set(it.id, it);

export function findItem(id: string): Item {
  const it = byId.get(id);
  if (!it) throw new Error(`Unknown menu item: ${id}`);
  return it;
}

/** Price to show on a compact card: exact price, or the lowest option with `from: true`. */
export function displayPrice(it: Item): { price: number; from: boolean } | undefined {
  if (it.price !== undefined) return { price: it.price, from: false };
  const opts = [...(it.sizes ?? []).map((s) => s.price), ...(it.tiers ?? []).map((t) => t.price)].filter(
    (p): p is number => p !== undefined,
  );
  if (!opts.length) return undefined;
  return { price: Math.min(...opts), from: true };
}

/** Whether the item has extra detail worth folding behind "Ver opciones". */
export function hasOptions(it: Item): boolean {
  return !!(it.steps?.length || it.tiers?.length || it.stepsAfter?.length || it.addons?.length || it.notes?.length || it.sizes?.length || it.chips?.length);
}
