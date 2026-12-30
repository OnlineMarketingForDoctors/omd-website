/**
 * One-off import of layout-builder pages (Services, Who We Help, …).
 *
 *   SEED_WP_MIRROR=/path/to/wp-mirror npx tsx cms/seed/services.ts [--dry] [slug ...]
 *   SEED_SECTION=who-we-help SEED_WP_MIRROR=… npx tsx cms/seed/services.ts
 *
 * Content comes from cms/seed/content/<SEED_SECTION, default services>/<slug>.json, generated from the
 * live pages (layout + computed styles). Images referenced as { __wp: "wp-content/…" }
 * are read from a local copy of the old site's uploads (SEED_WP_MIRROR) and
 * uploaded to Sanity; identical files are de-duplicated by Sanity.
 */
import { createReadStream, existsSync, readFileSync, readdirSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@sanity/client';
import { htmlToBlocks } from '@portabletext/block-tools';
import { Schema } from '@sanity/schema';
import { JSDOM } from 'jsdom';
import { apiVersion, dataset, projectId } from '../env';

const DRY = process.argv.includes('--dry');
const ONLY = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const HERE = dirname(fileURLToPath(import.meta.url));
const SECTION = process.env.SEED_SECTION || 'services';
const CONTENT = join(HERE, 'content', SECTION);
const MIRROR = process.env.SEED_WP_MIRROR ?? '';

const client = createClient({ projectId, dataset, apiVersion, useCdn: false, token: process.env.SANITY_WRITE_TOKEN || 'proxy-injected' });

let n = 0;
const key = () => `s${(n++).toString(36).padStart(5, '0')}`;

/* ---------------------------------------------------------------- assets */
const uploaded = new Map<string, { id: string; url: string }>();
async function upload(path: string, kind: 'image' | 'file' = 'image') {
  if (uploaded.has(path)) return uploaded.get(path)!;
  const file = join(MIRROR, path);
  if (!existsSync(file)) {
    console.warn(`  ! missing in mirror: ${path}`);
    return undefined;
  }
  if (DRY) {
    const r = { id: `dry-${basename(path)}`, url: `https://cdn.example/${basename(path)}` };
    uploaded.set(path, r);
    return r;
  }
  let doc: { _id: string; url: string } | undefined;
  for (let attempt = 1; !doc; attempt++) {
    try {
      doc = (await client.assets.upload(kind, createReadStream(file), { filename: basename(path) })) as never;
    } catch (err) {
      if (attempt >= 3) throw err;
      await new Promise((r) => setTimeout(r, 3000 * attempt));
    }
  }
  const r = { id: doc!._id, url: doc!.url };
  uploaded.set(path, r);
  return r;
}

/* ---------------------------------------------------------------- rich text */
const blockType = Schema.compile({
  name: 'seedServices',
  types: [
    {
      name: 'pageText',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: ['normal', 'h2', 'h3', 'h4', 'h5', 'h6', 'h3line', 'h4line', 'blockquote', 'center'].map((value) => ({ title: value, value })),
          lists: ['bullet', 'number', 'check'].map((value) => ({ title: value, value })),
          marks: {
            decorators: ['strong', 'em', 'underline', 'script', 'scriptXL', 'scriptDrop', 'scriptDropSm', 'scriptInitial', 'serif', 'serifMd', 'green', 'large', 'small', 'usd', 'gbp', 'aud', 'eur', 'brKeep'].map((value) => ({ title: value, value })),
            annotations: [{ name: 'link', type: 'object', fields: [{ name: 'href', type: 'string' }, { name: 'newTab', type: 'boolean' }] }],
          },
        },
      ],
    },
  ],
}).get('pageText');

const SPAN_DECOR: Record<string, string> = { 'br-keep': 'brKeep', usd: 'usd', gbp: 'gbp', aud: 'aud', eur: 'eur', 'script-drop': 'scriptDrop', 'script-drop-sm': 'scriptDropSm', 'script-initial': 'scriptInitial', 'script-xl': 'scriptXL', script: 'script', 'desktop-only': 'script', serif: 'serif', 'serif-md': 'serifMd', green: 'green', large: 'large', small: 'small' };
const rules = [
  {
    deserialize(el: Node, next: (nodes: NodeList) => unknown) {
      const e = el as HTMLElement;
      const tag = e.tagName?.toLowerCase();
      if (tag === 'span') {
        const c = [...(e.classList ?? [])].map((x) => SPAN_DECOR[x]).filter(Boolean);
        if (c.length) {
          const arr = (x: unknown) => (Array.isArray(x) ? x : x == null ? [] : [x]);
          let out: unknown = arr(next(e.childNodes));
          for (const name of c.reverse()) out = [{ _type: '__decorator', name, children: arr(out) }];
          return (out as unknown[])[0];
        }
      }
      if ((tag === 'h3' || tag === 'h4') && e.getAttribute('data-line')) {
        const kids = next(e.childNodes);
        return { _type: 'block', style: `${tag}line`, markDefs: [], children: Array.isArray(kids) ? kids : [kids] };
      }
      if (tag === 'li' && (e.parentElement as HTMLElement | null)?.getAttribute?.('data-list') === 'check') {
        const kids = next(e.childNodes);
        return { _type: 'block', style: 'normal', listItem: 'check', level: 1, markDefs: [], children: Array.isArray(kids) ? kids : [kids] };
      }
      return undefined;
    },
  },
];
const toBlocks = (html: string) =>
  htmlToBlocks(html, blockType, { parseHtml: (h) => new JSDOM(h).window.document, keyGenerator: key, rules: rules as never });

/* ---------------------------------------------------------------- resolve */
async function resolve(v: unknown): Promise<unknown> {
  if (Array.isArray(v)) return (await Promise.all(v.map(resolve))).filter((x) => x !== undefined && x !== null);
  if (typeof v === 'string') {
    // decoration background images: url(/__wp/<path>)
    const m = /url\(\/__wp\/([^)]+)\)/.exec(v);
    if (m) {
      const a = await upload(m[1]);
      return a ? v.replace(m[0], `url(${a.url})`) : 'none';
    }
    return v;
  }
  if (!v || typeof v !== 'object') return v;
  const o = v as Record<string, unknown>;
  if ('__wp' in o) {
    if (!o.__wp) return undefined;
    const a = await upload(o.__wp as string);
    return a ? { _type: 'imageWithAlt', asset: { _type: 'reference', _ref: a.id }, alt: (o.alt as string) || undefined } : undefined;
  }
  if ('__parts' in o) {
    const out: unknown[] = [];
    for (const p of o.__parts as unknown[]) {
      if (typeof p === 'string') out.push(...toBlocks(p));
      else if (p && typeof (p as { __html?: unknown }).__html === 'string') out.push(...toBlocks((p as { __html: string }).__html));
      else if (p && (p as { _type?: unknown })._type) out.push(await resolve({ _key: key(), ...(p as object) }));
      else throw new Error(`Unknown rich-text part: ${JSON.stringify(p).slice(0, 120)}`);
    }
    return out;
  }
  const res: Record<string, unknown> = {};
  for (const [k, x] of Object.entries(o)) {
    if (k.startsWith('__')) continue;
    const r = await resolve(x);
    if (r !== undefined) res[k] = r;
  }
  if (!res._key && (res._type || 'prop' in res)) res._key = key();
  return res;
}

/** Give every object in every array a _key. */
function withKeys<T>(value: T): T {
  if (Array.isArray(value))
    return value.map((v) => (v && typeof v === 'object' && !Array.isArray(v) ? { _key: (v as { _key?: string })._key ?? key(), ...withKeys(v) } : withKeys(v))) as T;
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, withKeys(v)])) as T;
  return value;
}

/* ---------------------------------------------------------------- main */
async function seedShared() {
  const src = JSON.parse(readFileSync(join(CONTENT, '_shared.json'), 'utf8'));
  const quoteBlocks = (html: string) =>
    htmlToBlocks(html, blockType, { parseHtml: (h) => new JSDOM(h).window.document, keyGenerator: key });
  const doc = (await resolve({
    _id: 'sharedContent',
    _type: 'sharedContent',
    caseStudies: src.caseStudies.map((c: { title: string; href: string; img: string; alt: string }) => ({
      title: c.title,
      href: c.href,
      image: { __wp: `wp-content/${c.img}`, alt: c.alt },
    })),
    quotes: src.testimonials.map((t: Record<string, string>) => ({
      name: t.name,
      role: t.role,
      quote: quoteBlocks(t.quote),
      photo: t.photo ? { __wp: `wp-content/${t.photo}`, alt: t.photoAlt || t.name } : undefined,
      signature: t.signature ? { __wp: `wp-content/${t.signature}`, alt: `Signature of ${t.name}` } : undefined,
    })),
  })) as Record<string, unknown>;
  if (!DRY) await client.createOrReplace(withKeys(JSON.parse(JSON.stringify(doc))) as never);
  console.log('  ✓ shared content');
}

async function main() {
  if (!MIRROR || !existsSync(MIRROR)) throw new Error('Set SEED_WP_MIRROR to the folder holding the old site’s wp-content.');
  if (process.argv.includes('--shared')) await seedShared();
  const files = readdirSync(CONTENT).filter((f) => f.endsWith('.json') && !f.startsWith('_') && (!ONLY.length || ONLY.includes(f.replace(/\.json$/, ''))));
  console.log(`Seeding ${files.length} ${SECTION} pages into ${projectId}/${dataset}${DRY ? ' (dry run)' : ''}`);
  for (const f of files) {
    const src = JSON.parse(readFileSync(join(CONTENT, f), 'utf8'));
    const doc = (await resolve({
      _id: `page-${src.slug}`,
      _type: 'page',
      title: src.pageTitle ?? src.title,
      slug: { _type: 'slug', current: src.slug },
      headerTheme: src.headerTheme ?? 'light',
      podcastBar: true,
      banner: src.banner,
      popupForm: src.popupForm,
      seo: { _type: 'seo', title: src.seoTitle ?? src.title, description: src.description },
      sections: src.sections,
    })) as Record<string, unknown>;
    const final = withKeys(JSON.parse(JSON.stringify(doc)));
    if (DRY) {
      console.log(`  ${src.slug}: ${JSON.stringify(final).length} bytes`);
      continue;
    }
    try {
      await client.createOrReplace(final as never);
      console.log(`  ✓ ${src.slug} (${uploaded.size} assets so far)`);
    } catch (err) {
      console.error(`  ✗ ${src.slug}: ${(err as Error).message}`);
      process.exitCode = 1;
    }
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
