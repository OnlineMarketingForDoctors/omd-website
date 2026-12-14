/**
 * Types for the one-off seed content (cms/seed/content). Images are file
 * references into cms/seed/assets that seed.ts uploads to Sanity.
 */
export interface AssetRef {
  __asset: string;
}
/** Reference a file in cms/seed/assets (extension optional). */
export const asset = (path: string): AssetRef => ({ __asset: path });

export interface Img {
  src: AssetRef;
  alt: string;
}
export interface Link {
  label: string;
  href: string;
  newTab?: boolean;
}
export interface NavItem {
  label: string;
  href?: string;
  children?: NavItem[];
}
export type RichText = string;
export interface Office {
  name: string;
  city: string;
  addressLines: string[];
  phones: { label: string; href: string; note?: string }[];
  email: string;
}
export interface SocialLink {
  network: 'facebook' | 'linkedin' | 'youtube' | 'instagram' | 'tiktok' | 'x';
  href: string;
}
export interface FaqItem {
  question: string;
  answer: RichText;
}
export interface YouTubeVideo {
  id: string;
  title: string;
}
export interface GhlForm {
  id: string;
  name: string;
  height: number;
}
export interface SeoMeta {
  title: string;
  description: string;
  ogImage?: string;
  canonical?: string;
}

/* ------------------------------------------------------------------ */
/* Page-builder seed helpers (resolved by seed.ts)                     */
/* ------------------------------------------------------------------ */
/** An image in cms/seed/assets (give the extension). */
export const img = (path: string, alt = '') => ({ __img: path, alt });
/** Simple rich text (richText type) from HTML. */
export const html = (h: string) => ({ __html: h });
/** Long-form rich text (pageText type): HTML strings and inline blocks. */
export const prose = (...parts: (string | Record<string, unknown>)[]) => ({ __prose: parts });
/** A large file in cms/seed/media (gitignored). Skipped if missing. */
export const media = (path: string) => ({ __media: path });
export const ref = (id: string) => ({ _type: 'reference', _ref: id });
export const mediaText = (body: string, image: ReturnType<typeof img>, imageSide: 'left' | 'right' = 'right', cite?: string) => ({
  _type: 'mediaText',
  body: html(body),
  image,
  imageSide,
  cite,
});
export const button = (label: string, href: string, style: 'dark' | 'green' | 'outline' = 'dark') => ({ _type: 'buttonLink', label, href, style });
