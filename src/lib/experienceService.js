import { sanityQuery } from './sanityClient';
import { experiences as staticExperiences } from '../data/experience';

const EXPERIENCE_QUERY = `*[_type == "experience"] | order(orderRank asc) {
  "id": _id, year, title, institution, description
}`;

export const fetchExperiences = async () => {
  try {
    return await sanityQuery(EXPERIENCE_QUERY);
  } catch (err) {
    console.warn('[Sanity] Gagal memuat pengalaman, memakai data cadangan:', err);
    return staticExperiences;
  }
};
