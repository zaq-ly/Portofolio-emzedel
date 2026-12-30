import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { setupWebsiteTab } from './lib/studioTab'

export const mount = (container) => {
  setupWebsiteTab()
  createRoot(container).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
