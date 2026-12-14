import { defineField, defineType } from 'sanity';

export const ghlForm = defineType({
  name: 'ghlForm',
  title: 'GoHighLevel form',
  type: 'object',
  fields: [
    defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'formId',
      title: 'Form ID',
      type: 'string',
      description: 'From the GHL embed code: …/widget/form/<FORM ID>',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'height', type: 'number', description: 'Initial height in pixels (from the embed code).', initialValue: 600 }),
  ],
  preview: { select: { title: 'name', subtitle: 'formId' } },
});
