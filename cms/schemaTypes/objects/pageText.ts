import { defineArrayMember, defineField, defineType } from 'sanity';

/**
 * Long-form rich text for inner pages. Adds headings h2–h6, underline, a
 * handwritten "script" style, pull quotes, and inline blocks (text beside an
 * image, a button) to the simple richText type.
 */
const marks = {
  decorators: [
    { title: 'Bold / highlight', value: 'strong' },
    { title: 'Italic', value: 'em' },
    { title: 'Underline', value: 'underline' },
    { title: 'Handwritten script', value: 'script' },
  ],
  annotations: [
    {
      name: 'link',
      type: 'object',
      title: 'Link',
      fields: [
        { name: 'href', type: 'string', title: 'URL', validation: (r: { required: () => unknown }) => r.required() },
        { name: 'newTab', type: 'boolean', title: 'Open in a new tab' },
      ],
    },
  ],
};

const block = defineArrayMember({
  type: 'block',
  styles: [
    { title: 'Normal', value: 'normal' },
    { title: 'Heading 2', value: 'h2' },
    { title: 'Heading 3', value: 'h3' },
    { title: 'Heading 4', value: 'h4' },
    { title: 'Heading 5', value: 'h5' },
    { title: 'Heading 6', value: 'h6' },
    { title: 'Pull quote (large serif, centred)', value: 'blockquote' },
    { title: 'Centred, larger text', value: 'center' },
  ],
  lists: [
    { title: 'Bullet', value: 'bullet' },
    { title: 'Numbered', value: 'number' },
  ],
  marks: marks as never,
});

export const mediaText = defineType({
  name: 'mediaText',
  title: 'Text beside an image',
  type: 'object',
  fields: [
    defineField({ name: 'body', type: 'richText' }),
    defineField({ name: 'image', type: 'imageWithAlt', validation: (r) => r.required() }),
    defineField({
      name: 'imageSide',
      title: 'Image side',
      type: 'string',
      options: { list: ['left', 'right'], layout: 'radio', direction: 'horizontal' },
      initialValue: 'right',
    }),
    defineField({ name: 'cite', title: 'Quote author (optional)', type: 'string', description: 'Shown bold under the text, e.g. for a quote.' }),
  ],
  preview: { select: { media: 'image', title: 'image.alt' }, prepare: ({ media, title }) => ({ media, title: title || 'Text + image' }) },
});

export const buttonLink = defineType({
  name: 'buttonLink',
  title: 'Button',
  type: 'object',
  fields: [
    defineField({ name: 'label', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'href', title: 'URL', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'style',
      type: 'string',
      options: { list: ['dark', 'green', 'outline'], layout: 'radio', direction: 'horizontal' },
      initialValue: 'dark',
    }),
  ],
  preview: { select: { title: 'label', subtitle: 'href' } },
});

export const pageText = defineType({
  name: 'pageText',
  title: 'Page text',
  type: 'array',
  of: [block, defineArrayMember({ type: 'mediaText' }), defineArrayMember({ type: 'buttonLink' })],
});
