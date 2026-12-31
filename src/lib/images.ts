import type { ImageMetadata } from 'astro';

// Look up images by short name, e.g. photo('clinic') -> src/assets/photos/clinic.jpg
const all = import.meta.glob<{ default: ImageMetadata }>('/src/assets/**/*.{jpg,jpeg,png,webp,svg}', { eager: true });

function find(folder: string, name: string): ImageMetadata {
  const key = Object.keys(all).find((k) => k.startsWith(`/src/assets/${folder}/${name}.`));
  if (!key) throw new Error(`Image not found: ${folder}/${name}`);
  return all[key].default;
}

export const photo = (name: string) => find('photos', name);
export const person = (name: string) => find('people', name);
export const partner = (name: string) => find('partners', name);
export const brand = (name: string) => find('brand', name);
