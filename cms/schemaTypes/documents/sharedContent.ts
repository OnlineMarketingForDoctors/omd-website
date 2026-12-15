import { defineArrayMember, defineField, defineType } from 'sanity';
import { ShareIcon } from '@sanity/icons/Share';

/** Content shown on many pages: the case studies slider and the client quotes slider. */
export const sharedContent = defineType({
  name: 'sharedContent',
  title: 'Shared content',
  type: 'document',
  icon: ShareIcon,
  fields: [
    defineField({
      name: 'caseStudies',
      title: 'Case studies slider',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'title', type: 'string' }),
            defineField({ name: 'href', title: 'Link', type: 'string' }),
            defineField({ name: 'image', type: 'imageWithAlt' }),
          ],
          preview: { select: { title: 'title', media: 'image' } },
        }),
      ],
    }),
    defineField({
      name: 'quotes',
      title: 'Client quotes slider',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'name', type: 'string' }),
            defineField({ name: 'role', type: 'string' }),
            defineField({ name: 'quote', type: 'richText' }),
            defineField({ name: 'photo', type: 'imageWithAlt' }),
            defineField({ name: 'signature', type: 'imageWithAlt' }),
          ],
          preview: { select: { title: 'name', subtitle: 'role', media: 'photo' } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Shared content' }) },
});
