import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

export const mount = (container) => {
  createRoot(container).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
