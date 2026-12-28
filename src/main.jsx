import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The built page arrives already rendered; the dev server's does not.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
