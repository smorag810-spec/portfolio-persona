import { AnimatePresence } from 'motion/react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Inicio from './pages/Inicio'
import SobreMi from './pages/SobreMi'
import Skills from './pages/Skills'
import Proyectos from './pages/Proyectos'
import Contacto from './pages/Contacto'
import './App.css'

function App() {
  // La dirección actual (por ejemplo, /sobre-mi)
  const location = useLocation()

  return (
    // AnimatePresence espera a que termine la animación de salida
    // de la página vieja antes de mostrar la nueva
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Inicio />} />
        <Route path="/sobre-mi" element={<SobreMi />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/proyectos" element={<Proyectos />} />
        <Route path="/contacto" element={<Contacto />} />
        {/* Cualquier otra dirección (de momento) vuelve al menú */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </AnimatePresence>
  )
}

export default App