# Sanity CMS plan (phase 2)

Sanity project: `lw6lmh7o`. The frontend is already shaped for it: every component takes typed
props (`src/lib/types.ts`) and all content sits in `src/data/*.ts`. Moving to Sanity means
replacing those data modules with GROQ queries that return the same shapes.

## Proposed schema

**Singletons**
- `siteSettings`: name, phone, tracking IDs (GTM, Meta Pixel, GHL chat), GHL form references,
  default SEO, social links, offices[], footer copy, copyright, legal links
- `navigation`: mainNav[], moreNav[], secondaryNav[] (recursive `navItem`: label, link?, children[])
- `homePage`: SEO + an ordered `sections[]` array (page builder)

**Section objects** (one per component in `src/components/home/`)
`hero`, `featuredIn`, `intro`, `story`, `paths`, `ctaBanner` (Generate), `testimonial`,
`faq`, `resources`, `about`, `podcast`, `startsWithYou`, `contact`, `instagram`, `whyChooseUs`,
`leadPopup`

**Reusable documents**
- `pressLogo` (name, logo, link) and `clientLogo` (name, logo), referenced by the logo carousels
- `faqItem` (question, answer as Portable Text), reusable on `/faqs/`
- `videoTestimonial` (YouTube ID, client, clinic)
- `ghlForm` (form ID, name, height)
- `office`

**Shared objects:** `link` (label, internal reference or URL, newTab), `seo`, `imageWithAlt`,
Portable Text with `strong`, `em`, `link`, bullet lists.

## Frontend changes needed

1. Add `@sanity/client` and `@sanity/image-url`; set `SANITY_PROJECT_ID`, `SANITY_DATASET`.
2. Widen `ImageSource` to accept Sanity images and add an `<SanityImage>` adapter.
   (`cdn.sanity.io` is already allowed in `astro.config.mjs`.)
3. Render Portable Text where `RichText` HTML strings are used today.
4. Add a Vercel deploy hook so publishing in Sanity triggers a rebuild.
5. Write a one-off seed script to load the current `src/data/*.ts` content into Sanity.
