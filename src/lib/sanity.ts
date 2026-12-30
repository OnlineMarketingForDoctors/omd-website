/**
 * Content from Sanity (project lw6lmh7o / production), fetched at build time.
 * Queries return the exact prop shapes the components use; images come back as
 * { src, width, height, alt } with Sanity CDN URLs (optimised by astro:assets).
 */
import { sanityClient } from 'sanity:client';
import { toHTML, type PortableTextComponents } from '@portabletext/to-html';
import type { PortableTextBlock } from '@portabletext/types';
import type { GhlForm, Img, Link, NavItem, Office, RichText, SeoMeta, SocialLink, YouTubeVideo, FaqItem } from './types';

/* ------------------------------------------------------------------ */
/* GROQ fragments                                                      */
/* ------------------------------------------------------------------ */
const IMG = `{ "src": asset->url, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height, "alt": coalesce(alt, "") }`;
const LINK = `{ label, href, newTab }`;
const NAV = `{ label, href, children[]{ label, href, children[]{ label, href, children[]{ label, href } } } }`;
const GHL = `{ "id": formId, name, "height": coalesce(height, 600) }`;
const YT = `{ "id": videoId, "title": coalesce(title, "YouTube video") }`;

const HOME_QUERY = `*[_id == "homePage"][0]{
  "seo": seo{ title, description, "ogImage": ogImage.asset->url },
  hero{ headingBefore, headingHighlight, headingAfter, body, primaryCta${LINK}, secondaryCta${LINK},
    "videoUrl": video.asset->url, videoPoster${IMG}, ratingImage${IMG}, ratingHref },
  featuredIn{ heading, href, logos[]${IMG} },
  intro{ heading, subheading, points, clientLogos[]${IMG} },
  story{ anchorId, heading, blocks[]{ heading, body, image${IMG} } },
  paths{ heading, body, cards[]{ image${IMG}, title, highlight, body, cta${LINK} } },
  generate{ background${IMG}, heading, body, subheading, cta${LINK} },
  testimonial{ background${IMG}, heading, quote, author, role, website${LINK}, video${YT}, videos[]${YT} },
  faq{ eyebrow, heading, image${IMG}, items[]{ question, answer } },
  resources{ eyebrow, heading, body, items[]{ image${IMG}, highlight, title, cta${LINK} } },
  about{ background${IMG}, mobileImage${IMG}, signatures[]${IMG}, label, greeting, names, role, body, cta${LINK} },
  podcast{ background${IMG}, eyebrow, heading, body, image${IMG}, cta${LINK} },
  startsWithYou{ background${IMG}, heading, script, subheading, body, cta${LINK} },
  contact{ anchorId, image${IMG}, heading, body, form${GHL} },
  instagram{ eyebrow, heading, cta${LINK}, posts[]{ href, type, image${IMG} } },
  whyChooseUs{ eyebrow, heading, body, readMoreLabel, readMore, cta${LINK} },
  leadPopup{ enabled, delaySeconds, referrerSources, image${IMG}, heading, subheading, body, form${GHL} }
}`;

const SETTINGS_QUERY = `{
  "settings": *[_id == "siteSettings"][0]{
    name, url, phone${LINK}, whatsapp, tracking,
    latestPodcast{ label, title, "audioUrl": audio.asset->url }, social[]{ network, href },
    offices[]{ name, city, addressLines, phones[]{ label, href, note }, email },
    footerAbout, googlePartner, copyright, legalLinks[]${LINK}
  },
  "nav": *[_id == "navigation"][0]{
    mainNav[]${NAV}, moreNav[]${NAV}, secondaryNav[]${LINK},
    "footerLocationColumns": footerLocationColumns[]{ "items": items[]${NAV} },
    footerServices[]${LINK}, footerPracticesTitle, footerPractices[]${LINK}
  }
}`;

/* ------------------------------------------------------------------ */
/* Portable Text → HTML (components render it with set:html)          */
/* ------------------------------------------------------------------ */
const ptComponents: PortableTextComponents = {
  marks: {
    link: ({ children, value }) => {
      const href = String(value?.href ?? '#').replace(/"/g, '&quot;');
      const target = value?.newTab ? ' target="_blank" rel="noopener noreferrer"' : '';
      return `<a href="${href}"${target}>${children}</a>`;
    },
  },
};
export { ptComponents };
export const richText = (blocks: PortableTextBlock[] | null | undefined): RichText =>
  blocks?.length ? toHTML(blocks, { components: ptComponents }) : '';

/* ------------------------------------------------------------------ */
/* Loaders (memoised: one request per build)                           */
/* ------------------------------------------------------------------ */
let homePromise: Promise<HomeData> | undefined;
let sitePromise: Promise<SiteData> | undefined;

export const getHome = () => (homePromise ??= loadHome());
export const getSite = () => (sitePromise ??= loadSite());

/* eslint-disable @typescript-eslint/no-explicit-any */
async function loadHome() {
  const d: any = await sanityClient.fetch(HOME_QUERY);
  if (!d) throw new Error('Sanity: homePage document not found');
  const ensure = <T>(v: T | null | undefined, fallback: T): T => v ?? fallback;

  return {
    seo: d.seo as SeoMeta,
    hero: {
      heading: { before: d.hero.headingBefore, highlight: d.hero.headingHighlight, after: d.hero.headingAfter },
      body: richText(d.hero.body),
      primaryCta: d.hero.primaryCta as Link,
      secondaryCta: d.hero.secondaryCta as Link,
      video: { src: d.hero.videoUrl as string, poster: d.hero.videoPoster as Img },
      rating: { image: d.hero.ratingImage as Img, href: d.hero.ratingHref as string },
    },
    featuredIn: { heading: d.featuredIn.heading as string, href: d.featuredIn.href as string, logos: ensure<Img[]>(d.featuredIn.logos, []) },
    intro: {
      heading: d.intro.heading as string,
      subheading: d.intro.subheading as string,
      points: ensure<string[]>(d.intro.points, []),
      clientLogos: ensure<Img[]>(d.intro.clientLogos, []),
    },
    story: {
      id: d.story.anchorId as string,
      heading: d.story.heading as string,
      blocks: ensure<any[]>(d.story.blocks, []).map((b) => ({ heading: b.heading as string | undefined, body: richText(b.body), image: b.image as Img })),
    },
    paths: {
      heading: d.paths.heading as string,
      body: richText(d.paths.body),
      cards: ensure<any[]>(d.paths.cards, []).map((c) => ({ image: c.image as Img, title: c.title as string, highlight: c.highlight as string, body: c.body as string, cta: c.cta as Link })),
    },
    generate: d.generate as { background: Img; heading: string; body: string; subheading: string; cta: Link },
    testimonial: {
      background: d.testimonial.background as Img,
      heading: d.testimonial.heading as string,
      // The quote is a single paragraph rendered inside <p><em>…</em></p>.
      quote: richText(d.testimonial.quote).replace(/^<p>|<\/p>$/g, ''),
      author: d.testimonial.author as string,
      role: d.testimonial.role as string,
      website: d.testimonial.website as Link,
      video: d.testimonial.video as YouTubeVideo,
      videos: ensure<YouTubeVideo[]>(d.testimonial.videos, []),
    },
    faq: {
      eyebrow: d.faq.eyebrow as string,
      heading: d.faq.heading as string,
      image: d.faq.image as Img,
      items: ensure<any[]>(d.faq.items, []).map((i) => ({ question: i.question, answer: richText(i.answer) }) as FaqItem),
    },
    resources: {
      eyebrow: d.resources.eyebrow as string,
      heading: d.resources.heading as string,
      body: d.resources.body as string,
      items: ensure<any[]>(d.resources.items, []) as { image: Img; highlight: string; title: string; cta: Link }[],
    },
    about: { ...d.about, signatures: ensure<Img[]>(d.about.signatures, []) } as {
      background: Img;
      mobileImage: Img;
      signatures: Img[];
      label: string;
      greeting: string;
      names: string;
      role: string;
      body: string;
      cta: Link;
    },
    podcast: d.podcast as { background: Img; eyebrow: string; heading: string; body: string; image: Img; cta: Link },
    startsWithYou: d.startsWithYou as { background: Img; heading: string; script: string; subheading: string; body: string; cta: Link },
    contact: { id: d.contact.anchorId as string, image: d.contact.image as Img, heading: d.contact.heading as string, body: d.contact.body as string, form: d.contact.form as GhlForm },
    instagram: {
      eyebrow: d.instagram.eyebrow as string,
      heading: d.instagram.heading as string,
      cta: d.instagram.cta as Link,
      posts: ensure<any[]>(d.instagram.posts, []) as { href: string; type: 'image' | 'video' | 'carousel'; image: Img }[],
    },
    whyChooseUs: {
      eyebrow: d.whyChooseUs.eyebrow as string,
      // Line breaks typed in the Studio become <br>.
      heading: String(d.whyChooseUs.heading ?? '')
        .split('\n')
        .map((l: string) => l.replace(/&/g, '&amp;').replace(/</g, '&lt;'))
        .join('<br>'),
      body: richText(d.whyChooseUs.body),
      readMoreLabel: d.whyChooseUs.readMoreLabel as string,
      readMore: richText(d.whyChooseUs.readMore),
      cta: d.whyChooseUs.cta as Link,
    },
    leadPopup: {
      enabled: d.leadPopup?.enabled !== false,
      delaySeconds: (d.leadPopup?.delaySeconds as number) ?? 30,
      referrerSources: ensure<string[]>(d.leadPopup?.referrerSources, ['search', 'external']),
      image: d.leadPopup.image as Img,
      heading: d.leadPopup.heading as string,
      subheading: d.leadPopup.subheading as string,
      body: d.leadPopup.body as string,
      form: d.leadPopup.form as GhlForm,
    },
  };
}

async function loadSite() {
  const { settings: s, nav: n }: any = await sanityClient.fetch(SETTINGS_QUERY);
  if (!s || !n) throw new Error('Sanity: siteSettings or navigation document not found');
  const mainNav = (n.mainNav ?? []) as NavItem[];
  const moreNav = (n.moreNav ?? []) as NavItem[];
  const cols = ((n.footerLocationColumns ?? []) as { items: NavItem[] | null }[]).map((c) => c.items ?? []);
  return {
    site: { name: s.name as string, url: s.url as string, phone: s.phone as Link, whatsapp: ((s.whatsapp as string | undefined) || '+447466374523').replace(/[^+\d]/g, ''), searchAction: '/search/', locale: 'en_AU' },
    podcast: (s.latestPodcast ?? null) as { label?: string; title?: string; audioUrl?: string } | null,
    tracking: (s.tracking ?? {}) as { gtmId?: string; metaPixelId?: string; ghlChatWidgetId?: string },
    mainNav,
    moreNav,
    secondaryNav: (n.secondaryNav ?? []) as Link[],
    mobileNav: [{ label: 'Home', href: '/' }, ...mainNav, ...moreNav] as NavItem[],
    social: (s.social ?? []) as SocialLink[],
    offices: (s.offices ?? []) as Office[],
    footer: {
      about: s.footerAbout as string,
      locationColumns: cols,
      services: (n.footerServices ?? []) as Link[],
      practicesTitle: n.footerPracticesTitle as string,
      practices: (n.footerPractices ?? []) as Link[],
      googlePartner: s.googlePartner as { href: string; badge: string },
      copyright: String(s.copyright ?? '').replace('{year}', String(new Date().getFullYear())),
      legal: (s.legalLinks ?? []) as Link[],
    },
  };
}

export type HomeData = Awaited<ReturnType<typeof loadHome>>;
export type SiteData = Awaited<ReturnType<typeof loadSite>>;

/* ------------------------------------------------------------------ */
/* Shared content (sliders used on many pages)                         */
/* ------------------------------------------------------------------ */
const SHARED_QUERY = `*[_id == "sharedContent"][0]{
  caseStudies[]{ title, href, image${IMG} },
  quotes[]{ name, role, quote, photo${IMG}, signature${IMG} }
}`;
let sharedPromise: Promise<SharedData> | undefined;
export const getShared = () => (sharedPromise ??= loadShared());
async function loadShared() {
  const d: any = (await sanityClient.fetch(SHARED_QUERY)) ?? {};
  return {
    caseStudies: (d.caseStudies ?? []) as { title: string; href: string; image?: Img }[],
    quotes: ((d.quotes ?? []) as any[]).map((q) => ({ ...q, quote: richText(q.quote) })) as {
      name: string;
      role?: string;
      quote: string;
      photo?: Img;
      signature?: Img;
    }[],
  };
}
export type SharedData = Awaited<ReturnType<typeof loadShared>>;
