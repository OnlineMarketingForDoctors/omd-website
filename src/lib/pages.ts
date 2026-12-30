/**
 * Inner pages (`page` documents): banner + page-builder sections.
 *
 * Section data is passed to components almost as stored. One generic pass
 * turns Sanity image/file references into { src, width, height, alt } and
 * Portable Text arrays into HTML, so section components stay simple.
 */
import { sanityClient } from 'sanity:client';
import { toHTML, type PortableTextComponents } from '@portabletext/to-html';
import type { PortableTextBlock } from '@portabletext/types';
import { ptComponents } from './sanity';
import { projectId, dataset } from '../../cms/env';
import type { GhlForm, Img, SeoMeta } from './types';

/* eslint-disable @typescript-eslint/no-explicit-any */

const PAGES_QUERY = `*[_type == "page" && defined(slug.current)]{
  _id, title, "slug": slug.current, headerTheme, podcastBar, banner, popupForm,
  "seo": seo{ title, description, "ogImage": ogImage.asset->url },
  sections[]{
    ...,
    testimonials[]->,
    departments[]{ ..., members[]{ role, "member": member-> } }
  }
}`;

/* ------------------------------------------------------------------ */
/* Assets                                                              */
/* ------------------------------------------------------------------ */
const CDN = `https://cdn.sanity.io`;

/** image-<hash>-<w>x<h>-<ext> → CDN URL + size (no extra request needed). */
export function imageFromRef(ref: string, alt = ''): Img | undefined {
  const m = /^image-([a-f0-9]+)-(\d+)x(\d+)-(\w+)$/.exec(ref);
  if (!m) return undefined;
  const [, hash, w, h, ext] = m;
  return { src: `${CDN}/images/${projectId}/${dataset}/${hash}-${w}x${h}.${ext}`, width: +w, height: +h, alt };
}
const fileFromRef = (ref: string) => {
  const m = /^file-([a-f0-9]+)-(\w+)$/.exec(ref);
  return m ? `${CDN}/files/${projectId}/${dataset}/${m[1]}.${m[2]}` : undefined;
};

/* ------------------------------------------------------------------ */
/* Rich text                                                           */
/* ------------------------------------------------------------------ */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Heading convention: **words** → highlighted <strong>, new line → <br>. */
export const headingHtml = (s: string | undefined | null) =>
  s ? esc(s.trim()).replace(/\*\*(.+?)\*\*/gs, '<strong>$1</strong>').replace(/\n/g, '<br>') : '';

/** CDN image URL at a given width (Sanity resizes and picks WebP/AVIF). */
export const cdnUrl = (img: Img, width: number) => `${img.src}?w=${Math.min(width, img.width)}&auto=format&fit=max`;
const imgTag = (img: Img, width: number, cls = '') => {
  const w = Math.min(width, img.width);
  const h = Math.round((img.height * w) / img.width);
  return `<img src="${cdnUrl(img, w * 2)}" width="${w}" height="${h}" alt="${esc(img.alt)}" loading="lazy" decoding="async"${cls ? ` class="${cls}"` : ''}>`;
};

const pageComponents: PortableTextComponents = {
  ...ptComponents,
  marks: {
    ...ptComponents.marks,
    underline: ({ children }) => `<u>${children}</u>`,
    script: ({ children }) => `<span class="script">${children}</span>`,
    scriptXL: ({ children }) => `<span class="script script--xl">${children}</span>`,
    scriptDrop: ({ children }) => `<span class="script-drop">${children}</span>`,
    scriptDropSm: ({ children }) => `<span class="script-drop script-drop--sm">${children}</span>`,
    scriptInitial: ({ children }) => `<span class="script-initial">${children}</span>`,
    serif: ({ children }) => `<span class="serif-num">${children}</span>`,
    serifMd: ({ children }) => `<span class="serif-num serif-num--md">${children}</span>`,
    green: ({ children }) => `<span class="text-green">${children}</span>`,
    large: ({ children }) => `<span class="text-large">${children}</span>`,
    small: ({ children }) => `<span class="text-small">${children}</span>`,
    usd: ({ children }) => `<span class="cur cur--usd">${children}</span>`,
    gbp: ({ children }) => `<span class="cur cur--gbp">${children}</span>`,
    aud: ({ children }) => `<span class="cur cur--aud">${children}</span>`,
    eur: ({ children }) => `<span class="cur cur--eur">${children}</span>`,
    brKeep: ({ children }) => `<span class="br-keep">${children}</span>`,
  },
  list: {
    check: ({ children }) => `<ul class="check-list">${children}</ul>`,
  },
  listItem: {
    check: ({ children }) => `<li>${children}</li>`,
  },
  block: {
    blockquote: ({ children }) => `<p class="pull-quote">${children}</p>`,
    center: ({ children }) => `<p class="text-center">${children}</p>`,
    h3line: ({ children }) => `<h3 class="strip-bottom">${children}</h3>`,
    h4line: ({ children }) => `<h4 class="strip-bottom">${children}</h4>`,
  },
  types: {
    mediaText: ({ value }) => {
      const img = value.image?.asset?._ref ? imageFromRef(value.image.asset._ref, value.image.alt ?? '') : undefined;
      const body = Array.isArray(value.body) ? toHTML(value.body, { components: ptComponents }) : '';
      const cite = value.cite ? `<p class="media-text__cite">${esc(value.cite)}</p>` : '';
      return `<div class="media-text media-text--${value.imageSide === 'left' ? 'left' : 'right'}"><div class="media-text__body">${body}${cite}</div>${
        img ? `<figure class="media-text__image">${imgTag(img, 440)}</figure>` : ''
      }</div>`;
    },
    inlineImage: ({ value }) => {
      const img = value.image?.asset?._ref ? imageFromRef(value.image.asset._ref, value.image.alt ?? '') : undefined;
      if (!img && value.imageUrl) {
        const tag = `<img src="${esc(value.imageUrl)}" alt="${esc(value.imageAlt ?? '')}"${value.width ? ` width="${value.width}"` : ''} loading="lazy" decoding="async" class="inline-img inline-img--${value.align ?? 'none'}">`;
        return value.href ? `<a href="${esc(value.href)}" class="inline-img-link">${tag}</a>` : tag;
      }
      if (!img) return '';
      const w = value.width ? Math.min(value.width, img.width) : Math.min(img.width, 1200);
      const tag = imgTag(img, w, `inline-img inline-img--${value.align ?? 'none'}`);
      return value.href ? `<a href="${esc(value.href)}" class="inline-img-link">${tag}</a>` : tag;
    },
    videoEmbed: ({ value }) => {
      if (value.youtubeId)
        return `<div class="yt-embed" data-yt-embed="${esc(value.youtubeId)}"><button type="button" class="yt-embed__btn" aria-label="Play video"><img src="https://i.ytimg.com/vi/${esc(value.youtubeId)}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360"></button></div>`;
      const src = value.file?.asset?._ref ? fileFromRef(value.file.asset._ref) : value.url;
      const poster = value.poster?.asset?._ref ? imageFromRef(value.poster.asset._ref) : undefined;
      return src ? `<video class="inline-video" src="${esc(src)}" controls preload="${poster ? 'none' : 'metadata'}" playsinline${poster ? ` poster="${cdnUrl(poster, 1200)}"` : ''}></video>` : '';
    },
    buttonLink: ({ value }) => {
      const style = value.style === 'greenBorder' ? 'green-border' : (value.style ?? 'dark');
      return `<p class="longform-button${value.sameLine ? ' longform-button--same-line' : ''}"><a class="btn btn--${style}" href="${esc(value.href ?? '#')}">${esc(value.label ?? '')}</a></p>`;
    },
  },
};

/* A space after each line break, so words don't run together where the live theme hides <br> on phones. */
export const pageText = (blocks: PortableTextBlock[] | undefined | null) =>
  blocks?.length ? toHTML(blocks, { components: pageComponents }).replace(/<br\s*\/?>(?!\s)/g, '<br/> ') : '';

/* ------------------------------------------------------------------ */
/* Generic resolution                                                  */
/* ------------------------------------------------------------------ */
const RICH_TYPES = new Set(['block', 'mediaText', 'buttonLink', 'inlineImage', 'videoEmbed']);

function resolve(value: any): any {
  if (Array.isArray(value)) {
    if (value.some((v) => v && RICH_TYPES.has(v._type))) return pageText(value);
    return value.map(resolve).filter((v) => v != null);
  }
  if (value && typeof value === 'object') {
    const ref: string | undefined = value.asset?._ref;
    if (ref?.startsWith('image-')) return imageFromRef(ref, value.alt ?? '');
    if (ref?.startsWith('file-')) return fileFromRef(ref);
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolve(v)]));
  }
  return value;
}

/* ------------------------------------------------------------------ */
export interface PageBanner {
  image: Img;
  scriptWord?: string;
  heading?: string;
  bigHighlight?: boolean;
  text?: string;
  /** Line with an award icon under the heading. */
  tagline?: string;
  /** Highlighted words in green without the underline. */
  plainHighlight?: boolean;
  /** Image beside the text (two-column banner). */
  sideImage?: Img;
  badge?: Img;
  button?: { label: string; href: string };
  button2?: { label: string; href: string };
  kicker?: string;
  bgVideo?: string;
  video?: { file?: string; url?: string; poster?: Img; mobileFile?: string; mobileUrl?: string; mobilePoster?: Img; caption?: string };
  align?: 'center' | 'left';
  fit?: 'cover' | 'contain';
  hideText?: boolean;
  contentTop?: number;
}
export interface PageData {
  title: string;
  slug: string;
  headerTheme: 'light' | 'dark';
  podcastBar: boolean;
  banner: PageBanner;
  /** Form opened by buttons linking to #popup-form. */
  popupForm?: GhlForm;
  seo: SeoMeta;
  sections: (Record<string, any> & { _type: string; _key: string })[];
}

let pagesPromise: Promise<PageData[]> | undefined;
export const getPages = () => (pagesPromise ??= loadPages());

async function loadPages(): Promise<PageData[]> {
  const docs: any[] = await sanityClient.fetch(PAGES_QUERY);
  return docs
    .filter((d) => !d._id.startsWith('drafts.'))
    .map((d) => ({
      title: d.title,
      slug: d.slug.replace(/^\/+|\/+$/g, ''),
      headerTheme: d.headerTheme === 'dark' ? 'dark' : 'light',
      podcastBar: d.podcastBar !== false,
      banner: resolve(d.banner ?? {}),
      popupForm: d.popupForm?.formId ? { id: d.popupForm.formId, name: d.popupForm.name, height: d.popupForm.height ?? 600 } : undefined,
      seo: { title: d.seo?.title || d.title, description: d.seo?.description ?? '', ogImage: d.seo?.ogImage },
      sections: resolve(d.sections ?? []),
    }));
}
