/**
 * Flexible layout (Services pages): turns a layout tree's style data into
 * scoped CSS. Every box/block gets the class `lb-<key>`; desktop styles,
 * phone overrides (≤ 991px) and the optional ::before/::after decorations
 * become one stylesheet per section.
 */
import type { Img } from './types';

/* eslint-disable @typescript-eslint/no-explicit-any */
export interface CssRule {
  prop: string;
  value: string;
  /** Optional descendant selector (h2, p, img …); empty = the node itself. */
  target?: string;
}
export interface LayoutStyle {
  bgImage?: Img;
  bgImageMobile?: Img;
  /** Colour laid over the background image (e.g. rgba(0,0,0,.7)). */
  overlay?: string;
  css?: CssRule[];
  cssMobile?: CssRule[];
  before?: CssRule[];
  after?: CssRule[];
  beforeMobile?: CssRule[];
  afterMobile?: CssRule[];
}
export const MOBILE = '(max-width: 991px)';

const SAFE_PROP = /^[a-z-]+$/;
const SAFE_TARGET = /^[a-z0-9 ,.>*:()_-]+$/i;
const ok = (r: CssRule) => r?.prop && SAFE_PROP.test(r.prop) && r.value != null && !/[{};<]/.test(String(r.value));
/** Declarations for the node itself (rules without a target). */
const decl = (rules: CssRule[] | undefined) =>
  (rules ?? [])
    .filter((r) => ok(r) && !r.target)
    .map((r) => `${r.prop}:${r.value}`)
    .join(';');
/** Rules aimed at descendants, grouped by target selector. */
function targeted(c: string, rules: CssRule[] | undefined): string {
  const groups = new Map<string, string[]>();
  for (const r of rules ?? []) {
    const t = r?.target?.trim();
    if (!t || !ok(r) || !SAFE_TARGET.test(t)) continue;
    if (!groups.has(t)) groups.set(t, []);
    groups.get(t)!.push(`${r.prop}:${r.value}`);
  }
  return [...groups]
    .map(([t, d]) => `${t.split(',').map((x) => `${c}${c}${c} ${x.trim()}`).join(',')}{${d.join(';')}}`)
    .join('');
}

/** Background image URL through Sanity's CDN at a sensible width. */
export const bgUrl = (img: Img, width = 1920) => `${img.src}?w=${Math.min(width, img.width)}&auto=format&fit=max`;

export const cls = (node: { _key?: string }) => `lb-${node._key ?? 'root'}`;

/** CSS for one node (not its children). */
export function nodeCss(node: any): string {
  const c = `.${cls(node)}`;
  const s: LayoutStyle = node.style ?? {};
  const out: string[] = [];
  const base: string[] = [];
  const mob: string[] = [];

  if (node.layout && !node.slider) {
    const l = node.layout;
    base.push('display:flex', `flex-direction:${l.direction ?? 'column'}`);
    if (l.wrap) base.push('flex-wrap:wrap');
    if (l.gap != null) base.push(`gap:${l.gap}px`);
    if (l.align) base.push(`align-items:${l.align}`);
    if (l.justify) base.push(`justify-content:${l.justify}`);
    if (l.directionMobile) mob.push(`flex-direction:${l.directionMobile}`);
    if (l.wrapMobile) mob.push('flex-wrap:wrap');
    if (l.gapMobile != null) mob.push(`gap:${l.gapMobile}px`);
  }
  if (node.width != null) base.push(`width:${node.width}%`, 'flex:0 0 auto');
  if (node.widthMobile != null) mob.push(`width:${node.widthMobile}%`);
  const ov = s.overlay && /^(rgba?\([\d.,\s%]+\)|#[0-9a-f]{3,8})$/i.test(s.overlay) ? `linear-gradient(${s.overlay},${s.overlay}),` : '';
  if (s.bgImage?.src) base.push(`background-image:${ov}url(${bgUrl(s.bgImage)})`);
  if (s.bgImageMobile?.src) mob.push(`background-image:${ov}url(${bgUrl(s.bgImageMobile, 1000)})`);

  const d = [base.join(';'), decl(s.css)].filter(Boolean).join(';');
  if (d) out.push(`${c}{${d}}`);
  const td = targeted(c, s.css);
  if (td) out.push(td);
  const b = decl(s.before);
  if (b) out.push(`${c}::before{${b}}`);
  const a = decl(s.after);
  if (a) out.push(`${c}::after{${a}}`);

  const m = [mob.join(';'), decl(s.cssMobile)].filter(Boolean).join(';');
  const bm = decl(s.beforeMobile);
  const am = decl(s.afterMobile);
  const tm = targeted(c, s.cssMobile);
  if (m || bm || am || tm) {
    out.push(`@media ${MOBILE}{${m ? `${c}{${m}}` : ''}${tm}${bm ? `${c}::before{${bm}}` : ''}${am ? `${c}::after{${am}}` : ''}}`);
  }
  return out.join('\n');
}

/** CSS for a node and all of its descendants. */
export function treeCss(node: any): string {
  const parts = [nodeCss(node)];
  for (const child of node.children ?? []) parts.push(treeCss(child));
  return parts.filter(Boolean).join('\n');
}
