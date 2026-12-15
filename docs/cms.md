# Sanity CMS

The site's content lives in Sanity (project **`lw6lmh7o`**, dataset **`production`**).
The Studio (the editing app) is built into the site at **`/studio/`**, so it deploys with the
site on Vercel. Locally: `npm run dev` → <http://localhost:4321/studio/>.

## What editors can change

| Studio item | What it controls |
| --- | --- |
| **Home page** | Every homepage section, one tab each (Hero, As featured in, … Lead popup) plus SEO. Text, buttons, images (with alt text), logos, FAQ, videos, Instagram posts, GoHighLevel form IDs, popup timing. |
| **Navigation** | Header pill menu, the "More" panel, footer locations/services/practices. Menus nest three levels deep. |
| **Pages** | Inner pages (About menu, Services menu …): banner, sections, SEO. Each page is a list of sections. |
| **Shared content (sliders)** | The case-study slider and the "what our clients say" quote slider used on several Services pages. Edit once, it updates everywhere. |
| **Site settings** | Site name/URL, tracking IDs (GTM, Meta Pixel, GHL chat widget), social links, offices, footer text, copyright (`{year}` = current year), legal links. |

### Services pages: the layout builder

The Services pages were laid out freely on the old site, so they use one flexible section type,
**Layout section**. A layout section holds *boxes* (which can hold more boxes) and *content
blocks*:

- **Box**: lays its parts out in a row or a column (direction, gap, alignment, separately for
  phones), optionally with a width in %, "Keep content within the page width", or "Show the parts
  as a slider".
- **Content blocks**: Text (rich text, with an optional "Read more" part), Image (optional link
  and popup gallery), Video (YouTube or file), Accordion, Tabs, Shared slider (case studies or
  client quotes), and Custom HTML (for the few special widgets, e.g. the quote calculator, the
  currency switcher and a GoHighLevel form; scripts are removed).
- **Style** (on every box and block, collapsed by default): background image (and a separate one
  for phones), plus CSS lines such as `padding-top: 90px`, split into desktop and phone
  (≤ 991px) lists. A line's optional *Applies to* field targets something inside the block
  (e.g. `h2` or `p`).

Rich text has a few site-specific marks: handwritten script (normal / extra large), serif
numeral, green, large, small, and *Price in USD/GBP/AUD/EUR* (only one currency shows at a time,
picked by the currency switcher on the AI Assistant page). Lists can be green-tick lists.

Design elements (brush strokes, arrows, footer backgrounds, the logo, icons) stay in code.

## How publishing works

The site is static: it reads published content from Sanity **when it builds**. After editing,
click **Publish**, then a new Vercel build makes it live (about a minute once the webhook below
is set up).

## One-time setup (needs a Sanity project admin)

1. **CORS origins**: sanity.io/manage → project → API → CORS origins → *Add*, with
   **Allow credentials** ticked:
   - `http://localhost:4321` (local development)
   - `https://onlinemarketingfordoctors.com` and `https://www.onlinemarketingfordoctors.com`
   - your Vercel URL, e.g. `https://omd-website.vercel.app` (or `https://*.vercel.app` for previews)
2. **Auto-rebuild on publish**
   - Vercel → project → Settings → Git → *Deploy Hooks* → create one for branch `main`; copy the URL.
   - sanity.io/manage → project → API → *Webhooks* → *Create*:
     URL = the deploy hook, Dataset = `production`, Trigger on = Create / Update / Delete,
     Filter = `_type in ["homePage", "navigation", "siteSettings", "page", "sharedContent", "teamMember", "clientTestimonial"]`, HTTP method = POST.
3. **Editors**: invite people under sanity.io/manage → project → Members.

## For developers

- Schema: `cms/schemaTypes/` (documents `homePage`, `navigation`, `siteSettings`).
  Studio structure: `cms/structure.ts`. Config: `sanity.config.ts`, `cms/env.ts`.
- Queries + mapping to component props: `src/lib/sanity.ts`. Image helpers: `src/lib/image.ts`.
  Images are pulled from `cdn.sanity.io` at build time and optimised by `astro:assets`.
- The dataset is **public** (readable without a token). If you make it private, add a read token
  (`SANITY_API_READ_TOKEN`) and pass it to the `sanity()` integration in `astro.config.mjs`.
- **Seeding:** `cms/seed/` holds the content imported from the WordPress homepage
  (`content/*.ts` + `assets/`). `npm run seed` writes it into the dataset (replacing the three
  documents); `npm run seed:dry` prints it. Needs a write token in `SANITY_WRITE_TOKEN`.
  Use it to fill a fresh dataset (e.g. staging). Don't re-run it on `production` once editors
  have made changes, or their edits will be overwritten.
- **Services pages seed:** `npm run seed:services -- [--dry] [--shared] [slug …]` imports
  `cms/seed/content/services/<slug>.json` (generated from the live pages) as `page-<slug>`
  documents, and with `--shared` the shared sliders from `_shared.json`. Images are read from a
  local copy of the WordPress uploads folder given in `SEED_WP_MIRROR` (not in git; e.g. an
  rsync/download of `wp-content/uploads`). Same warning: it replaces those documents.
- Layout sections render through `src/components/sections/LayoutSection.astro` and
  `layout/LayoutNode.astro`; their styles are compiled to one scoped `<style>` per section by
  `src/lib/layout.ts`. Sanity allows 20 levels of nesting in a document, so keep box trees shallow.
