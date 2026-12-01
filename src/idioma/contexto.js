import { createContext, useContext } from 'react'

// El "contexto" del idioma: una caja que comparte el idioma con TODA la web
export const IdiomaContext = createContext(null)

// Atajo para usarlo desde cualquier componente:
// const { idioma, t, cambiarIdioma } = useIdioma()
export function useIdioma() {
  return useContext(IdiomaContext)
}