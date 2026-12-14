import { defineField, defineType } from 'sanity';

export const office = defineType({
  name: 'office',
  title: 'Office',
  type: 'object',
  fields: [
    defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'city', type: 'string', description: 'Shown as the faint script word behind the office name.' }),
    defineField({ name: 'addressLines', title: 'Address lines', type: 'array', of: [{ type: 'string' }] }),
    defineField({
      name: 'phones',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', type: 'string', title: 'Number as shown' },
            { name: 'href', type: 'string', title: 'Link', description: 'e.g. tel:+61291917388' },
            { name: 'note', type: 'string', description: 'e.g. (Mobile & WhatsApp)' },
          ],
          preview: { select: { title: 'label', subtitle: 'note' } },
        },
      ],
    }),
    defineField({ name: 'email', type: 'string' }),
  ],
  preview: { select: { title: 'name', subtitle: 'city' } },
});

export const socialLink = defineType({
  name: 'socialLink',
  title: 'Social link',
  type: 'object',
  fields: [
    defineField({
      name: 'network',
      type: 'string',
      options: { list: ['facebook', 'linkedin', 'youtube', 'instagram', 'tiktok', 'x'] },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'href', title: 'URL', type: 'url', validation: (r) => r.required() }),
  ],
  preview: { select: { title: 'network', subtitle: 'href' } },
});

export const faqItem = defineType({
  name: 'faqItem',
  title: 'Question',
  type: 'object',
  fields: [
    defineField({ name: 'question', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'answer', type: 'richText' }),
  ],
  preview: { select: { title: 'question' } },
});

export const youtubeVideo = defineType({
  name: 'youtubeVideo',
  title: 'YouTube video',
  type: 'object',
  fields: [
    defineField({
      name: 'videoId',
      title: 'YouTube video ID',
      type: 'string',
      description: 'The part after "watch?v=" in the YouTube link, e.g. pupwzfL8XJM',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'title', type: 'string' }),
  ],
  preview: { select: { title: 'title', subtitle: 'videoId' } },
});
