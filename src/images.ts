// Look up a real figure by its path under src/assets, e.g. img("projects/tum2twin-campus.jpg").
import type { ImageMetadata } from "astro";
const all = import.meta.glob<{ default: ImageMetadata }>("./assets/**/*.{jpg,jpeg,png,webp}", { eager: true });
export function img(path?: string | null) {
  if (!path) return undefined;
  return all[`./assets/${path}`]?.default;
}
