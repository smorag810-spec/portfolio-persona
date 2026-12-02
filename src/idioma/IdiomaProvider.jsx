import { useEffect, useState } from 'react'
import { IdiomaContext } from './contexto'
import textos from './textos'

// Idioma con el que empieza la web:
// 1) el que eligió el visitante la última vez (si lo hay)
// 2) si no, el de su navegador: español si empieza por "es", inglés en cualquier otro caso
function idiomaInicial() {
  try {
    const guardado = localStorage.getItem('idioma')
    if (guardado === 'es' || guardado === 'en') {
      return guardado
    }
  } catch {
    // Si el navegador no deja usar localStorage, seguimos con el del navegador
  }
    // "|| ''" por si algún navegador no indica su idioma
  return (navigator.language || '').startsWith('es') ? 'es' : 'en'
}

// Envuelve toda la web y le "presta" el idioma a todos los componentes
function IdiomaProvider({ children }) {
  // Le pasamos la FUNCIÓN (sin paréntesis): React solo la ejecuta la primera vez
  const [idioma, setIdioma] = useState(idiomaInicial)

  function cambiarIdioma(nuevo) {
    setIdioma(nuevo)
    try {
      localStorage.setItem('idioma', nuevo)
    } catch {
      // Si no se puede guardar, la web funciona igual (solo no lo recordará)
    }
  }

  // Avisamos al navegador del idioma de la página (<html lang="es">),
  // importante para los lectores de pantalla y para Google
  useEffect(() => {
    document.documentElement.lang = idioma
  }, [idioma])

  // "t" son los textos del idioma actual: t.menu.skills, t.contacto.titulo...
  const valor = { idioma, cambiarIdioma, t: textos[idioma] }

  return <IdiomaContext.Provider value={valor}>{children}</IdiomaContext.Provider>
}

export default IdiomaProvider