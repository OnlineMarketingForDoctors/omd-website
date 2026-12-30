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
    { title: 'Handwritten script, extra large', value: 'scriptXL' },
    { title: 'Big handwritten initial, floated left (desktop only)', value: 'scriptDrop' },
    { title: 'Handwritten initial, floated left (desktop only)', value: 'scriptDropSm' },
    { title: 'Big handwritten initial, in line', value: 'scriptInitial' },
    { title: 'Serif numeral', value: 'serif' },
    { title: 'Serif numeral, medium', value: 'serifMd' },
    { title: 'Green', value: 'green' },
    { title: 'Large (200%)', value: 'large' },
    { title: 'Small', value: 'small' },
    { title: 'Price in USD (currency switcher)', value: 'usd' },
    { title: 'Price in GBP (currency switcher)', value: 'gbp' },
    { title: 'Price in AUD (currency switcher)', value: 'aud' },
    { title: 'Price in EUR (currency switcher)', value: 'eur' },
    { title: 'Keep the next line break on phones', value: 'brKeep' },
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
    { title: 'Heading 3 with short line under', value: 'h3line' },
    { title: 'Heading 4 with short line under', value: 'h4line' },
    { title: 'Pull quote (large serif, centred)', value: 'blockquote' },
    { title: 'Centred, larger text', value: 'center' },
  ],
  lists: [
    { title: 'Bullet', value: 'bullet' },
    { title: 'Numbered', value: 'number' },
    { title: 'Green ticks', value: 'check' },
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
      options: { list: ['dark', 'green', 'outline', 'whiteBorder', 'greenBorder'], layout: 'radio', direction: 'horizontal' },
      initialValue: 'dark',
    }),
    defineField({ name: 'sameLine', title: 'Next to the previous button', type: 'boolean', initialValue: false }),
  ],
  preview: { select: { title: 'label', subtitle: 'href' } },
});

export const inlineImage = defineType({
  name: 'inlineImage',
  title: 'Image',
  type: 'object',
  fields: [
    defineField({
      name: 'image',
      type: 'imageWithAlt',
      validation: (r) => r.custom((v, ctx) => (v || (ctx.parent as { imageUrl?: string })?.imageUrl ? true : 'Upload an image or give an image address')),
    }),
    defineField({
      name: 'imageUrl',
      title: 'or image address',
      type: 'url',
      description: 'For very large animated GIFs kept on another server. Used only when no image is uploaded above.',
    }),
    defineField({ name: 'imageAlt', title: 'Alternative text (for the image address)', type: 'string', hidden: ({ parent }) => !parent?.imageUrl }),
    defineField({
      name: 'align',
      type: 'string',
      options: { list: ['none', 'left', 'right', 'center'], layout: 'radio', direction: 'horizontal' },
      initialValue: 'none',
      description: 'left/right: text wraps around the image.',
    }),
    defineField({ name: 'width', title: 'Display width (px)', type: 'number' }),
    defineField({ name: 'href', title: 'Link (optional)', type: 'string' }),
  ],
  preview: { select: { media: 'image', title: 'image.alt' }, prepare: ({ media, title }) => ({ media, title: title || 'Image' }) },
});

export const videoEmbed = defineType({
  name: 'videoEmbed',
  title: 'Video',
  type: 'object',
  fields: [
    defineField({ name: 'youtubeId', title: 'YouTube video ID', type: 'string' }),
    defineField({ name: 'url', title: 'or video file URL', type: 'string' }),
    defineField({ name: 'file', title: 'or video file', type: 'file', options: { accept: 'video/*' } }),
    defineField({ name: 'poster', type: 'image' }),
  ],
  preview: { select: { y: 'youtubeId', u: 'url' }, prepare: ({ y, u }) => ({ title: y || u || 'Video' }) },
});

export const pageText = defineType({
  name: 'pageText',
  title: 'Page text',
  type: 'array',
  of: [
    block,
    defineArrayMember({ type: 'mediaText' }),
    defineArrayMember({ type: 'buttonLink' }),
    defineArrayMember({ type: 'inlineImage' }),
    defineArrayMember({ type: 'videoEmbed' }),
  ],
});
