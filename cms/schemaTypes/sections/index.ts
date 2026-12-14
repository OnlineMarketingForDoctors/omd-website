import { defineField, defineType, type FieldDefinition } from 'sanity';
import { bool, choice, heading, img, list, lnk, prose, rich, str, txt } from './helpers';

/**
 * Page-builder sections for `page` documents. Each type has a matching
 * component in src/components/sections/ (same name, PascalCase).
 */
const section = (name: string, title: string, fields: FieldDefinition[], preview?: { title?: string; subtitle?: string; media?: string }) =>
  defineType({
    name,
    title,
    type: 'object',
    fields: [...fields, defineField({ name: 'anchorId', title: 'Anchor ID', type: 'string', description: 'Optional id for #links to this section.' })],
    preview: {
      select: { heading: preview?.title ?? 'heading', subtitle: preview?.subtitle ?? '', media: preview?.media ?? '' },
      prepare: (s: Record<string, unknown>) => ({
        title: String(s.heading ?? '').replace(/\*\*/g, '') || title,
        subtitle: s.subtitle ? `${title} · ${s.subtitle}` : title,
        media: s.media as never,
      }),
    },
  });

/* Shared blocks (content managed on the Home page) ------------------- */
const sharedNote = (what: string) =>
  defineField({ name: 'note', type: 'string', readOnly: true, initialValue: `Content comes from the Home page → ${what}.`, description: `Content comes from the Home page → ${what}.` });

export const featuredInSection = section('featuredInSection', 'As featured in (shared)', [sharedNote('As featured in')], { title: 'note' });
export const foundersSection = section('foundersSection', 'Founders card (shared)', [sharedNote('About')], { title: 'note' });
export const clientsSaySection = section(
  'clientsSaySection',
  'Client testimonial (shared)',
  [sharedNote('Testimonial'), str('heading', 'Heading on this page', 'Optional: replaces the Home page heading here.')],
  { title: 'heading' },
);

/* Generic sections ---------------------------------------------------- */
export const linkTilesSection = section('linkTilesSection', 'Link tiles ("dive deeper")', [
  str('heading', 'Heading'),
  bool('fullWidth', 'Full width tiles', 'Tiles run edge to edge instead of inside the page width.', true),
  list('tiles', 'Tiles', [str('label', 'Label'), str('href', 'URL'), img('image', 'Background image')]),
]);

export const proseSection = section(
  'proseSection',
  'Text (long form)',
  [
    img('background', 'Background image', 'Shown at full width behind the top of the section (desktop only).'),
    choice('width', 'Text width', ['narrow', 'full'], 'narrow'),
    choice('tone', 'Background', ['white', 'grey', 'black'], 'white'),
    prose('body', 'Content'),
  ],
  { title: 'body.0.children.0.text', media: 'background' },
);

export const photoCardSection = section(
  'photoCardSection',
  'Photo with card',
  [
    img('image', 'Background photo'),
    str('label', 'Vertical label', 'e.g. "About" (optional).'),
    str('intro', 'Small intro line'),
    str('scriptWord', 'Script word'),
    prose('body', 'Card text', 'Leave empty for a photo-only break.'),
    choice('cardSide', 'Card position', ['right', 'center'], 'right'),
    choice('variant', 'Style', ['fixed', 'framed'], 'fixed', 'fixed = full-height fixed photo · framed = shorter photo band with an outlined frame behind the card.'),
    bool('goldMobile', 'Gold gradient on mobile', 'Mobile shows a gold gradient instead of the photo.'),
  ],
  { title: 'scriptWord', media: 'image' },
);

export const textBlockSection = section('textBlockSection', 'Heading and text', [
  img('background', 'Background decoration', 'Shown at the top of the section.'),
  choice('tone', 'Background colour', ['white', 'grey'], 'white'),
  str('scriptWord', 'Script word'),
  heading(),
  choice('variant', 'Style', ['plain', 'card'], 'plain', 'Card = white box with shadow.'),
  prose('body', 'Text'),
  str('moreLabel', '"Read more" label'),
  prose('more', 'Hidden text (revealed by "Read more")'),
  lnk('button', 'Button'),
]);

export const ctaSection = section('ctaSection', 'Call to action', [
  img('background', 'Background decoration', 'Shown at the top of the section.'),
  choice('tone', 'Background colour', ['white', 'grey'], 'white'),
  heading(),
  txt('body', 'Text', 2),
  list('buttons', 'Buttons', 'link'),
  str('note', 'Small print under the buttons'),
]);

/* How We Roll --------------------------------------------------------- */
export const numberedValueSection = section(
  'numberedValueSection',
  'Numbered value',
  [
    str('number', 'Number'),
    heading(),
    choice('headingSize', 'Heading size', ['large', 'medium'], 'medium'),
    rich('body', 'Text'),
    choice('variant', 'Layout', ['photo', 'split', 'black', 'list'], 'photo', 'photo = white text over a full-height photo · split = text beside an image · black = white text on black · list = photo background with numbered cards.'),
    img('background', 'Background image'),
    bool('darkText', 'Dark text', 'Use for a light background photo.'),
    img('image', 'Side image (split layout)'),
    list('items', 'Numbered cards (list layout)', 'string'),
  ],
  { title: 'heading', subtitle: 'number', media: 'background' },
);

/* Founder pages ------------------------------------------------------- */
export const gallerySplitSection = section('gallerySplitSection', 'Heading + photo slider', [
  heading(),
  list('images', 'Slides', 'imageWithAlt'),
  txt('quote', 'Quote over the slides', 3),
]);

export const clientTestimonialsSection = section('clientTestimonialsSection', 'Client testimonials (list)', [
  heading(),
  defineField({ name: 'testimonials', title: 'Testimonials', type: 'array', of: [{ type: 'reference', to: [{ type: 'clientTestimonial' }] }] }),
]);

export const videoGallerySection = section('videoGallerySection', 'Video gallery', [
  heading(),
  list('videos', 'Videos', [
    str('title', 'Title'),
    defineField({ name: 'video', title: 'Video file (MP4)', type: 'file', options: { accept: 'video/mp4' } }),
    str('videoUrl', 'or video URL', 'Used when no file is uploaded (e.g. a video still hosted elsewhere).'),
    str('youtubeId', 'or YouTube video ID'),
    img('poster', 'Poster image'),
  ]),
]);

/* Team ---------------------------------------------------------------- */
export const teamSection = section('teamSection', 'Team (tabs)', [
  img('background', 'Background decoration', 'Shown at the top of the section.'),
  choice('tone', 'Background colour', ['white', 'grey'], 'white'),
  str('scriptWord', 'Script word'),
  heading(),
  list('departments', 'Tabs', [
    str('name', 'Tab name'),
    defineField({
      name: 'members',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'member', type: 'reference', to: [{ type: 'teamMember' }], validation: (r) => r.required() }),
            str('role', 'Role on the card', 'Optional: overrides the member\'s role in this tab.'),
          ],
          preview: { select: { title: 'member.name', subtitle: 'role', media: 'member.photo' } },
        },
      ],
    }),
  ]),
]);

/* About Us ------------------------------------------------------------ */
export const introStatsSection = section('introStatsSection', 'Intro with stats', [
  img('background', 'Background decoration', 'Shown at the top of the section.'),
  choice('tone', 'Background colour', ['white', 'grey'], 'white'),
  img('image', 'Image'),
  heading(),
  rich('body', 'Text'),
  list('stats', 'Stats', [img('icon', 'Icon'), str('value', 'Value'), str('label', 'Label')]),
]);

export const logosStorySection = section('logosStorySection', 'Story with press logos', [
  img('background', 'Background decoration', 'Shown at the top of the section.'),
  choice('tone', 'Background colour', ['white', 'grey'], 'white'),
  heading(),
  rich('body', 'Intro text'),
  list('logos', 'Logos', 'imageWithAlt'),
  str('logosHref', 'Logos link'),
  img('image', 'Photo'),
  str('caption', 'Photo caption'),
  rich('closing', 'Closing text'),
]);

export const alternatingRowsSection = section('alternatingRowsSection', 'Alternating rows', [
  choice('tone', 'Background', ['light', 'grey', 'dark'], 'light'),
  img('background', 'Background decoration', 'Shown at the top of the section.'),
  choice('variant', 'Row style', ['plain', 'numbered', 'card'], 'plain'),
  bool('arrow', 'Show arrow above heading', undefined, true),
  heading(),
  rich('intro', 'Intro text'),
  list('rows', 'Rows', [
    img('image', 'Image (or video thumbnail)'),
    str('youtubeId', 'YouTube video ID (optional)'),
    str('caption', 'Image caption'),
    str('heading', 'Row heading'),
    rich('body', 'Text'),
  ]),
  str('moreLabel', '"Read more" label'),
  str('moreHeading', 'Hidden section heading'),
  rich('more', 'Hidden text (revealed by "Read more")'),
]);

export const missionVisionSection = section('missionVisionSection', 'Mission & vision cards', [
  str('heading', 'Heading (optional)'),
  list('cards', 'Cards', [str('title', 'Title'), txt('body', 'Text'), img('image', 'Background image')]),
]);

export const sectionTypes = [
  featuredInSection,
  foundersSection,
  clientsSaySection,
  linkTilesSection,
  proseSection,
  photoCardSection,
  textBlockSection,
  ctaSection,
  numberedValueSection,
  gallerySplitSection,
  clientTestimonialsSection,
  videoGallerySection,
  teamSection,
  introStatsSection,
  logosStorySection,
  alternatingRowsSection,
  missionVisionSection,
];
