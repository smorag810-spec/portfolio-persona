import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import IdiomaProvider from './idioma/IdiomaProvider'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <IdiomaProvider>
      <HashRouter>
        <App />
      </HashRouter>
    </IdiomaProvider>
  </StrictMode>,
)