/**
 * Shared content types.
 *
 * Components only receive these shapes; src/lib/sanity.ts maps Sanity
 * documents onto them.
 */
/** A content image from Sanity: CDN URL plus intrinsic size (for astro:assets). */
export interface Img {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface Link {
  label: string;
  href: string;
  /** Open in a new tab (external links). */
  newTab?: boolean;
}

export interface NavItem {
  label: string;
  /** Omit for a non-clickable group heading (e.g. "Who We Help"). */
  href?: string;
  children?: NavItem[];
}

/** Trusted rich text (HTML string). Becomes Portable Text once in Sanity. */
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
