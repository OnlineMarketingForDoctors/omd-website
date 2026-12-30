import { defineField, defineType } from 'sanity';
import { CogIcon } from '@sanity/icons/Cog';

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  icon: CogIcon,
  groups: [
    { name: 'general', title: 'General', default: true },
    { name: 'podcast', title: 'Podcast bar' },
    { name: 'tracking', title: 'Tracking & forms' },
    { name: 'footer', title: 'Footer & offices' },
  ],
  fields: [
    defineField({ name: 'name', title: 'Site name', type: 'string', group: 'general', validation: (r) => r.required() }),
    defineField({ name: 'url', title: 'Live site URL', type: 'url', group: 'general', validation: (r) => r.required() }),
    defineField({ name: 'phone', title: 'Header "Call" link (mobile)', type: 'link', group: 'general' }),
    defineField({
      name: 'whatsapp',
      title: 'WhatsApp number (header icon)',
      description: 'International format, e.g. +447466374523. The header icon opens a WhatsApp chat with this number.',
      type: 'string',
      group: 'general',
    }),

    defineField({
      name: 'latestPodcast',
      title: 'Latest podcast episode',
      description: 'Plays in the black bar fixed to the bottom of inner pages.',
      type: 'object',
      group: 'podcast',
      fields: [
        defineField({ name: 'label', type: 'string', initialValue: 'Listen to our latest podcast episode' }),
        defineField({ name: 'title', title: 'Episode title', type: 'string' }),
        defineField({ name: 'audio', title: 'Audio file (MP3)', type: 'file', options: { accept: 'audio/*' } }),
      ],
    }),

    defineField({
      name: 'tracking',
      type: 'object',
      group: 'tracking',
      fields: [
        defineField({ name: 'gtmId', title: 'Google Tag Manager ID', type: 'string', description: 'e.g. GTM-T2RF6F5 (GA4 & Ads tags live inside GTM)' }),
        defineField({ name: 'metaPixelId', title: 'Meta Pixel ID', type: 'string' }),
        defineField({ name: 'ghlChatWidgetId', title: 'GoHighLevel chat widget ID', type: 'string' }),
      ],
    }),

    defineField({ name: 'social', title: 'Social links', type: 'array', of: [{ type: 'socialLink' }], group: 'footer' }),
    defineField({ name: 'offices', type: 'array', of: [{ type: 'office' }], group: 'footer' }),
    defineField({ name: 'footerAbout', title: 'Footer description', type: 'text', rows: 5, group: 'footer' }),
    defineField({
      name: 'googlePartner',
      title: 'Google Partner badge',
      type: 'object',
      group: 'footer',
      fields: [
        { name: 'href', type: 'url', title: 'Link' },
        { name: 'badge', type: 'url', title: 'Badge image URL' },
      ],
    }),
    defineField({ name: 'copyright', type: 'string', group: 'footer', description: 'Use {year} for the current year.' }),
    defineField({ name: 'legalLinks', title: 'Legal links', type: 'array', of: [{ type: 'link' }], group: 'footer' }),
  ],
  preview: { prepare: () => ({ title: 'Site settings' }) },
});
