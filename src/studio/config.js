import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list';
import { projectId, dataset, studioPath } from '../lib/sanityConfig';
import Navbar from './Navbar';
import category from './schemas/category';
import project from './schemas/project';
import experience from './schemas/experience';

const structure = (S, context) => {
  const projectList = (id, title, filter) =>
    orderableDocumentListDeskItem({ type: 'project', id, title, filter, S, context });

  return S.list()
    .title('Konten')
    .items([
      projectList('semua-proyek', 'Semua proyek'),
      projectList('proyek-it', 'IT Development', 'category->group == "it"'),
      projectList('karya-visual', 'Karya visual', 'category->group == "visual"'),
      projectList('sertifikat', 'Sertifikat', 'category->group == "certificate"'),
      projectList('halaman-utama', 'Tampil di halaman utama', 'isFeatured == true'),
      S.divider(),
      orderableDocumentListDeskItem({ type: 'experience', title: 'Pengalaman', S, context }),
      S.documentTypeListItem('category').title('Kategori'),
    ]);
};

export default defineConfig({
  name: 'default',
  title: 'Portofolio MZL',
  projectId,
  dataset,
  basePath: studioPath,
  plugins: [structureTool({ title: 'Konten', structure })],
  studio: { components: { navbar: Navbar } },
  schema: { types: [project, category, experience] },
});
