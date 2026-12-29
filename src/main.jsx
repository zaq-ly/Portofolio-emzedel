import { adminPath, studioPath } from './lib/sanityConfig'

const container = document.getElementById('root')
const isUnder = (path, base) => path === base || path.startsWith(`${base}/`)

let pathname = window.location.pathname.replace(/\/+$/, '') || '/'
const redirect = (path) => {
  window.history.replaceState(null, '', path + window.location.search + window.location.hash)
  pathname = path
}

if (pathname === `${adminPath}/dashboard`) {
  redirect(adminPath)
} else if (isUnder(pathname, adminPath) && pathname !== adminPath && !isUnder(pathname, studioPath)) {
  // Alamat Studio lama, misalnya /zaqlyneroth/structure
  redirect(studioPath + pathname.slice(adminPath.length))
}

// Studio dan halaman admin dimuat terpisah supaya CSS website tidak merusak tampilan Studio,
// dan pengunjung biasa tidak ikut mengunduh kode admin.
if (isUnder(pathname, studioPath)) {
  import('./studio/mount.jsx').then(({ mount }) => mount(container))
} else if (pathname === adminPath) {
  import('./mountAdmin.jsx').then(({ mount }) => mount(container))
} else {
  import('./mount.jsx').then(({ mount }) => mount(container))
}
