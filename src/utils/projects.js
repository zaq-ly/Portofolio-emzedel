const STATIC_CATEGORY = {
  uiux: { category: 'UI/UX Project', group: 'it' },
  'front-end project': { category: 'Front-End Project', group: 'it' },
};

// Menyamakan bentuk data cadangan di src/data/projects.js dengan hasil query Sanity.
export const fromStaticProject = (p) => ({
  id: String(p.id),
  title: p.title,
  category: p.category,
  group: 'visual',
  ...STATIC_CATEGORY[p.category.toLowerCase()],
  description: p.description || '',
  tags: p.tags || [],
  images: (p.image || '')
    .split(',')
    .filter((chunk) => chunk.trim())
    .map((chunk) => {
      const pipe = chunk.lastIndexOf('|');
      return { label: chunk.slice(0, Math.max(pipe, 0)).trim(), url: chunk.slice(pipe + 1).trim() };
    }),
  techStack: p.techStack || [],
  liveUrl: p.liveUrl || '',
  githubUrl: p.githubUrl || '',
  isFeatured: Boolean(p.isFeatured),
});

export const isITProject = (p) => p.group === 'it';
export const isCertificate = (p) => p.group === 'certificate';
export const isVisualProject = (p) => !isITProject(p) && !isCertificate(p);

export const getFirstProjectImage = (project) => project?.images?.[0]?.url || '';
