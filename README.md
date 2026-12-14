# Online Marketing For Doctors — website

Rebuild of [onlinemarketingfordoctors.com](https://onlinemarketingfordoctors.com) with
[Astro](https://astro.build) and [Sanity](https://www.sanity.io) (project `lw6lmh7o`),
replacing the WordPress + Elementor site. Editors use the Studio at **`/studio/`** —
see **[docs/cms.md](docs/cms.md)** for what's editable and the one-time Sanity/Vercel setup.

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
npm run seed       # import the original homepage content into Sanity (see docs/cms.md)
```

The Studio runs at <http://localhost:4321/studio/> during `npm run dev`.

### Deploying to Vercel

Import the repo in Vercel. It auto-detects Astro: build command `npm run build`, output `dist`.
No environment variables are needed (the Sanity dataset is public). Then follow the one-time
setup in [docs/cms.md](docs/cms.md) (CORS origins + rebuild-on-publish webhook).

## Project structure

```
src/
  pages/index.astro            Homepage: loads content from Sanity, assembles the sections
  layouts/BaseLayout.astro     <head>, SEO meta, JSON-LD, tracking, header/footer
  components/
    layout/                    Header (pill menu + "More" panel), Footer, Tracking, NavList
    home/                      One component per homepage section
    ui/                        Button, Carousel, GhlForm, VideoModal, Icon
  lib/sanity.ts                GROQ queries → component props (Portable Text → HTML)
  lib/image.ts                 Sanity image → astro:assets helpers
  lib/types.ts                 Shared prop types
  assets/images/               Design assets only (brushes, arrows, logo, icons)
  styles/global.css            Design tokens, typography, buttons
cms/
  schemaTypes/                 Sanity schema (homePage, navigation, siteSettings + objects)
  structure.ts, env.ts         Studio desk structure, project settings
  seed/                        Original homepage content + images, and the import script
sanity.config.ts               Studio config (embedded at /studio/)
public/                        Fonts, favicons
```

**Editing content:** in the Studio (`/studio/`). Components only receive typed props, which
`src/lib/sanity.ts` builds from the Sanity documents.

## Carried over from the live site

| Item | Where |
| --- | --- |
| Google Tag Manager `GTM-T2RF6F5` (GA4/Ads run inside GTM) | Sanity → Site settings → Tracking |
| Meta Pixel `1926927687526959` | Sanity → Site settings → Tracking |
| GoHighLevel chat widget `692d44ed36936d69f797a7d7` | Sanity → Site settings → Tracking |
| GHL form "Contact SHORT" `fR2chSfDjXYlqwbo4AnZ` | Sanity → Home page → Contact |
| GHL form "Sold Before They Sit Down" `hqgguWswHT911ajzzRoU` | Sanity → Home page → Lead popup (30s delay, search/external visitors only, same as live) |
| LocalBusiness JSON-LD (Sydney, Melbourne) | `src/lib/structuredData.ts` |
| Yoast title/description, OG image | Sanity → Home page → SEO |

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
  4 latest posts (Dec 2026), editable in Sanity (Home page → Instagram). Automatic refresh via the
  Instagram Graph API is a possible next step.
- **Site search:** the header search posts to `/search/?q=`, which doesn't exist until the
  search page is built (WordPress search used `/?s=`).
- Pages other than the homepage still need migrating.
