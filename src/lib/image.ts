import { getImage } from 'astro:assets';
import type { Img } from './types';

/** Props for <Image> from a Sanity image, optionally resized to a width (keeps aspect ratio). */
export const imgProps = (img: Img, width?: number) => ({
  src: img.src,
  alt: img.alt,
  width: width ?? img.width,
  height: width ? Math.round((img.height * width) / img.width) : img.height,
  inferSize: false as const,
});

/** Same, sized by height (logos). */
export const imgPropsByHeight = (img: Img, height: number) => imgProps(img, Math.round((img.width * height) / img.height));

/** Optimised WebP URL for a CSS background image. */
export async function bgImage(img: Img, width = 1920) {
  const w = Math.min(width, img.width);
  const out = await getImage({ src: img.src, width: w, height: Math.round((img.height * w) / img.width), format: 'webp' });
  return out.src;
}
