/**
 * Shared content types.
 *
 * These mirror the document/object shapes we will define in Sanity later
 * (see docs/sanity-plan.md). Components only ever receive these types, so the
 * data source (static files today, Sanity queries tomorrow) can be swapped
 * without touching any markup.
 */
import type { ImageMetadata } from 'astro';

/**
 * A local image (astro:assets). In the Sanity phase this widens to include
 * Sanity image assets, rendered through a small adapter component.
 */
export type ImageSource = ImageMetadata;

export interface Img {
  src: ImageSource;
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
