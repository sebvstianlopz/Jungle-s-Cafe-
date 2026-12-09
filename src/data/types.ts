export type Lang = 'es' | 'en';
export type L = { es: string; en: string };

export const t = (es: string, en: string): L => ({ es, en });

/** veg = vegan/veggie option (the green check on the printed menu); fav = house favorite */
export type Tag = 'veg' | 'fav';

export interface PriceTier {
  label: L;
  price: number;
  veg?: boolean;
  note?: L;
}

export interface Addon {
  text: L;
  price?: number;
  /** "each" pricing, e.g. toppings at $0.75 each */
  each?: boolean;
}

export interface Size {
  label: string;
  price?: number;
}

export interface Item {
  id: string;
  name: L;
  price?: number;
  sizes?: Size[];
  desc?: L;
  /** Numbered "build your own" steps shown before the tier ladder */
  steps?: L[];
  /** Price ladder, e.g. by protein */
  tiers?: PriceTier[];
  tiersTitle?: L;
  /** Steps shown after the tier ladder (numbering continues) */
  stepsAfter?: L[];
  /** Small list rendered as chips (e.g. soups of the day) */
  chips?: { label: L; veg?: boolean }[];
  addons?: Addon[];
  notes?: L[];
  tags?: Tag[];
  image?: string;
  imageAlt?: L;
}

export interface ListRow {
  name: L;
  price?: number;
}

export interface Section {
  id: string;
  title: L;
  /** Playful heading shown in the menu (nav keeps `title`) */
  display?: L;
  kind: 'cards' | 'list';
  intro?: L;
  items?: Item[];
  rows?: ListRow[];
}

export interface Meal {
  id: string;
  title: L;
  /** Playful heading shown in the menu (nav keeps `title`) */
  display?: L;
  kicker?: L;
  sections: Section[];
}
