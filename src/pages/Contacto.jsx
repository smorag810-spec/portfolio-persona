import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import videoFondo from '../assets/contacto.mp4'
import personaje1 from '../assets/char1.png'
import personaje2 from '../assets/char2.png'
import personaje3 from '../assets/char3.png'
import VideoBucle from '../components/VideoBucle'
import Transicion from '../components/Transicion'
import AyudaTeclas from '../components/AyudaTeclas'
import './Seccion.css'
import './Contacto.css'

// Los canales de contacto, como miembros del equipo
const canales = [
  {
    id: 'github',
    rol: 'Leader',
    colorRol: '#ffd21f',
    nombre: 'GitHub',
    imagen: personaje1,
    usuario: 'smorag810-spec',
    enlace: 'https://github.com/smorag810-spec',
    textoEnlace: 'github.com/smorag810-spec',
    accion: 'Ver mi código',
  },
  {
    id: 'linkedin',
    rol: 'Party',
    colorRol: '#3ce2ff',
    nombre: 'LinkedIn',
    imagen: personaje2,
    usuario: 'samuelmorag',
    enlace: 'https://www.linkedin.com/in/samuelmorag',
    textoEnlace: 'linkedin.com/in/samuelmorag',
    accion: 'Conectar conmigo',
  },
  {
    id: 'email',
    rol: 'Party',
    colorRol: '#3ce2ff',
    nombre: 'Email',
    imagen: personaje3,
    usuario: 'samuelmorag81',
    enlace: 'mailto:samuelmorag81@gmail.com',
    textoEnlace: 'samuelmorag81@gmail.com',
    accion: 'Escribirme un correo',
  },
]

// Abre el canal: el correo con el programa de email, y el resto en una pestaña nueva
function abrirCanal(canal) {
  if (canal.enlace.startsWith('mailto:')) {
    window.location.href = canal.enlace
  } else {
    window.open(canal.enlace, '_blank', 'noopener,noreferrer')
  }
}

function Contacto() {
  const navigate = useNavigate()

  // Qué canal está seleccionado
  const [seleccionado, setSeleccionado] = useState(0)

  // ¿Acabamos de copiar algo? Sirve para mostrar el aviso "¡Copiado!"
  const [copiado, setCopiado] = useState(false)

  const canal = canales[seleccionado]

  // Copia el texto del canal (la dirección o el enlace) al portapapeles
  async function copiar(texto) {
    try {
      await navigator.clipboard.writeText(texto)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 1500)
    } catch {
      // Si el navegador no deja copiar, no pasa nada: el texto sigue a la vista
    }
  }

  // Controles de teclado de esta página
  useEffect(() => {
    async function alPulsarTecla(evento) {
      if (evento.key === 'ArrowDown') {
        evento.preventDefault()
        setSeleccionado((seleccionado + 1) % canales.length)
      }

      if (evento.key === 'ArrowUp') {
        evento.preventDefault()
        setSeleccionado((seleccionado - 1 + canales.length) % canales.length)
      }

      if (evento.key === 'Enter') {
        abrirCanal(canales[seleccionado])
      }

      if (evento.key === 'c' || evento.key === 'C') {
        try {
          await navigator.clipboard.writeText(canales[seleccionado].textoEnlace)
          setCopiado(true)
          setTimeout(() => setCopiado(false), 1500)
        } catch {
          // Si el navegador no deja copiar, no hacemos nada
        }
      }

      if (evento.key === 'Escape') {
        navigate('/')
      }
    }

    window.addEventListener('keydown', alPulsarTecla)
    return () => window.removeEventListener('keydown', alPulsarTecla)
  }, [seleccionado, navigate])

  const teclas = [
    { tecla: '↑ ↓', texto: 'Seleccionar' },
    { tecla: 'Enter', texto: 'Abrir', alPulsar: () => abrirCanal(canal) },
    { tecla: 'C', texto: 'Copiar', alPulsar: () => copiar(canal.textoEnlace) },
    { tecla: 'Esc', texto: 'Volver', alPulsar: () => navigate('/') },
  ]

  return (
    <Transicion tipo="caida">
      <main className="app">
      <VideoBucle src={videoFondo} />

        <h1 className="titulo-seccion titulo-contacto">Contacto</h1>

        {/* Lo que buscas, bien visible para quien te quiera contratar */}
        <p className="disponible">
          <span className="disponible-punto" />
          Disponible para prácticas y primer empleo como desarrollador web
        </p>

        {/* Lista de canales, como tarjetas de equipo */}
        <ul className="canales">
          {canales.map((item, indice) => (
            <li
              key={item.id}
              className={indice === seleccionado ? 'canal activo' : 'canal'}
              style={{ '--color-rol': item.colorRol }}
                            onPointerEnter={(evento) => {
                if (evento.pointerType === 'mouse') {
                  setSeleccionado(indice)
                }
              }}
              // Primer toque: seleccionar. Segundo toque (o clic, que ya viene seleccionado): abrir
              onClick={() => {
                if (indice === seleccionado) {
                  abrirCanal(item)
                } else {
                  setSeleccionado(indice)
                }
              }}
            >
              <div
                className="canal-imagen"
                style={{ backgroundImage: `url(${item.imagen})` }}
              >
                <span className="canal-rol">{item.rol}</span>
              </div>
              <div className="canal-barra">
                <span className="canal-nombre">{item.nombre}</span>
                <span className="canal-usuario">{item.textoEnlace}</span>
              </div>
            </li>
          ))}
        </ul>

        {/* Ficha del canal seleccionado */}
        <AnimatePresence mode="wait">
          <motion.section
            key={canal.id}
            className="ficha"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="ficha-cabecera">{canal.nombre}</span>

            <dl className="ficha-datos">
              <dt>Usuario</dt>
              <dd>{canal.usuario}</dd>
              <dt>Enlace</dt>
              <dd>{canal.textoEnlace}</dd>
            </dl>

            <div className="ficha-botones">
              <button type="button" className="ficha-boton principal" onClick={() => abrirCanal(canal)}>
                {canal.accion}
              </button>
              <button type="button" className="ficha-boton" onClick={() => copiar(canal.textoEnlace)}>
                {copiado ? '¡Copiado!' : 'Copiar'}
              </button>
            </div>
          </motion.section>
        </AnimatePresence>

        <AyudaTeclas teclas={teclas} />
      </main>
    </Transicion>
  )
}

export default Contacto