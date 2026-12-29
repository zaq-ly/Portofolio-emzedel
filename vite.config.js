import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Library Studio menyalin seluruh import.meta.env ke bundle publik,
  // jadi hanya variabel dengan awalan ini yang boleh terbaca.
  envPrefix: 'VITE_SANITY_',
  // Port tetap, karena Sanity hanya menerima alamat yang terdaftar di CORS origins.
  server: { port: 5273, strictPort: true },
})
