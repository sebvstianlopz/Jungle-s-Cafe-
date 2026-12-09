import type { Lang } from '../data/types';
import { site } from '../data/site';

export type WaKind = 'reserve' | 'dish' | 'artwine' | 'general';

const messages: Record<WaKind, Record<Lang, (dish?: string) => string>> = {
  reserve: {
    es: () => '¡Hola Jungle’s! 🌿 Quisiera reservar una mesa.\nFecha: \nHora: \nPersonas: ',
    en: () => 'Hi Jungle’s! 🌿 I’d like to reserve a table.\nDate: \nTime: \nParty size: ',
  },
  dish: {
    es: (dish) => `¡Hola Jungle’s! Tengo una pregunta sobre el plato “${dish}”.`,
    en: (dish) => `Hi Jungle’s! I have a question about the “${dish}”.`,
  },
  artwine: {
    es: () => '¡Hola Jungle’s! 🎨🍷 Quiero reservar para el próximo Art and Wine.\nPersonas: ',
    en: () => 'Hi Jungle’s! 🎨🍷 I’d like to book the next Art and Wine night.\nParty size: ',
  },
  general: {
    es: () => '¡Hola Jungle’s! Tengo una pregunta.',
    en: () => 'Hi Jungle’s! I have a question.',
  },
};

export function waLink(lang: Lang, kind: WaKind, dish?: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(messages[kind][lang](dish))}`;
}
