import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import IdiomaProvider from './idioma/IdiomaProvider'

// Si React se "cae" por un error inesperado, en vez de dejar la pantalla azul vacía
// mostramos la pantalla de error de index.html, con el mensaje del error
function alFallarReact(error) {
  console.error(error)
  window.mostrarPantallaDeError?.(error?.message || error)
}

createRoot(document.getElementById('root'), { onUncaughtError: alFallarReact }).render(
  <StrictMode>
    <IdiomaProvider>
      <HashRouter>
        <App />
      </HashRouter>
    </IdiomaProvider>
  </StrictMode>,
)