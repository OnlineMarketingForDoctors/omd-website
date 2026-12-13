# Online Marketing For Doctors — website

Rebuild of [onlinemarketingfordoctors.com](https://onlinemarketingfordoctors.com) with
[Astro](https://astro.build), replacing the WordPress + Elementor site. Content will move
into Sanity (project `lw6lmh7o`) in the next phase.

**Status:** Homepage built. Other pages still live on WordPress; all links use the same
URLs as the live site, so they keep working as pages are migrated.

## Getting started

Requires Node 22+.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
npm run preview    # serve the build
npm run check      # type-check .astro/.ts files
```

### Deploying to Vercel

Import the repo in Vercel. It auto-detects Astro: build command `npm run build`, output `dist`.
No environment variables are needed yet.

## Project structure

```
src/
  pages/index.astro            Homepage: assembles the sections below
  layouts/BaseLayout.astro     <head>, SEO meta, JSON-LD, tracking, header/footer
  components/
    layout/                    Header (pill menu + "More" panel), Footer, Tracking, NavList
    home/                      One component per homepage section
    ui/                        Button, Carousel, GhlForm, VideoModal, Icon
  data/
    site.ts                    Navigation, footer, offices, social, tracking IDs, GHL forms
    home.ts                    All homepage copy, links and images
  lib/types.ts                 Content types (mirror the future Sanity schema)
  assets/images/               Images, optimised at build time (WebP, responsive sizes)
  styles/global.css            Design tokens, typography, buttons
public/
  fonts/                       Decorative script font
  videos/                      Hero video
  favicons/, og/
```

**Editing content:** all copy lives in `src/data/*.ts`. Components receive typed props only,
so in the Sanity phase the data files are replaced by GROQ queries and no markup changes.

**Adding logos:** drop a file into `src/assets/images/press/` or `.../clients/`, then add its
name to the list in `src/data/home.ts`.

## Carried over from the live site

| Item | Where |
| --- | --- |
| Google Tag Manager `GTM-T2RF6F5` (GA4/Ads run inside GTM) | `components/layout/Tracking.astro` |
| Meta Pixel `1926927687526959` | `components/layout/Tracking.astro` |
| GoHighLevel chat widget `692d44ed36936d69f797a7d7` | `components/layout/Tracking.astro` |
| GHL form "Contact SHORT" `fR2chSfDjXYlqwbo4AnZ` | Homepage "Locations & contact us" |
| GHL form "Sold Before They Sit Down" `hqgguWswHT911ajzzRoU` | Lead popup (30s delay, search/external visitors only, same as live) |
| LocalBusiness JSON-LD (Sydney, Melbourne) | `data/site.ts` |
| Yoast title/description, OG image | `data/home.ts` → `seo` |

New on this build: `FAQPage` JSON-LD for the homepage FAQ.

## Typography

The live site renders headings in **Montserrat** (self-hosted here via Fontsource), buttons in
**Oswald**, and the large script words ("FAQ", "How", "you"…) in the theme's
*Shopping Script* webfont. Coco Gothic is **not** loaded anywhere on the live site.
To switch headings to Coco Gothic, add licensed `.woff2` files to `public/fonts/`, declare an
`@font-face`, and put it first in `--font-heading` in `src/styles/global.css`.

> The script font file is named `shopping_script_demo` on the live server, which suggests a demo
> licence. Please confirm it is licensed for web use.

## Open items

- **Instagram feed:** the grid matches the live Smash Balloon layout, but shows a snapshot of the
  4 latest posts (Dec 2026) stored in `src/assets/images/instagram/` + `src/data/home.ts`.
  To keep it current: fetch via the Instagram Graph API at build time, or manage the list in Sanity.
- **Site search:** the header search posts to `/search/?q=`, which doesn't exist until the
  search page is built (WordPress search used `/?s=`).
- **Hero video** (`public/videos/baaps-2026.mp4`, 7 MB) is served from the repo. Consider moving
  it to Vercel Blob, Mux or the Sanity file CDN.
- Pages other than the homepage still need migrating.
