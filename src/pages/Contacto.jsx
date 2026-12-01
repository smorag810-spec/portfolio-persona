import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import videoFondo from '../assets/contacto.mp4'
import personaje1 from '../assets/char1.png'
import personaje2 from '../assets/char2.png'
import personaje3 from '../assets/char3.png'
import carta from '../assets/carta.jpg'
import cvPdf from '../assets/CV_Samuel_Mora_Gomez_portfolio.pdf'
import VideoBucle from '../components/VideoBucle'
import CartaTarot from '../components/CartaTarot'
import Transicion from '../components/Transicion'
import AyudaTeclas from '../components/AyudaTeclas'
import { useIdioma } from '../idioma/contexto'
import './Seccion.css'
import './Contacto.css'

// Los canales de contacto, como miembros del equipo.
// El texto de cada botón ("Ver mi código"...) está en textos.js (contacto.acciones)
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
  },
  {
    id: 'cv',
    rol: 'Arcana',
    colorRol: '#c7a6ff',
    nombre: 'CV',
    imagen: carta,
    usuario: 'PDF',
    enlace: cvPdf,
    textoEnlace: 'CV_Samuel_Mora_Gomez.pdf',
  },
]

// Lo que se copia al portapapeles: el enlace o el correo.
// Para el CV, la dirección completa del PDF (cvPdf es solo la parte final)
function textoACopiar(canal) {
  if (canal.id === 'cv') {
    return new URL(canal.enlace, window.location.href).href
  }
  return canal.textoEnlace
}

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
  const { t } = useIdioma()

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
          await navigator.clipboard.writeText(textoACopiar(canales[seleccionado]))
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
    { tecla: '↑ ↓', texto: t.teclas.seleccionar },
    { tecla: 'Enter', texto: t.teclas.abrir, alPulsar: () => abrirCanal(canal) },
    { tecla: 'C', texto: t.teclas.copiar, alPulsar: () => copiar(textoACopiar(canal)) },
    { tecla: 'Esc', texto: t.teclas.volver, alPulsar: () => navigate('/') },
  ]

  return (
    <Transicion tipo="caida">
      <main className="app">
        <VideoBucle src={videoFondo} />

        <h1 className="titulo-seccion titulo-contacto">{t.contacto.titulo}</h1>

        {/* Lo que buscas, bien visible para quien te quiera contratar */}
        <p className="disponible">
          <span className="disponible-punto" />
          {t.contacto.disponible}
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

            {canal.id === 'cv' ? (
              // Ficha especial del CV: la carta del tarot y los botones del PDF
              <div className="ficha-cv">
                <CartaTarot />
                <div>
                  <p className="ficha-cv-texto">{t.contacto.cvTexto}</p>
                  <div className="ficha-botones">
                    <button type="button" className="ficha-boton principal" onClick={() => abrirCanal(canal)}>
                      {t.contacto.acciones.cv}
                    </button>
                    {/* "download" hace que el navegador lo descargue en vez de abrirlo */}
                    <a className="ficha-boton" href={canal.enlace} download={canal.textoEnlace}>
                      {t.contacto.descargar}
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <dl className="ficha-datos">
                  <dt>{t.contacto.usuario}</dt>
                  <dd>{canal.usuario}</dd>
                  <dt>{t.contacto.enlace}</dt>
                  <dd>{canal.textoEnlace}</dd>
                </dl>

                <div className="ficha-botones">
                  <button type="button" className="ficha-boton principal" onClick={() => abrirCanal(canal)}>
                    {t.contacto.acciones[canal.id]}
                  </button>
                  <button type="button" className="ficha-boton" onClick={() => copiar(textoACopiar(canal))}>
                    {copiado ? t.contacto.copiado : t.contacto.copiar}
                  </button>
                </div>
              </>
            )}
          </motion.section>
        </AnimatePresence>

        <AyudaTeclas teclas={teclas} />
      </main>
    </Transicion>
  )
}

export default Contacto