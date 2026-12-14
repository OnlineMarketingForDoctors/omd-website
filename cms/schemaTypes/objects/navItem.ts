import { defineField, defineType } from 'sanity';
import { MenuIcon } from '@sanity/icons/Menu';

/** Recursive menu item (menus nest up to three levels). */
export const navItem = defineType({
  name: 'navItem',
  title: 'Menu item',
  type: 'object',
  icon: MenuIcon,
  fields: [
    defineField({ name: 'label', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'href', title: 'URL', type: 'string', description: 'Leave empty for a heading that only opens a submenu.' }),
    defineField({ name: 'children', title: 'Submenu', type: 'array', of: [{ type: 'navItem' }] }),
  ],
  preview: {
    select: { title: 'label', subtitle: 'href', children: 'children' },
    prepare: ({ title, subtitle, children }) => ({
      title,
      subtitle: [subtitle, children?.length ? `${children.length} sub-items` : null].filter(Boolean).join(' · '),
    }),
  },
});
