import { defineArrayMember, defineField, defineType } from 'sanity';
import { DocumentIcon } from '@sanity/icons/Document';
import { sectionTypes } from '../sections';
import { HEADING_HELP } from '../sections/helpers';

/** A standard inner page: banner + a list of sections (page builder). */
export const page = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  icon: DocumentIcon,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'banner', title: 'Banner' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({ name: 'title', type: 'string', group: 'content', validation: (r) => r.required(), description: 'Used in the breadcrumb and the Studio.' }),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'content',
      options: { source: 'title' },
      validation: (r) => r.required(),
      description: 'The URL path, e.g. "about-us" → /about-us/. Use "/" for nested paths (e.g. "services/seo").',
    }),
    defineField({
      name: 'headerTheme',
      title: 'Header colour',
      type: 'string',
      group: 'content',
      options: { list: [{ title: 'White (over a dark banner)', value: 'light' }, { title: 'Dark (over a light banner)', value: 'dark' }], layout: 'radio' },
      initialValue: 'light',
    }),
    defineField({ name: 'podcastBar', title: 'Show the podcast bar', type: 'boolean', group: 'content', initialValue: true }),
    defineField({
      name: 'sections',
      type: 'array',
      group: 'content',
      of: [...sectionTypes.map((t) => defineArrayMember({ type: t.name })), defineArrayMember({ type: 'layoutSection' })],
    }),

    defineField({
      name: 'banner',
      type: 'object',
      group: 'banner',
      options: { collapsible: false },
      fields: [
        defineField({ name: 'image', type: 'imageWithAlt', validation: (r) => r.required() }),
        defineField({ name: 'scriptWord', title: 'Script word', type: 'string', description: 'Handwritten word above the heading, e.g. "Hey!".' }),
        defineField({ name: 'heading', type: 'text', rows: 3, description: HEADING_HELP }),
        defineField({ name: 'bigHighlight', title: 'Enlarge the highlighted words', type: 'boolean', initialValue: false }),
        defineField({ name: 'text', type: 'text', rows: 3, description: 'Small text under the heading. New lines are kept.' }),
        defineField({ name: 'tagline', title: 'Award line', type: 'string', description: 'Optional line with an award icon between the heading and the text.' }),
        defineField({ name: 'plainHighlight', title: 'No underline on the highlighted words', type: 'boolean', initialValue: false }),
        defineField({ name: 'sideImage', title: 'Image beside the text', type: 'imageWithAlt', description: 'Optional: shows the text on the left and this image on the right.' }),
        defineField({ name: 'badge', type: 'imageWithAlt', description: 'Optional image under the heading (e.g. Google rating).' }),
        defineField({ name: 'kicker', title: 'Small line above the heading', type: 'text', rows: 2 }),
        defineField({ name: 'button', type: 'link', description: 'Optional button under the text.' }),
        defineField({ name: 'button2', title: 'Second button', type: 'link' }),
        defineField({
          name: 'bgVideo',
          title: 'Background video (URL)',
          type: 'url',
          description: 'Optional: a muted looping video played behind the text on desktop (the image shows on phones).',
        }),
        defineField({
          name: 'video',
          title: 'Video beside the text',
          type: 'object',
          description: 'Optional: shows the text on the left and this video on the right.',
          options: { collapsible: true, collapsed: true },
          fields: [
            defineField({ name: 'file', title: 'Video file (MP4)', type: 'file', options: { accept: 'video/mp4' } }),
            defineField({ name: 'url', title: 'or video URL', type: 'url' }),
            defineField({ name: 'poster', type: 'image' }),
            defineField({ name: 'mobileFile', title: 'Phone version (MP4, portrait)', type: 'file', options: { accept: 'video/mp4' } }),
            defineField({ name: 'mobileUrl', title: 'or phone version URL', type: 'url' }),
            defineField({ name: 'mobilePoster', title: 'Phone poster', type: 'image' }),
            defineField({ name: 'caption', type: 'text', rows: 2 }),
          ],
        }),
        defineField({ name: 'align', type: 'string', options: { list: ['center', 'left'], layout: 'radio', direction: 'horizontal' }, initialValue: 'center' }),
        defineField({
          name: 'fit',
          title: 'Image fit',
          type: 'string',
          options: { list: [{ title: 'Fill (crop)', value: 'cover' }, { title: 'Whole image', value: 'contain' }], layout: 'radio', direction: 'horizontal' },
          initialValue: 'cover',
        }),
        defineField({ name: 'hideText', title: 'Hide the text (the image already contains it)', type: 'boolean', initialValue: false }),
        defineField({ name: 'contentTop', title: 'Text position (% from top)', type: 'number', initialValue: 50, validation: (r) => r.min(10).max(90) }),
      ],
    }),

    defineField({
      name: 'popupForm',
      title: 'Popup form',
      type: 'ghlForm',
      group: 'content',
      description: 'Optional: a form that opens in a popup. Any button on this page with the URL "#popup-form" opens it.',
      options: { collapsible: true, collapsed: true },
    }),
    defineField({ name: 'seo', type: 'seo', group: 'seo' }),
  ],
  preview: { select: { title: 'title', slug: 'slug.current', media: 'banner.image' }, prepare: ({ title, slug, media }) => ({ title, subtitle: `/${slug ?? ''}/`, media }) },
});
