import { defineField, defineType } from 'sanity';

export const seo = defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required().max(70).warning('Keep titles under ~60 characters') }),
    defineField({ name: 'description', type: 'text', rows: 3, validation: (r) => r.required().max(170).warning('Keep descriptions under ~160 characters') }),
    defineField({ name: 'ogImage', title: 'Social share image', type: 'image', description: '1200×630 recommended.' }),
  ],
});
