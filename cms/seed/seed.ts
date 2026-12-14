/**
 * One-off import of the homepage content into Sanity.
 *
 *   npm run seed            # writes homePage, siteSettings, navigation
 *   npm run seed -- --dry   # prints the documents without writing
 *
 * Needs a token with write access: SANITY_WRITE_TOKEN, or a token injected by
 * a proxy (in that case any placeholder value works).
 * Re-running is safe: documents are replaced, identical uploads are de-duplicated.
 */
import { createReadStream, existsSync, readdirSync } from 'node:fs';
import { basename, dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@sanity/client';
import { htmlToBlocks } from '@portabletext/block-tools';
import { Schema } from '@sanity/schema';
import { JSDOM } from 'jsdom';
import { apiVersion, dataset, projectId } from '../env';
import * as home from './content/home';
import * as site from './content/site';
import { pages, pageDocs } from './content/pages';
import type { AssetRef, Img, Link, NavItem } from './types';

const DRY = process.argv.includes('--dry');
/** --only=pages seeds the inner pages (+ the podcast setting) without touching the homepage/settings/navigation. */
const ONLY = process.argv.find((a) => a.startsWith('--only='))?.slice(7);
const ASSETS = join(dirname(fileURLToPath(import.meta.url)), 'assets');
const MEDIA = join(dirname(fileURLToPath(import.meta.url)), 'media');

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  token: process.env.SANITY_WRITE_TOKEN || 'proxy-injected',
});

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
let keyCounter = 0;
const key = () => `k${(keyCounter++).toString(36).padStart(4, '0')}`;

/** Give every object in every array a _key (Sanity requires it). */
function withKeys<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((v) => (v && typeof v === 'object' && !Array.isArray(v) ? { _key: (v as { _key?: string })._key ?? key(), ...withKeys(v) } : withKeys(v))) as T;
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, withKeys(v)])) as T;
  }
  return value;
}

function resolveAsset(ref: AssetRef): string {
  const direct = join(ASSETS, ref.__asset);
  if (extname(ref.__asset) && existsSync(direct)) return direct;
  const dir = dirname(direct);
  const match = readdirSync(dir).find((f) => f.replace(/\.[^.]+$/, '') === basename(ref.__asset));
  if (!match) throw new Error(`Seed asset not found: ${ref.__asset}`);
  return join(dir, match);
}

const uploaded = new Map<string, string>();
async function upload(ref: AssetRef, kind: 'image' | 'file' = 'image'): Promise<string> {
  return uploadPath(resolveAsset(ref), kind);
}
async function uploadPath(path: string, kind: 'image' | 'file' = 'image'): Promise<string> {
  if (uploaded.has(path)) return uploaded.get(path)!;
  if (DRY) {
    uploaded.set(path, `dry-${basename(path)}`);
    return uploaded.get(path)!;
  }
  // Sanity occasionally answers a large upload with a 502: try up to 3 times.
  let doc: { _id: string } | undefined;
  for (let attempt = 1; !doc; attempt++) {
    try {
      doc = await client.assets.upload(kind, createReadStream(path), { filename: basename(path) });
    } catch (err) {
      if (attempt >= 3) throw err;
      console.warn(`  ! upload failed (${(err as Error).message.slice(0, 80)}), retrying ${basename(path)}`);
      await new Promise((r) => setTimeout(r, 3000 * attempt));
    }
  }
  console.log(`  ↑ ${kind} ${basename(path)} → ${doc._id}`);
  uploaded.set(path, doc._id);
  return doc._id;
}

async function image(img: Img | undefined) {
  if (!img) return undefined;
  return { _type: 'imageWithAlt', asset: { _type: 'reference', _ref: await upload(img.src) }, alt: img.alt || undefined };
}
const images = (list: Img[]) => Promise.all(list.map(image));

const link = (l: Link | undefined) => (l ? { _type: 'link', label: l.label, href: l.href, newTab: l.newTab || undefined } : undefined);
const links = (list: Link[]) => list.map(link);

const navItems = (items: NavItem[]): unknown[] =>
  items.map((i) => ({ _type: 'navItem', label: i.label, href: i.href, children: i.children ? navItems(i.children) : undefined }));

// Portable Text from the HTML copy, using the same block config as cms/schemaTypes/objects/richText.ts
const blockType = Schema.compile({
  name: 'seed',
  types: [
    {
      name: 'richText',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [{ title: 'Normal', value: 'normal' }, { title: 'H3', value: 'h3' }, { title: 'H4', value: 'h4' }],
          lists: [{ title: 'Bullet', value: 'bullet' }],
          marks: {
            decorators: [{ title: 'Bold', value: 'strong' }, { title: 'Italic', value: 'em' }],
            annotations: [{ name: 'link', type: 'object', fields: [{ name: 'href', type: 'string' }, { name: 'newTab', type: 'boolean' }] }],
          },
        },
      ],
    },
  ],
})
  .get('richText');

const rich = (html: string | undefined) =>
  html ? htmlToBlocks(html, blockType, { parseHtml: (h) => new JSDOM(h).window.document, keyGenerator: key }) : undefined;

// Long-form page text (pageText): same block config as cms/schemaTypes/objects/pageText.ts
const pageBlockType = Schema.compile({
  name: 'seedPage',
  types: [
    {
      name: 'pageText',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: ['normal', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote', 'center'].map((value) => ({ title: value, value })),
          lists: [{ title: 'Bullet', value: 'bullet' }, { title: 'Numbered', value: 'number' }],
          marks: {
            decorators: ['strong', 'em', 'underline', 'script'].map((value) => ({ title: value, value })),
            annotations: [{ name: 'link', type: 'object', fields: [{ name: 'href', type: 'string' }, { name: 'newTab', type: 'boolean' }] }],
          },
        },
      ],
    },
  ],
}).get('pageText');

const pageRules = [
  {
    // <span class="script"> → handwritten script decorator
    deserialize(el: Node, next: (nodes: NodeList) => unknown) {
      const e = el as HTMLElement;
      if (e.tagName?.toLowerCase() === 'span' && e.classList?.contains('script')) {
        return { _type: '__decorator', name: 'script', children: next(e.childNodes) };
      }
      // <p class="text-center"> → "Centred, larger text" style
      if (e.tagName?.toLowerCase() === 'p' && e.classList?.contains('text-center')) {
        return { _type: 'block', style: 'center', markDefs: [], children: next(e.childNodes) };
      }
      return undefined;
    },
  },
];
const pageRich = (h: string) =>
  htmlToBlocks(h, pageBlockType, { parseHtml: (x) => new JSDOM(x).window.document, keyGenerator: key, rules: pageRules as never });

/**
 * Resolve the page-builder seed helpers (cms/seed/types.ts) into Sanity values:
 * img() → image, html() → richText, prose() → pageText, media() → file.
 */
async function resolveSeed(value: unknown): Promise<unknown> {
  if (Array.isArray(value)) return (await Promise.all(value.map(resolveSeed))).filter((v) => v !== undefined);
  if (!value || typeof value !== 'object') return value;
  const v = value as Record<string, unknown>;
  if ('__img' in v) {
    return { _type: 'imageWithAlt', asset: { _type: 'reference', _ref: await upload({ __asset: v.__img as string }) }, alt: (v.alt as string) || undefined };
  }
  if ('__html' in v) return rich(v.__html as string);
  if ('__media' in v) {
    const path = join(MEDIA, v.__media as string);
    if (!existsSync(path)) {
      console.warn(`  ! media not found, skipped: ${v.__media}`);
      return undefined;
    }
    return { _type: 'file', asset: { _type: 'reference', _ref: await uploadPath(path, 'file') } };
  }
  if ('__prose' in v) {
    const parts = await Promise.all(
      (v.__prose as unknown[]).map(async (p) => (typeof p === 'string' ? pageRich(p) : [await resolveSeed(p)])),
    );
    return parts.flat();
  }
  const out: Record<string, unknown> = {};
  for (const [k, x] of Object.entries(v)) out[k] = await resolveSeed(x);
  return out;
}

const ghlForm = (f: { id: string; name: string; height: number }) => ({ _type: 'ghlForm', name: f.name, formId: f.id, height: f.height });
const yt = (v: { id: string; title: string }) => ({ _type: 'youtubeVideo', videoId: v.id, title: v.title });

/* ------------------------------------------------------------------ */
/* Documents                                                           */
/* ------------------------------------------------------------------ */
async function buildSiteSettings() {
  const s = site;
  return {
    _id: 'siteSettings',
    _type: 'siteSettings',
    name: s.site.name,
    url: s.site.url,
    phone: link({ label: s.site.phone.label, href: s.site.phone.href }),
    tracking: s.tracking,
    social: s.social.map((x) => ({ _type: 'socialLink', ...x })),
    offices: s.offices.map((o) => ({ _type: 'office', ...o, phones: o.phones.map((p) => ({ ...p })) })),
    footerAbout: s.footer.about,
    googlePartner: s.footer.googlePartner,
    copyright: '© 2011-{year} OMD International Pty Ltd | ABN: 73 702 423 167 | ACN: 702 423 167 | All Rights Reserved',
    legalLinks: links(s.footer.legal),
  };
}

function buildNavigation() {
  const s = site;
  return {
    _id: 'navigation',
    _type: 'navigation',
    mainNav: navItems(s.mainNav),
    moreNav: navItems(s.moreNav),
    secondaryNav: links(s.secondaryNav),
    footerLocationColumns: s.footer.locationColumns.map((col) => ({ _type: 'locationColumn', items: navItems(col) })),
    footerServices: links(s.footer.services),
    footerPracticesTitle: s.footer.practicesTitle,
    footerPractices: links(s.footer.practices),
  };
}

async function buildHomePage() {
  const h = home;
  return {
    _id: 'homePage',
    _type: 'homePage',
    seo: {
      _type: 'seo',
      title: h.seo.title,
      description: h.seo.description,
      ogImage: { _type: 'image', asset: { _type: 'reference', _ref: await upload({ __asset: 'og/home.jpg' }) } },
    },
    hero: {
      headingBefore: h.hero.heading.before,
      headingHighlight: h.hero.heading.highlight,
      headingAfter: h.hero.heading.after,
      body: rich(h.hero.body),
      primaryCta: link(h.hero.primaryCta),
      secondaryCta: link(h.hero.secondaryCta),
      video: { _type: 'file', asset: { _type: 'reference', _ref: await upload(h.hero.video.src as AssetRef, 'file') } },
      videoPoster: await image(h.hero.video.poster),
      ratingImage: await image(h.hero.rating.image),
      ratingHref: h.hero.rating.href,
    },
    featuredIn: { heading: h.featuredIn.heading, href: h.featuredIn.href, logos: await images(h.featuredIn.logos) },
    intro: {
      heading: h.intro.heading,
      subheading: h.intro.subheading,
      points: h.intro.points,
      clientLogos: await images(h.intro.clientLogos),
    },
    story: {
      anchorId: h.story.id,
      heading: h.story.heading,
      blocks: await Promise.all(
        h.story.blocks.map(async (b) => ({ _type: 'storyBlock', heading: b.heading, body: rich(b.body), image: await image(b.image) })),
      ),
    },
    paths: {
      heading: h.paths.heading,
      body: rich(h.paths.body),
      cards: await Promise.all(
        h.paths.cards.map(async (c) => ({ _type: 'pathCard', image: await image(c.image), title: c.title, highlight: c.highlight, body: c.body, cta: link(c.cta) })),
      ),
    },
    generate: {
      background: await image(h.generate.background),
      heading: h.generate.heading,
      body: h.generate.body,
      subheading: h.generate.subheading,
      cta: link(h.generate.cta),
    },
    testimonial: {
      background: await image(h.testimonial.background),
      heading: h.testimonial.heading,
      quote: rich(`<p>${h.testimonial.quote}</p>`),
      author: h.testimonial.author,
      role: h.testimonial.role,
      website: link(h.testimonial.website),
      video: yt(h.testimonial.video),
      videos: h.testimonial.videos.map(yt),
    },
    faq: {
      eyebrow: h.faq.eyebrow,
      heading: h.faq.heading,
      image: await image(h.faq.image),
      items: h.faq.items.map((i) => ({ _type: 'faqItem', question: i.question, answer: rich(i.answer) })),
    },
    resources: {
      eyebrow: h.resources.eyebrow,
      heading: h.resources.heading,
      body: h.resources.body,
      items: await Promise.all(
        h.resources.items.map(async (r) => ({ _type: 'resourceItem', image: await image(r.image), highlight: r.highlight, title: r.title, cta: link(r.cta) })),
      ),
    },
    about: {
      background: await image(h.about.background),
      mobileImage: await image(h.about.mobileImage),
      signatures: await images(h.about.signatures),
      label: h.about.label,
      greeting: h.about.greeting,
      names: h.about.names,
      role: h.about.role,
      body: h.about.body,
      cta: link(h.about.cta),
    },
    podcast: {
      background: await image(h.podcast.background),
      eyebrow: h.podcast.eyebrow,
      heading: h.podcast.heading,
      body: h.podcast.body,
      image: await image(h.podcast.image),
      cta: link(h.podcast.cta),
    },
    startsWithYou: {
      background: await image(h.startsWithYou.background),
      heading: h.startsWithYou.heading,
      script: h.startsWithYou.script,
      subheading: h.startsWithYou.subheading,
      body: h.startsWithYou.body,
      cta: link(h.startsWithYou.cta),
    },
    contact: {
      anchorId: h.contact.id,
      image: await image(h.contact.image),
      heading: h.contact.heading,
      body: h.contact.body,
      form: ghlForm(h.contact.form),
    },
    instagram: {
      eyebrow: h.instagram.eyebrow,
      heading: h.instagram.heading,
      cta: link(h.instagram.cta),
      posts: await Promise.all(
        h.instagram.posts.map(async (p) => ({ _type: 'instagramPost', href: p.href, type: p.type, image: await image(p.image) })),
      ),
    },
    whyChooseUs: {
      eyebrow: h.whyChooseUs.eyebrow,
      heading: h.whyChooseUs.heading.replace(/\s*<br\s*\/?>\s*/g, '\n'),
      body: rich(h.whyChooseUs.body),
      readMoreLabel: h.whyChooseUs.readMoreLabel,
      readMore: rich(h.whyChooseUs.readMore),
      cta: link(h.whyChooseUs.cta),
    },
    leadPopup: {
      enabled: true,
      delaySeconds: h.leadPopup.delaySeconds,
      referrerSources: [...h.leadPopup.referrerSources],
      image: await image(h.leadPopup.image),
      heading: h.leadPopup.heading,
      subheading: h.leadPopup.subheading,
      body: h.leadPopup.body,
      form: ghlForm(h.leadPopup.form),
    },
  };
}

/* ------------------------------------------------------------------ */
async function buildPages() {
  const docs = [];
  for (const d of pageDocs) docs.push(await resolveSeed(d));
  for (const p of pages) {
    const { slug, ...rest } = p as { slug: string } & Record<string, unknown>;
    docs.push(await resolveSeed({ _type: 'page', ...rest, slug: { _type: 'slug', current: slug } }));
  }
  return docs as Record<string, unknown>[];
}

/** Podcast bar setting: patched in, so other site settings edited in the Studio are kept. */
async function podcastPatch() {
  return {
    label: 'Listen to our latest podcast episode',
    title: '#170: Why Patient Experience Will Decide Which Clinics Win in AI Era',
    audio: await resolveSeed({ __media: 'podcast-170.mp3' }),
  };
}

async function main() {
  console.log(`Seeding ${projectId}/${dataset}${DRY ? ' (dry run)' : ''}${ONLY ? ` (only ${ONLY})` : ''}`);
  const base = ONLY === 'pages' ? [] : [await buildSiteSettings(), buildNavigation(), await buildHomePage()];
  const docs = [...base, ...(await buildPages())].map((d) => withKeys(JSON.parse(JSON.stringify(d))));
  const podcast = withKeys(JSON.parse(JSON.stringify(await podcastPatch())));
  if (DRY) {
    console.log(JSON.stringify({ docs, podcast }, null, 2));
    return;
  }
  const tx = client.transaction();
  docs.forEach((d) => tx.createOrReplace(d));
  tx.patch('siteSettings', (p) => p.set({ latestPodcast: podcast }));
  await tx.commit();
  console.log(`✓ Wrote ${docs.map((d) => d._id).join(', ')} (${uploaded.size} assets)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
