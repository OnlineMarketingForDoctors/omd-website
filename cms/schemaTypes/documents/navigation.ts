import { defineField, defineType } from 'sanity';
import { MenuIcon } from '@sanity/icons/Menu';

export const navigation = defineType({
  name: 'navigation',
  title: 'Navigation',
  type: 'document',
  icon: MenuIcon,
  groups: [
    { name: 'header', title: 'Header', default: true },
    { name: 'footer', title: 'Footer' },
  ],
  fields: [
    defineField({ name: 'mainNav', title: 'Main menu (centre pill)', type: 'array', of: [{ type: 'navItem' }], group: 'header' }),
    defineField({ name: 'moreNav', title: '"More" panel', type: 'array', of: [{ type: 'navItem' }], group: 'header' }),
    defineField({ name: 'secondaryNav', title: '"More" panel – small links', type: 'array', of: [{ type: 'link' }], group: 'header' }),
    defineField({
      name: 'footerLocationColumns',
      title: 'Footer – locations (two columns)',
      type: 'array',
      group: 'footer',
      of: [
        {
          type: 'object',
          name: 'locationColumn',
          fields: [{ name: 'items', type: 'array', of: [{ type: 'navItem' }] }],
          preview: { select: { items: 'items' }, prepare: ({ items }) => ({ title: (items || []).map((i: { label: string }) => i.label).join(', ') }) },
        },
      ],
      validation: (r) => r.max(2),
    }),
    defineField({ name: 'footerServices', title: 'Footer – services', type: 'array', of: [{ type: 'link' }], group: 'footer' }),
    defineField({ name: 'footerPracticesTitle', title: 'Footer – practices heading', type: 'string', group: 'footer' }),
    defineField({ name: 'footerPractices', title: 'Footer – practices', type: 'array', of: [{ type: 'link' }], group: 'footer' }),
  ],
  preview: { prepare: () => ({ title: 'Navigation' }) },
});
