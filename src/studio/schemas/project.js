import { defineArrayMember, defineField, defineType } from 'sanity';
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list';

export default defineType({
  name: 'project',
  title: 'Proyek',
  type: 'document',
  orderings: [orderRankOrdering],
  fieldsets: [
    { name: 'it', title: 'Khusus proyek IT', options: { collapsible: true, collapsed: false } },
  ],
  fields: [
    // Proyek baru otomatis berada di urutan paling atas.
    orderRankField({ type: 'project', newItemPosition: 'before' }),
    defineField({
      name: 'title',
      title: 'Judul',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Kategori',
      type: 'reference',
      to: [{ type: 'category' }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'images',
      title: 'Gambar',
      description: 'Bisa menarik beberapa file sekaligus ke sini. Gambar pertama menjadi sampul.',
      type: 'array',
      options: { layout: 'grid' },
      of: [
        defineArrayMember({
          type: 'image',
          fields: [
            defineField({
              name: 'label',
              title: 'Label',
              description: 'Opsional, misalnya "Halaman utama".',
              type: 'string',
            }),
          ],
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'description',
      title: 'Deskripsi',
      description: 'Untuk sertifikat, isi penerbit dan tahun. Contoh: Dicoding Academy / 2024',
      type: 'text',
      rows: 6,
    }),
    defineField({
      name: 'isFeatured',
      title: 'Tampilkan di halaman utama',
      description: 'Halaman utama memuat maksimal 5 proyek IT dan 6 karya visual teratas. Sertifikat selalu tampil.',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'tags',
      title: 'Tag',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'techStack',
      title: 'Tech stack',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      options: { layout: 'tags' },
      fieldset: 'it',
    }),
    defineField({ name: 'liveUrl', title: 'Link website', type: 'url', fieldset: 'it' }),
    defineField({ name: 'githubUrl', title: 'Link GitHub', type: 'url', fieldset: 'it' }),
    defineField({
      name: 'legacyId',
      title: 'ID lama',
      description: 'Menjaga link /project/... yang lama tetap berfungsi.',
      type: 'number',
      readOnly: true,
      hidden: ({ value }) => value === undefined,
    }),
  ],
  preview: {
    select: { title: 'title', category: 'category.title', featured: 'isFeatured', media: 'images.0' },
    prepare: ({ title, category, featured, media }) => ({
      title,
      subtitle: [category, featured && 'Halaman utama'].filter(Boolean).join(' · '),
      media,
    }),
  },
});
