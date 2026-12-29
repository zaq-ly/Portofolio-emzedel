// Meminta CDN Sanity mengecilkan gambar dan memilih format terbaik (AVIF/WebP).
// URL lain, misalnya gambar lokal cadangan, dikembalikan apa adanya.
export const getOptimizedImageUrl = (url, width = 600, quality = 80) => {
  if (!url?.startsWith('https://cdn.sanity.io/')) return url;
  return `${url}?w=${width}&q=${quality}&fit=max&auto=format`;
};
