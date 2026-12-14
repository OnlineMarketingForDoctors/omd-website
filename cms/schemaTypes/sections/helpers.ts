import { defineField, type FieldDefinition } from 'sanity';

export const img = (name: string, title?: string, description?: string) => defineField({ name, title, type: 'imageWithAlt', description });
export const str = (name: string, title?: string, description?: string) => defineField({ name, title, type: 'string', description });
export const txt = (name: string, title?: string, rows = 3, description?: string) => defineField({ name, title, type: 'text', rows, description });
export const rich = (name: string, title?: string, description?: string) => defineField({ name, title, type: 'richText', description });
export const prose = (name: string, title?: string, description?: string) => defineField({ name, title, type: 'pageText', description });
export const lnk = (name: string, title?: string) => defineField({ name, title, type: 'link' });
export const bool = (name: string, title: string, description?: string, initialValue = false) =>
  defineField({ name, title, type: 'boolean', description, initialValue });
export const list = (name: string, title: string, of: FieldDefinition[] | string, description?: string) =>
  defineField({
    name,
    title,
    type: 'array',
    description,
    of: typeof of === 'string' ? [{ type: of }] : [{ type: 'object', fields: of }],
  });
export const choice = (name: string, title: string, options: string[], initialValue?: string, description?: string) =>
  defineField({ name, title, type: 'string', options: { list: options, layout: 'radio', direction: 'horizontal' }, initialValue, description });

/** Heading HTML convention used across sections. */
export const HEADING_HELP = 'Wrap words in **double asterisks** to highlight them in green (underlined). Use a new line for a line break.';
export const heading = (name = 'heading', title = 'Heading') => defineField({ name, title, type: 'text', rows: 2, description: HEADING_HELP });
