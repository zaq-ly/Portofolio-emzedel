import { studioPath } from './sanityConfig';

// Menandai tab yang terakhir menampilkan website.
const WEBSITE_FLAG = 'tab-website';

const openStudio = () => {
  // Dihapus dulu, karena tab baru menyalin sessionStorage dan bisa ikut membuka tab lagi.
  sessionStorage.removeItem(WEBSITE_FLAG);
  // Nama ini dipakai link "Lihat website" di Studio untuk kembali ke tab ini.
  window.name = 'website-portofolio';
  return window.open(studioPath, 'studio-portofolio');
};

export const setupWebsiteTab = () => {
  const mark = () => sessionStorage.setItem(WEBSITE_FLAG, '1');
  mark();
  // Tombol kembali bisa memulihkan halaman tanpa menjalankan ulang kode
  window.addEventListener('pageshow', mark);

  // Alt+Shift+A membuka Studio di tab baru
  window.addEventListener('keydown', (event) => {
    if (!event.altKey || !event.shiftKey || event.code !== 'KeyA' || event.repeat) return;
    event.preventDefault();
    openStudio();
    mark();
  });
};

// Saat alamat Studio diketik di tab website: buka Studio di tab baru, lalu kembalikan tab ini ke website.
// Hasilnya false kalau tab ini bukan tab website atau browser memblokir pop-up.
export const moveStudioToNewTab = () => {
  if (!sessionStorage.getItem(WEBSITE_FLAG)) return false;
  if (!openStudio()) return false;
  window.history.back();
  return true;
};
