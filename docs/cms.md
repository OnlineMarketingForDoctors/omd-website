# Sanity CMS

The site's content lives in Sanity (project **`lw6lmh7o`**, dataset **`production`**).
The Studio (the editing app) is built into the site at **`/studio/`**, so it deploys with the
site on Vercel. Locally: `npm run dev` → <http://localhost:4321/studio/>.

## What editors can change

| Studio item | What it controls |
| --- | --- |
| **Home page** | Every homepage section, one tab each (Hero, As featured in, … Lead popup) plus SEO. Text, buttons, images (with alt text), logos, FAQ, videos, Instagram posts, GoHighLevel form IDs, popup timing. |
| **Navigation** | Header pill menu, the "More" panel, footer locations/services/practices. Menus nest three levels deep. |
| **Site settings** | Site name/URL, tracking IDs (GTM, Meta Pixel, GHL chat widget), social links, offices, footer text, copyright (`{year}` = current year), legal links. |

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
     Filter = `_type in ["homePage", "navigation", "siteSettings"]`, HTTP method = POST.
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
