import { defineField, defineType } from 'sanity';
import { UsersIcon } from '@sanity/icons/Users';
import { CommentIcon } from '@sanity/icons/Comment';

export const teamMember = defineType({
  name: 'teamMember',
  title: 'Team member',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({ name: 'name', title: 'First name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'fullName', title: 'Full name', type: 'string' }),
    defineField({ name: 'role', type: 'string' }),
    defineField({ name: 'photo', type: 'imageWithAlt', description: 'Square-ish portrait on a plain background.' }),
    defineField({ name: 'signature', type: 'imageWithAlt', description: 'Handwritten signature shown in the pop-up.' }),
    defineField({ name: 'bio', type: 'richText', description: 'Shown in the pop-up when the card is clicked.' }),
  ],
  preview: { select: { title: 'name', subtitle: 'role', media: 'photo' } },
});

export const clientTestimonial = defineType({
  name: 'clientTestimonial',
  title: 'Client testimonial',
  type: 'document',
  icon: CommentIcon,
  fields: [
    defineField({ name: 'title', title: 'Clinic / doctor (heading)', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'quote', type: 'richText' }),
    defineField({ name: 'credit', type: 'string', description: 'e.g. "Dr Mark Attalla - Cosmetic Surgeon/Owner of Chelsea Cosmetics Melbourne"' }),
    defineField({ name: 'photo', type: 'imageWithAlt' }),
    defineField({ name: 'signature', type: 'imageWithAlt' }),
    defineField({ name: 'youtubeId', title: 'YouTube video ID', type: 'string' }),
  ],
  preview: { select: { title: 'title', subtitle: 'credit', media: 'photo' } },
});
