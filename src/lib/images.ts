import type { ImageMetadata } from 'astro';

type Mod = { default: ImageMetadata };

const dishFiles = import.meta.glob<Mod>('../assets/dishes/*.jpg', { eager: true });
const artFiles = import.meta.glob<Mod>('../assets/art/*.jpg', { eager: true });

function byName(files: Record<string, Mod>): Record<string, ImageMetadata> {
  const out: Record<string, ImageMetadata> = {};
  for (const [path, mod] of Object.entries(files)) {
    const file = path.split('/').pop() ?? path;
    out[file.replace(/\.\w+$/, '')] = mod.default;
  }
  return out;
}

export const dishImages = byName(dishFiles);
export const artImages = byName(artFiles);

export function dishImage(name?: string): ImageMetadata | undefined {
  if (!name) return undefined;
  const img = dishImages[name];
  if (!img) throw new Error(`Missing dish image: ${name}`);
  return img;
}
