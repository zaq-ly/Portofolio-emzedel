import { projectId, dataset, apiVersion } from './sanityConfig';

// Hanya membaca konten yang sudah dipublikasikan, lewat CDN Sanity. Tidak perlu token.
export const sanityQuery = async (query) => {
  const url = `https://${projectId}.apicdn.sanity.io/v${apiVersion}/data/query/${dataset}?query=${encodeURIComponent(query)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Sanity merespons ${res.status}`);
  const { result } = await res.json();
  return result;
};
