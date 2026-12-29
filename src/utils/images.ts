import type { ImageMetadata } from 'astro';

const images = import.meta.glob<ImageMetadata>('/src/assets/images/**/*.{jpeg,jpg,png,webp}', {
  eager: true,
  import: 'default',
});

/**
 * Resolves an image path from a JSON data file (relative to src/assets/images,
 * e.g. "skills/Python.png") so Astro can optimize it. Fails the build on a typo.
 */
export function resolveImage(path: string): ImageMetadata {
  const image = images[`/src/assets/images/${path}`];
  if (!image) throw new Error(`Image not found: src/assets/images/${path}`);
  return image;
}
