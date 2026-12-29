import { defineField, defineType } from 'sanity';
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list';

export default defineType({
  name: 'experience',
  title: 'Pengalaman',
  type: 'document',
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: 'experience' }),
    defineField({
      name: 'title',
      title: 'Posisi',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'institution',
      title: 'Instansi / perusahaan',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'year',
      title: 'Tahun',
      description: 'Contoh: 2025 atau 2025 - 2026',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'description', title: 'Deskripsi', type: 'text', rows: 8 }),
  ],
  preview: {
    select: { title: 'title', institution: 'institution', year: 'year' },
    prepare: ({ title, institution, year }) => ({
      title,
      subtitle: [institution, year].filter(Boolean).join(' · '),
    }),
  },
});
