import { defineField, defineType } from 'sanity';

export const CATEGORY_GROUPS = [
  { value: 'it', title: 'IT Development' },
  { value: 'visual', title: 'Karya Visual' },
  { value: 'certificate', title: 'Sertifikat' },
];

export default defineType({
  name: 'category',
  title: 'Kategori',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Nama kategori',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'group',
      title: 'Tampil di bagian',
      description: 'Menentukan di bagian website mana proyek dengan kategori ini muncul.',
      type: 'string',
      options: { list: CATEGORY_GROUPS, layout: 'radio' },
      initialValue: 'visual',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: 'title', group: 'group' },
    prepare: ({ title, group }) => ({
      title,
      subtitle: CATEGORY_GROUPS.find((g) => g.value === group)?.title,
    }),
  },
});
