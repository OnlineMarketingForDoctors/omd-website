import { defineArrayMember, defineType } from 'sanity';

/** Simple rich text: paragraphs, h3/h4, bold, italic, links and bullet lists. */
export const richText = defineType({
  name: 'richText',
  title: 'Rich text',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Normal', value: 'normal' },
        { title: 'Heading 3', value: 'h3' },
        { title: 'Heading 4', value: 'h4' },
      ],
      lists: [{ title: 'Bullet', value: 'bullet' }],
      marks: {
        decorators: [
          { title: 'Bold', value: 'strong' },
          { title: 'Italic', value: 'em' },
        ],
        annotations: [
          {
            name: 'link',
            type: 'object',
            title: 'Link',
            fields: [
              { name: 'href', type: 'string', title: 'URL', validation: (r) => r.required() },
              { name: 'newTab', type: 'boolean', title: 'Open in a new tab' },
            ],
          },
        ],
      },
    }),
  ],
});
