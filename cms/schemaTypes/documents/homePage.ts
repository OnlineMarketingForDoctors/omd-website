import { defineField, defineType, type FieldDefinition } from 'sanity';
import { HomeIcon } from '@sanity/icons/Home';

/**
 * The homepage. One tab per section, in page order. Field names mirror the
 * props of the matching component in src/components/home/.
 */

const img = (name: string, title?: string, description?: string) =>
  defineField({ name, title, type: 'imageWithAlt', description });
const str = (name: string, title?: string, description?: string) => defineField({ name, title, type: 'string', description });
const txt = (name: string, title?: string, rows = 3) => defineField({ name, title, type: 'text', rows });
const rich = (name: string, title?: string) => defineField({ name, title, type: 'richText' });
const lnk = (name: string, title?: string) => defineField({ name, title, type: 'link' });
const script = (name = 'eyebrow') =>
  str(name, 'Script word', 'The large handwritten word above the heading (e.g. "FAQ").');

const section = (name: string, title: string, fields: FieldDefinition[], description?: string) =>
  defineField({
    name,
    title,
    type: 'object',
    group: name,
    description,
    options: { collapsible: false },
    fields,
  });

const sections = [
  ['hero', 'Hero'],
  ['featuredIn', 'As featured in'],
  ['intro', 'Intro & clinics'],
  ['story', 'Story'],
  ['paths', 'Two paths'],
  ['generate', 'Generate CTA'],
  ['testimonial', 'Testimonial'],
  ['faq', 'FAQ'],
  ['resources', 'Resources'],
  ['about', 'About'],
  ['podcast', 'Podcast'],
  ['startsWithYou', 'Starts with you'],
  ['contact', 'Contact'],
  ['instagram', 'Instagram'],
  ['whyChooseUs', 'Why choose us'],
  ['leadPopup', 'Lead popup'],
] as const;

export const homePage = defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  icon: HomeIcon,
  groups: [{ name: 'seo', title: 'SEO' }, ...sections.map(([name, title], i) => ({ name, title, default: i === 0 }))],
  fields: [
    defineField({ name: 'seo', title: 'SEO', type: 'seo', group: 'seo' }),

    section('hero', 'Hero', [
      str('headingBefore', 'Heading – start'),
      str('headingHighlight', 'Heading – green part'),
      str('headingAfter', 'Heading – end'),
      rich('body'),
      lnk('primaryCta', 'Primary button'),
      lnk('secondaryCta', 'Secondary button'),
      defineField({ name: 'video', title: 'Video (MP4)', type: 'file', options: { accept: 'video/mp4' } }),
      img('videoPoster', 'Video cover image'),
      img('ratingImage', 'Google rating badge'),
      str('ratingHref', 'Rating badge link'),
    ]),

    section('featuredIn', 'As featured in', [
      str('heading'),
      str('href', 'Logo link', 'Where the press logos link to.'),
      defineField({ name: 'logos', type: 'array', of: [{ type: 'imageWithAlt' }], options: { layout: 'grid' } }),
    ]),

    section('intro', 'Intro & clinics', [
      str('heading'),
      str('subheading'),
      defineField({ name: 'points', title: 'Tick points', type: 'array', of: [{ type: 'string' }] }),
      defineField({ name: 'clientLogos', title: 'Clinic logos', type: 'array', of: [{ type: 'imageWithAlt' }], options: { layout: 'grid' } }),
    ]),

    section('story', 'Story', [
      str('anchorId', 'Anchor ID', 'The "Learn More" button in the hero scrolls here (#more).'),
      str('heading'),
      defineField({
        name: 'blocks',
        title: 'Story blocks',
        description: 'Alternate text-left / image-left automatically.',
        type: 'array',
        of: [
          {
            type: 'object',
            name: 'storyBlock',
            fields: [str('heading', 'Heading (optional)'), rich('body'), img('image')],
            preview: { select: { title: 'heading', media: 'image' }, prepare: ({ title, media }) => ({ title: title || 'Story block', media }) },
          },
        ],
      }),
    ]),

    section('paths', 'Two paths', [
      str('heading'),
      rich('body'),
      defineField({
        name: 'cards',
        type: 'array',
        of: [
          {
            type: 'object',
            name: 'pathCard',
            fields: [img('image'), str('title'), str('highlight', 'Green part of title'), txt('body'), lnk('cta', 'Button')],
            preview: { select: { title: 'title', subtitle: 'highlight', media: 'image' } },
          },
        ],
        validation: (r) => r.max(2),
      }),
    ]),

    section('generate', 'Generate CTA', [img('background', 'Background image'), str('heading'), txt('body'), str('subheading'), lnk('cta', 'Button')]),

    section('testimonial', 'Testimonial', [
      img('background', 'Background image'),
      str('heading'),
      rich('quote'),
      str('author'),
      str('role'),
      lnk('website'),
      defineField({ name: 'video', title: 'Quote video (play button)', type: 'youtubeVideo' }),
      defineField({ name: 'videos', title: 'Video carousel', type: 'array', of: [{ type: 'youtubeVideo' }] }),
    ]),

    section('faq', 'FAQ', [
      script(),
      str('heading'),
      img('image'),
      defineField({ name: 'items', title: 'Questions', type: 'array', of: [{ type: 'faqItem' }] }),
    ]),

    section('resources', 'Resources', [
      script(),
      str('heading'),
      txt('body'),
      defineField({
        name: 'items',
        type: 'array',
        of: [
          {
            type: 'object',
            name: 'resourceItem',
            fields: [img('image'), str('highlight', 'Green part of title'), str('title'), lnk('cta', 'Button')],
            preview: { select: { title: 'highlight', subtitle: 'title', media: 'image' } },
          },
        ],
      }),
    ]),

    section('about', 'About', [
      img('background', 'Background image (desktop & tablet)'),
      img('mobileImage', 'Photo (mobile)'),
      defineField({ name: 'signatures', type: 'array', of: [{ type: 'imageWithAlt' }] }),
      str('label', 'Vertical label'),
      str('greeting', 'Script greeting'),
      str('names'),
      str('role'),
      txt('body'),
      lnk('cta', 'Button'),
    ]),

    section('podcast', 'Podcast', [img('background', 'Background image'), script(), str('heading'), txt('body'), img('image'), lnk('cta', 'Button')]),

    section('startsWithYou', 'Starts with you', [
      img('background', 'Background image'),
      str('heading'),
      script('script'),
      str('subheading'),
      txt('body'),
      lnk('cta', 'Button'),
    ]),

    section('contact', 'Contact', [
      str('anchorId', 'Anchor ID'),
      img('image'),
      str('heading'),
      txt('body'),
      defineField({ name: 'form', type: 'ghlForm' }),
    ]),

    section('instagram', 'Instagram', [
      script(),
      str('heading'),
      lnk('cta', 'Button'),
      defineField({
        name: 'posts',
        type: 'array',
        of: [
          {
            type: 'object',
            name: 'instagramPost',
            fields: [
              defineField({ name: 'href', title: 'Post URL', type: 'url' }),
              defineField({ name: 'type', type: 'string', options: { list: ['image', 'video', 'carousel'], layout: 'radio' }, initialValue: 'image' }),
              img('image'),
            ],
            preview: { select: { title: 'href', subtitle: 'type', media: 'image' } },
          },
        ],
      }),
    ]),

    section('whyChooseUs', 'Why choose us', [
      script(),
      txt('heading', 'Heading (line breaks are kept)', 2),
      rich('body'),
      str('readMoreLabel', '"Read more" button label'),
      rich('readMore', 'Read more content'),
      lnk('cta', 'Button'),
    ]),

    section('leadPopup', 'Lead popup', [
      defineField({ name: 'enabled', type: 'boolean', initialValue: true }),
      defineField({ name: 'delaySeconds', title: 'Delay (seconds)', type: 'number', initialValue: 30 }),
      defineField({
        name: 'referrerSources',
        title: 'Show to visitors arriving from',
        type: 'array',
        of: [{ type: 'string' }],
        options: { list: [{ title: 'Search engines', value: 'search' }, { title: 'Other websites', value: 'external' }] },
      }),
      img('image'),
      str('heading'),
      str('subheading'),
      txt('body'),
      defineField({ name: 'form', type: 'ghlForm' }),
    ], 'Opens once per session for qualifying visitors.'),
  ],
  preview: { prepare: () => ({ title: 'Home page' }) },
});
