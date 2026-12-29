import { sanityQuery } from './sanityClient';
import { fromStaticProject } from '../utils/projects';
import { projects as staticProjects } from '../data/projects';

const PROJECTS_QUERY = `*[_type == "project"] | order(orderRank asc) {
  "id": coalesce(string(legacyId), _id),
  title,
  "category": coalesce(category->title, ""),
  "group": coalesce(category->group, "visual"),
  "description": coalesce(description, ""),
  "tags": coalesce(tags, []),
  "images": coalesce(images[defined(asset)]{ "label": coalesce(label, ""), "url": asset->url }, []),
  "techStack": coalesce(techStack, []),
  "liveUrl": coalesce(liveUrl, ""),
  "githubUrl": coalesce(githubUrl, ""),
  "isFeatured": coalesce(isFeatured, false)
}`;

let cached = null;

// Satu request dipakai bersama oleh semua section dan halaman selama tab terbuka.
export const fetchProjects = () => {
  cached ??= sanityQuery(PROJECTS_QUERY).catch((err) => {
    console.warn('[Sanity] Gagal memuat proyek, memakai data cadangan:', err);
    cached = null;
    return staticProjects.map(fromStaticProject);
  });
  return cached;
};
