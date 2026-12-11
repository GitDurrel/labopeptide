import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Après une mise en ligne, un onglet resté ouvert peut demander un fichier qui n'existe plus :
// on recharge la page (au plus une fois par minute, pour éviter une boucle).
window.addEventListener('vite:preloadError', () => {
  try {
    if (Date.now() - Number(sessionStorage.getItem('lp_reload') || 0) < 60000) return
    sessionStorage.setItem('lp_reload', String(Date.now()))
    window.location.reload()
  } catch { /* ignore */ }
})

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
