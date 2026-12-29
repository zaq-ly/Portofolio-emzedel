import { ArrowUpRight } from 'lucide-react';
import { studioPath } from '../lib/sanityConfig';

// Nama target tetap, jadi Studio dan website masing-masing memakai satu tab yang sama.
// Sengaja tanpa rel="noopener", karena itu membuat tab baru di setiap klik.
const STUDIO_TAB = 'studio-portofolio';
const WEBSITE_TAB = 'website-portofolio';

const shortcuts = [
  { label: 'Tambah proyek baru', path: '/intent/create/template=project;type=project/' },
  { label: 'Semua proyek', path: '/structure/semua-proyek' },
  { label: 'Tampil di halaman utama', path: '/structure/halaman-utama' },
  { label: 'Sertifikat', path: '/structure/sertifikat' },
  { label: 'Pengalaman', path: '/structure/orderable-experience' },
  { label: 'Kategori', path: '/structure/category' },
];

const Admin = () => (
  <main className="min-h-screen bg-[#0a0a0c] text-white px-6 py-16 sm:py-24">
    <div className="max-w-xl mx-auto">
      <h1 className="text-4xl font-bold tracking-tight">Admin portofolio</h1>
      <p className="mt-3 text-white/70">
        Ubah konten di dashboard, klik Publish, lalu cek hasilnya di website.
      </p>

      <div className="mt-8 flex flex-col sm:flex-row gap-3">
        <a
          href={studioPath}
          target={STUDIO_TAB}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold hover:bg-white/90 transition-colors"
        >
          Buka dashboard <ArrowUpRight size={18} aria-hidden="true" />
        </a>
        <a
          href="/"
          target={WEBSITE_TAB}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/20 font-semibold hover:bg-white/10 transition-colors"
        >
          Lihat website <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>

      <h2 className="mt-12 text-lg font-semibold">Langsung ke bagian</h2>
      <ul className="mt-3 border-t border-white/10">
        {shortcuts.map(({ label, path }) => (
          <li key={path} className="border-b border-white/10">
            <a
              href={`${studioPath}${path}`}
              target={STUDIO_TAB}
              className="flex items-center justify-between py-4 text-white/80 hover:text-white transition-colors"
            >
              {label} <ArrowUpRight size={18} aria-hidden="true" className="text-white/50" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  </main>
);

export default Admin;
