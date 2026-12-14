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
