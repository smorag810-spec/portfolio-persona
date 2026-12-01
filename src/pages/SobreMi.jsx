import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import videoFondo from '../assets/sobre-mi.mp4'
import personaje1 from '../assets/char1.png'
import personaje2 from '../assets/char2.png'
import personaje3 from '../assets/char3.png'
import retrato1 from '../assets/mainm.jpeg'
import retrato2 from '../assets/mainm2.jpeg'
import retrato3 from '../assets/mainf.jpeg'
import Transicion from '../components/Transicion'
import AyudaTeclas from '../components/AyudaTeclas'
import { useIdioma } from '../idioma/contexto'
import './Seccion.css'
import './SobreMi.css'

// Las tarjetas de "equipo". Sus textos están en textos.js (sobreMi.tarjetas)
const tarjetas = [
  {
    id: 'sobre-mi',
    rol: 'Leader',
    colorRol: '#ffd21f',
    imagen: personaje1,
    retrato: retrato1,
  },
  {
    id: 'formacion',
    rol: 'Party',
    colorRol: '#3ce2ff',
    imagen: personaje2,
    retrato: retrato2,
  },
  {
    id: 'idiomas',
    rol: 'Party',
    colorRol: '#3ce2ff',
    imagen: personaje3,
    retrato: retrato3,
  },
]

function SobreMi() {
  const navigate = useNavigate()
  const { t } = useIdioma()

  // Qué tarjeta está seleccionada (0, 1 o 2)
  const [seleccionada, setSeleccionada] = useState(0)

  // ¿Está abierto el panel con la información? Empieza cerrado
  const [revelado, setRevelado] = useState(false)

  const tarjeta = tarjetas[seleccionada]
  // Textos de la tarjeta seleccionada en el idioma actual
  const textoTarjeta = t.sobreMi.tarjetas[tarjeta.id]

  // Abre o cierra el panel
  function alternarPanel() {
    setRevelado(!revelado)
  }

  // Escape: si el panel está abierto, lo cierra; si no, vuelve al menú
  function volver() {
    if (revelado) {
      setRevelado(false)
    } else {
      navigate('/')
    }
  }

  // Controles de teclado de esta página
  useEffect(() => {
    function alPulsarTecla(evento) {
      if (evento.key === 'ArrowDown') {
        evento.preventDefault()
        setSeleccionada((seleccionada + 1) % tarjetas.length)
      }

      if (evento.key === 'ArrowUp') {
        evento.preventDefault()
        setSeleccionada((seleccionada - 1 + tarjetas.length) % tarjetas.length)
      }

      if (evento.key === 'Enter') {
        setRevelado(!revelado)
      }

      if (evento.key === 'Escape') {
        if (revelado) {
          setRevelado(false)
        } else {
          navigate('/')
        }
      }
    }

    window.addEventListener('keydown', alPulsarTecla)
    return () => window.removeEventListener('keydown', alPulsarTecla)
  }, [seleccionada, revelado, navigate])

  // Teclas que se muestran abajo a la derecha
  const teclas = [
    { tecla: '↑ ↓', texto: t.teclas.seleccionar },
    { tecla: 'Enter', texto: revelado ? t.teclas.ocultar : t.teclas.ver, alPulsar: alternarPanel },
    { tecla: 'Esc', texto: t.teclas.volver, alPulsar: volver },
  ]

  return (
    <Transicion tipo="franjas">
      <main className="app">
        <video
          className="video-seccion video-sobre-mi"
          src={videoFondo}
          autoPlay
          loop
          muted
          playsInline
        />

        <h1 className="titulo-seccion">{t.sobreMi.titulo}</h1>

        {/* Lista de tarjetas de equipo */}
        <ul className="tarjetas">
          {tarjetas.map((item, indice) => (
            <li
              key={item.id}
              className={indice === seleccionada ? 'tarjeta activa' : 'tarjeta'}
              style={{ '--color-rol': item.colorRol }}
              onMouseEnter={() => setSeleccionada(indice)}
              onClick={() => {
                setSeleccionada(indice)
                setRevelado(true)
              }}
            >
              <div
                className="tarjeta-imagen"
                style={{ backgroundImage: `url(${item.imagen})` }}
              >
                <span className="tarjeta-rol">{item.rol}</span>
              </div>
              <div className="tarjeta-barra">
                <span>{t.sobreMi.tarjetas[item.id].titulo}</span>
                <span className="tarjeta-pista">{t.sobreMi.pista}</span>
              </div>
            </li>
          ))}
        </ul>

        {/* Panel de información: solo existe cuando "revelado" es true */}
        <AnimatePresence>
          {revelado && (
            <motion.div
              key="velo"
              className="velo"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setRevelado(false)}
            />
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {revelado && (
            <motion.img
              key={tarjeta.id + '-retrato'}
              className="retrato"
              src={tarjeta.retrato}
              alt=""
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {revelado && (
            <motion.section
              key={tarjeta.id + '-panel'}
              className="panel-info"
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 80 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="panel-etiqueta">{textoTarjeta.titulo}</span>
              {textoTarjeta.lineas.map((linea) => (
                <p key={linea} className="panel-linea">{linea}</p>
              ))}
              <p className="panel-detalle">{textoTarjeta.detalle}</p>
            </motion.section>
          )}
        </AnimatePresence>

        <AyudaTeclas teclas={teclas} />
      </main>
    </Transicion>
  )
}

export default SobreMi