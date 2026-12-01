import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useIdioma } from '../idioma/contexto'
import './Menu.css'

// Lista de opciones del menú.
// Cada una tiene su tamaño (en px) y sus inclinaciones (en grados)
// para el efecto "cascada" de Persona 3. El texto de cada una está en textos.js
const opciones = [
  { id: 'sobre-mi', tamano: 92, inclinacionX: -6, inclinacionY: 8, sangria: 0 },
  { id: 'skills', tamano: 74, inclinacionX: -10, inclinacionY: -8, sangria: 40 },
  { id: 'proyectos', tamano: 82, inclinacionX: -3, inclinacionY: -4, sangria: 16 },
  { id: 'contacto', tamano: 70, inclinacionX: -5, inclinacionY: 6, sangria: 48 },
]

function Menu() {
  // Estado: posición (0, 1, 2 o 3) de la opción seleccionada. Empieza en la primera
  const [seleccionada, setSeleccionada] = useState(0)

  // Función de React Router para cambiar de página
  const navigate = useNavigate()

  // Los textos en el idioma actual
  const { t } = useIdioma()

  // Al tocar o hacer clic: la cuña salta a esa opción y, tras un instante, entramos.
  // Así en el móvil también se ve la animación antes de cambiar de página
  function elegir(indice) {
    setSeleccionada(indice)
    setTimeout(() => navigate(`/${opciones[indice].id}`), 300)
  }

  // Escuchamos el teclado mientras el menú está en pantalla
  useEffect(() => {
    function alPulsarTecla(evento) {
      if (evento.key === 'ArrowDown') {
        evento.preventDefault()
        // Baja una; si está en la última, vuelve a la primera
        setSeleccionada((seleccionada + 1) % opciones.length)
      }

      if (evento.key === 'ArrowUp') {
        evento.preventDefault()
        // Sube una; si está en la primera, salta a la última
        setSeleccionada((seleccionada - 1 + opciones.length) % opciones.length)
      }

      if (evento.key === 'Enter') {
        // Vamos a la página de la opción: por ejemplo, /sobre-mi
        navigate(`/${opciones[seleccionada].id}`)
      }
    }

    window.addEventListener('keydown', alPulsarTecla)

    // Limpieza: dejamos de escuchar cuando el efecto se repite o el menú desaparece
    return () => window.removeEventListener('keydown', alPulsarTecla)
  }, [seleccionada, navigate])

  return (
    <nav className="menu">
      <ul>
        {opciones.map((opcion, indice) => {
          const esActiva = indice === seleccionada

          // Cuanto más lejos de la seleccionada, más transparente (efecto profundidad)
          const distancia = Math.abs(indice - seleccionada)
          const opacidad = esActiva ? 1 : Math.max(0.45, 1 - distancia * 0.2)

          return (
            <li
              key={opcion.id}
              className={esActiva ? 'menu-opcion activa' : 'menu-opcion'}
              style={{
                // La escala la decide el CSS: 1 en ordenador, más pequeña en el móvil
                fontSize: `calc(${opcion.tamano}px * var(--escala-menu))`,
                marginLeft: `calc(${opcion.sangria}px * var(--escala-menu))`,
                opacity: opacidad,
              }}
              // Solo el ratón selecciona al pasar por encima (en el móvil no existe "pasar por encima")
              onPointerEnter={(evento) => {
                if (evento.pointerType === 'mouse') {
                  setSeleccionada(indice)
                }
              }}
              onClick={() => elegir(indice)}
            >
              <div
                className="opcion-caja"
                style={{
                  transform: `skewX(${opcion.inclinacionX}deg) skewY(${opcion.inclinacionY}deg)`,
                  // Cada opción entra un poco más tarde que la anterior
                  animationDelay: `${0.45 + indice * 0.08}s`,
                }}
              >
                <span className="cuna-sombra" />
                <span className="cuna" />
                <span className="texto-base">{t.menu[opcion.id]}</span>
                <span className="texto-rojo" aria-hidden="true">{t.menu[opcion.id]}</span>
              </div>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export default Menu