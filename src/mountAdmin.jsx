import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Admin from './pages/Admin.jsx'

export const mount = (container) => {
  document.title = 'Admin portofolio'
  const robots = document.createElement('meta')
  robots.name = 'robots'
  robots.content = 'noindex, nofollow'
  document.head.append(robots)

  createRoot(container).render(
    <StrictMode>
      <Admin />
    </StrictMode>,
  )
}
