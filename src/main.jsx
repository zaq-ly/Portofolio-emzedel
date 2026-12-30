import { studioPath } from './lib/sanityConfig'
import { moveStudioToNewTab } from './lib/studioTab'

const container = document.getElementById('root')
const isUnder = (path, base) => path === base || path.startsWith(`${base}/`)

let pathname = window.location.pathname.replace(/\/+$/, '') || '/'

// Alamat admin lama, supaya bookmark tetap berfungsi
for (const oldPath of [`${studioPath}/studio`, `${studioPath}/dashboard`]) {
  if (isUnder(pathname, oldPath)) {
    pathname = studioPath + pathname.slice(oldPath.length)
    window.history.replaceState(null, '', pathname + window.location.search + window.location.hash)
    break
  }
}

// Studio dimuat terpisah supaya CSS website tidak merusak tampilannya,
// dan pengunjung biasa tidak ikut mengunduh kode admin.
if (isUnder(pathname, studioPath)) {
  if (pathname !== studioPath || !moveStudioToNewTab()) {
    import('./studio/mount.jsx').then(({ mount }) => mount(container))
  }
} else {
  import('./mount.jsx').then(({ mount }) => mount(container))
}
