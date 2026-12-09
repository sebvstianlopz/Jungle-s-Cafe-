import type { L, Lang } from '../data/types';

export const tr = (v: L | string, lang: Lang): string => (typeof v === 'string' ? v : v[lang]);

export const money = (n: number): string => `$${n.toFixed(2)}`;
