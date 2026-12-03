import { useEffect } from 'react'

// Hook propio: escucha el teclado mientras el componente está en pantalla.
// Recibe un objeto "tecla → qué hacer", por ejemplo:
//   useTeclado({ ArrowDown: bajar, ArrowUp: subir, Enter: entrar })
// Así cada página solo dice QUÉ hace cada tecla, y el CÓMO se escribe una sola vez aquí
export function useTeclado(acciones) {
  // Sin lista de dependencias: el efecto se repite tras cada repintado.
  // Así la función de cada tecla siempre ve los datos actuales (por ejemplo, qué opción está seleccionada)
  useEffect(() => {
    function alPulsarTecla(evento) {
      const accion = acciones[evento.key]

      // Una tecla que esta página no usa: no hacemos nada
      if (!accion) {
        return
      }

      // Una tecla que sí usa: anulamos lo que haría el navegador por su cuenta
      // (con las flechas, mover la página; con Enter, "pulsar" el botón que tenga el foco)
      evento.preventDefault()
      accion()
    }

    window.addEventListener('keydown', alPulsarTecla)

    // Limpieza: antes de repetir el efecto (o al salir de la página) quitamos el "oído" viejo
    return () => window.removeEventListener('keydown', alPulsarTecla)
  })
}
