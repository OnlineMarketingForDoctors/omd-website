import { defineField, defineType } from 'sanity';
import { LinkIcon } from '@sanity/icons/Link';

export const link = defineType({
  name: 'link',
  title: 'Link',
  type: 'object',
  icon: LinkIcon,
  fields: [
    defineField({ name: 'label', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'href',
      title: 'URL',
      type: 'string',
      description: 'A path on this site ("/contact-us/"), an anchor ("#more") or a full URL.',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'newTab', title: 'Open in a new tab', type: 'boolean', initialValue: false }),
  ],
  preview: { select: { title: 'label', subtitle: 'href' } },
});
