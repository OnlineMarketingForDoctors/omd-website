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
import type { AssetRef, Img, Link, NavItem } from './types';

const DRY = process.argv.includes('--dry');
const ASSETS = join(dirname(fileURLToPath(import.meta.url)), 'assets');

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
  const path = resolveAsset(ref);
  if (uploaded.has(path)) return uploaded.get(path)!;
  if (DRY) {
    uploaded.set(path, `dry-${basename(path)}`);
    return uploaded.get(path)!;
  }
  const doc = await client.assets.upload(kind, createReadStream(path), { filename: basename(path) });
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
async function main() {
  console.log(`Seeding ${projectId}/${dataset}${DRY ? ' (dry run)' : ''}`);
  const docs = [await buildSiteSettings(), buildNavigation(), await buildHomePage()].map((d) => withKeys(JSON.parse(JSON.stringify(d))));
  if (DRY) {
    console.log(JSON.stringify(docs, null, 2));
    return;
  }
  const tx = client.transaction();
  docs.forEach((d) => tx.createOrReplace(d));
  await tx.commit();
  console.log(`✓ Wrote ${docs.map((d) => d._id).join(', ')} (${uploaded.size} assets)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
