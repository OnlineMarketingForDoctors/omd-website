import { defineArrayMember, defineField, defineType } from 'sanity';
import { BlockElementIcon } from '@sanity/icons/BlockElement';

/**
 * Flexible layout builder used by the Services pages.
 *
 * A section is a tree of boxes (rows / columns, laid out with flexbox). Boxes
 * hold content blocks: text, image, video, accordion, tabs, or a shared block
 * (e.g. the case studies slider). Each box/block has optional styling for
 * desktop and an override list for phones (≤ 991px). Style entries are plain
 * CSS property/value pairs (e.g. padding-top: 150px).
 */

const cssRule = defineType({
  name: 'cssRule',
  title: 'Style',
  type: 'object',
  fields: [
    defineField({ name: 'prop', title: 'Property', type: 'string', description: 'CSS property, e.g. padding-top, background-color, text-align.' }),
    defineField({ name: 'value', type: 'string', description: 'e.g. 150px, #f4f6f7, center.' }),
    defineField({ name: 'target', title: 'Applies to (optional)', type: 'string', description: 'Leave empty for the block itself, or name what inside it to style, e.g. h2, p, img, a.' }),
  ],
  preview: { select: { p: 'prop', v: 'value', t: 'target' }, prepare: ({ p, v, t }) => ({ title: `${t ? t + ' → ' : ''}${p ?? ''}: ${v ?? ''}` }) },
});

const rules = (name: string, title: string, description?: string) =>
  defineField({ name, title, type: 'array', of: [defineArrayMember({ type: 'cssRule' })], description, options: { layout: 'list' } });

export const layoutStyle = defineType({
  name: 'layoutStyle',
  title: 'Style',
  type: 'object',
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({ name: 'bgImage', title: 'Background image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'bgImageMobile', title: 'Background image on phones', type: 'image', description: 'Optional: replaces the background image on phones.' }),
    defineField({
      name: 'overlay',
      title: 'Overlay over the background image',
      description: 'A see-through colour laid over the background image so text stays readable, e.g. rgba(0, 0, 0, 0.7) for 70% black.',
      type: 'string',
      validation: (r) => r.regex(/^(rgba?\([\d.,\s%]+\)|#[0-9a-f]{3,8})$/i, { name: 'colour' }),
    }),
    rules('css', 'Desktop styles'),
    rules('cssMobile', 'Phone styles (≤ 991px)', 'Only what changes on phones.'),
    rules('before', 'Decoration before (advanced)', 'Styles for a decorative ::before layer (e.g. a large faint number).'),
    rules('after', 'Decoration after (advanced)'),
    rules('beforeMobile', 'Decoration before on phones (advanced)'),
    rules('afterMobile', 'Decoration after on phones (advanced)'),
  ],
});

const common = [
  defineField({ name: 'label', type: 'string', description: 'Only shown in the Studio, to find this part quickly.' }),
  defineField({ name: 'style', type: 'layoutStyle' }),
];

const blockMembers = [
  'layoutBox',
  'layoutText',
  'layoutImage',
  'layoutVideo',
  'layoutAccordion',
  'layoutTabs',
  'layoutShared',
  'layoutHtml',
].map((type) => defineArrayMember({ type }));

const boxFields = [
  defineField({ name: 'label', type: 'string', description: 'Only shown in the Studio, to find this part quickly.' }),
  defineField({ name: 'container', title: 'Keep content within the page width', type: 'boolean', initialValue: false }),
  defineField({ name: 'slider', title: 'Show the parts as a slider (with arrows)', type: 'boolean', initialValue: false }),
  defineField({ name: 'slidesPerView', title: 'Slides shown at once on desktop', type: 'number', initialValue: 1, validation: (r) => r.min(1).max(6), hidden: ({ parent }) => !parent?.slider }),
  defineField({ name: 'slideGap', title: 'Gap between slides (px)', type: 'number', hidden: ({ parent }) => !parent?.slider }),
  defineField({ name: 'autoplay', title: 'Move to the next slide every … seconds (0 = off)', type: 'number', hidden: ({ parent }) => !parent?.slider }),
  defineField({ name: 'containerWidth', title: 'Content width (px)', type: 'number', description: 'Optional: content width when kept within the page width (default 1160).', hidden: ({ parent }) => !parent?.container }),
  defineField({
    name: 'layout',
    type: 'object',
    options: { collapsible: true, collapsed: true },
    fields: [
      defineField({ name: 'direction', type: 'string', options: { list: ['row', 'column'], layout: 'radio', direction: 'horizontal' }, initialValue: 'column' }),
      defineField({
        name: 'directionMobile',
        title: 'Direction on phones',
        type: 'string',
        options: { list: ['row', 'column', { title: 'column, reversed', value: 'column-reverse' }], layout: 'radio', direction: 'horizontal' },
      }),
      defineField({ name: 'wrap', type: 'boolean' }),
      defineField({ name: 'wrapMobile', title: 'Wrap on phones', type: 'boolean' }),
      defineField({ name: 'gap', title: 'Gap (px)', type: 'number' }),
      defineField({ name: 'gapMobile', title: 'Gap on phones (px)', type: 'number' }),
      defineField({ name: 'align', title: 'Align items', type: 'string', options: { list: ['flex-start', 'center', 'flex-end', 'stretch', 'baseline'] } }),
      defineField({ name: 'justify', title: 'Justify content', type: 'string', options: { list: ['flex-start', 'center', 'flex-end', 'space-between', 'space-around'] } }),
    ],
  }),
  defineField({ name: 'width', title: 'Width (% of the parent row)', type: 'number' }),
  defineField({ name: 'widthMobile', title: 'Width on phones (%)', type: 'number' }),
  defineField({ name: 'style', type: 'layoutStyle' }),
  defineField({ name: 'children', title: 'Content', type: 'array', of: blockMembers }),
];

export const layoutBox = defineType({
  name: 'layoutBox',
  title: 'Box (row / column)',
  type: 'object',
  icon: BlockElementIcon,
  fields: boxFields,
  preview: {
    select: { label: 'label', d: 'layout.direction', n: 'children.length' },
    prepare: ({ label, d }) => ({ title: label || 'Box', subtitle: d === 'row' ? 'Row' : 'Column' }),
  },
});

export const layoutText = defineType({
  name: 'layoutText',
  title: 'Text',
  type: 'object',
  fields: [
    ...common,
    defineField({ name: 'body', type: 'pageText' }),
    defineField({ name: 'moreLabel', title: '"Read more" button label', type: 'string' }),
    defineField({
      name: 'moreStyle',
      title: '"Read more" button style',
      type: 'string',
      options: { list: ['dark', 'green', 'outline', 'whiteBorder', 'greenBorder'], layout: 'radio', direction: 'horizontal' },
    }),
    defineField({ name: 'moreInline', title: 'Show "Read more" next to the button above it', type: 'boolean' }),
    defineField({ name: 'more', title: 'Hidden text (revealed by the button)', type: 'pageText' }),
  ],
  preview: { select: { label: 'label', t: 'body.0.children.0.text' }, prepare: ({ label, t }) => ({ title: label || t || 'Text', subtitle: 'Text' }) },
});

export const layoutHtml = defineType({
  name: 'layoutHtml',
  title: 'Custom HTML',
  type: 'object',
  description: 'Hand-made markup (e.g. the statistics chart). Scripts are removed.',
  fields: [...common, defineField({ name: 'html', type: 'text', rows: 12 })],
  preview: { select: { label: 'label' }, prepare: ({ label }) => ({ title: label || 'Custom HTML', subtitle: 'Custom HTML' }) },
});

export const layoutImage = defineType({
  name: 'layoutImage',
  title: 'Image',
  type: 'object',
  fields: [
    ...common,
    defineField({ name: 'image', type: 'imageWithAlt' }),
    defineField({
      name: 'imageUrl',
      title: 'or image address',
      type: 'url',
      description: 'For very large animated GIFs kept on another server. Used only when no image is uploaded above.',
    }),
    defineField({ name: 'imageAlt', title: 'Alternative text (for the image address)', type: 'string', hidden: ({ parent }) => !parent?.imageUrl }),
    defineField({ name: 'imageWidth', title: 'Width of the image at the address (px)', type: 'number', hidden: ({ parent }) => !parent?.imageUrl }),
    defineField({ name: 'imageHeight', title: 'Height of the image at the address (px)', type: 'number', hidden: ({ parent }) => !parent?.imageUrl }),
    defineField({ name: 'href', title: 'Link (optional)', type: 'string' }),
    defineField({ name: 'displayWidth', title: 'Display width (px)', type: 'number' }),
    defineField({
      name: 'zoom',
      title: 'Open full size when clicked',
      description: 'Clicking the image opens it full size, with arrows through the other images in this section that have this on.',
      type: 'boolean',
    }),
    defineField({
      name: 'popup',
      title: 'Pop-up gallery (opens on click)',
      type: 'object',
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({ name: 'title', type: 'string' }),
        defineField({ name: 'images', type: 'array', of: [defineArrayMember({ type: 'imageWithAlt' })] }),
        defineField({
          name: 'videos',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({ name: 'file', type: 'file', options: { accept: 'video/*' } }),
                defineField({ name: 'url', type: 'string' }),
                defineField({ name: 'youtubeId', type: 'string' }),
              ],
            }),
          ],
        }),
      ],
    }),
  ],
  preview: { select: { media: 'image', alt: 'image.alt' }, prepare: ({ media, alt }) => ({ media, title: alt || 'Image', subtitle: 'Image' }) },
});

export const layoutVideo = defineType({
  name: 'layoutVideo',
  title: 'Video',
  type: 'object',
  fields: [
    ...common,
    defineField({ name: 'youtubeId', title: 'YouTube video ID', type: 'string' }),
    defineField({ name: 'file', title: 'or video file', type: 'file', options: { accept: 'video/*' } }),
    defineField({ name: 'url', title: 'or video URL', type: 'string' }),
    defineField({ name: 'poster', type: 'image' }),
    defineField({ name: 'title', type: 'string' }),
    defineField({ name: 'autoplay', title: 'Autoplay muted, looping (no controls)', type: 'boolean' }),
  ],
  preview: { select: { t: 'title', y: 'youtubeId' }, prepare: ({ t, y }) => ({ title: t || y || 'Video', subtitle: 'Video' }) },
});

const items = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'array',
    of: [
      defineArrayMember({
        type: 'object',
        fields: [defineField({ name: 'title', type: 'string' }), defineField({ name: 'body', type: 'pageText' })],
        preview: { select: { title: 'title' } },
      }),
    ],
  });

export const layoutAccordion = defineType({
  name: 'layoutAccordion',
  title: 'Accordion',
  type: 'object',
  fields: [...common, items('items', 'Items')],
  preview: { select: { t: 'items.0.title' }, prepare: ({ t }) => ({ title: t || 'Accordion', subtitle: 'Accordion' }) },
});

export const layoutTabs = defineType({
  name: 'layoutTabs',
  title: 'Tabs',
  type: 'object',
  fields: [...common, items('tabs', 'Tabs')],
  preview: { select: { t: 'tabs.0.title' }, prepare: ({ t }) => ({ title: t || 'Tabs', subtitle: 'Tabs' }) },
});

export const layoutShared = defineType({
  name: 'layoutShared',
  title: 'Shared block',
  type: 'object',
  fields: [
    ...common,
    defineField({
      name: 'which',
      type: 'string',
      options: {
        list: [
          { title: 'Case studies slider', value: 'caseStudies' },
          { title: '"What our clients say" slider', value: 'clientsSlider' },
        ],
      },
    }),
  ],
  preview: { select: { w: 'which' }, prepare: ({ w }) => ({ title: w || 'Shared block', subtitle: 'Shared block' }) },
});

export const layoutSection = defineType({
  name: 'layoutSection',
  title: 'Flexible layout',
  type: 'object',
  icon: BlockElementIcon,
  fields: [...boxFields, defineField({ name: 'anchorId', title: 'Anchor ID', type: 'string' })],
  preview: { select: { label: 'label' }, prepare: ({ label }) => ({ title: label || 'Flexible layout', subtitle: 'Flexible layout' }) },
});

export const layoutTypes = [cssRule, layoutStyle, layoutBox, layoutText, layoutHtml, layoutImage, layoutVideo, layoutAccordion, layoutTabs, layoutShared, layoutSection];
