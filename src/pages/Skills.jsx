import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import videoFondo from '../assets/skills.mp4'
import Transicion from '../components/Transicion'
import AyudaTeclas from '../components/AyudaTeclas'
import { useIdioma } from '../idioma/contexto'
import './Seccion.css'
import './Skills.css'

// Categorías de habilidades. ¡Ajusta los niveles (0-100) con sinceridad!
// Los títulos y descripciones están en textos.js (skills.categorias)
const categorias = [
  {
    id: 'frontend',
    numero: 'I',
    skills: [
      { nombre: 'HTML', nivel: 80 },
      { nombre: 'CSS', nivel: 75 },
      { nombre: 'JavaScript', nivel: 60 },
      { nombre: 'React', nivel: 45 },
      { nombre: 'Figma', nivel: 40 },
    ],
  },
  {
    id: 'backend',
    numero: 'II',
    skills: [
      { nombre: 'Java', nivel: 65 },
      { nombre: 'PHP', nivel: 50 },
      { nombre: 'Python', nivel: 40 },
      { nombre: 'Node.js', nivel: 25 },
    ],
  },
  {
    id: 'bases-de-datos',
    numero: 'III',
    skills: [
      { nombre: 'SQL', nivel: 65 },
      { nombre: 'MySQL', nivel: 60 },
      { nombre: 'MariaDB', nivel: 50 },
    ],
  },
  {
    id: 'herramientas',
    numero: 'IV',
    skills: [
      { nombre: 'Git & GitHub', nivel: 55 },
      { nombre: 'Linux', nivel: 50 },
      { nombre: 'GitHub Actions', nivel: 35 },
      { nombre: 'Docker', nivel: 30 },
    ],
  },
]

// El RANK de una categoría (del 1 al 10) es la media de sus niveles
function calcularRango(skills) {
  const suma = skills.reduce((total, skill) => total + skill.nivel, 0)
  return Math.max(1, Math.round(suma / skills.length / 10))
}

function Skills() {
  const navigate = useNavigate()
  const { t } = useIdioma()

  // Qué categoría está seleccionada. Empieza en null (ninguna),
  // así al entrar se ve el vídeo y no hay ningún panel abierto
  const [seleccionada, setSeleccionada] = useState(null)

  // Si no hay ninguna seleccionada, "categoria" vale null
  const categoria = seleccionada === null ? null : categorias[seleccionada]

  // Controles de teclado de esta página
  useEffect(() => {
    function alPulsarTecla(evento) {
      if (evento.key === 'ArrowDown') {
        evento.preventDefault()
        // Si no hay ninguna, empieza por la primera
        setSeleccionada(seleccionada === null ? 0 : (seleccionada + 1) % categorias.length)
      }

      if (evento.key === 'ArrowUp') {
        evento.preventDefault()
        // Si no hay ninguna, empieza por la última
        setSeleccionada(
          seleccionada === null
            ? categorias.length - 1
            : (seleccionada - 1 + categorias.length) % categorias.length
        )
      }

      if (evento.key === 'Escape') {
        // Si hay un panel abierto, lo cierra; si no, vuelve al menú
        if (seleccionada !== null) {
          setSeleccionada(null)
        } else {
          navigate('/')
        }
      }
    }

    window.addEventListener('keydown', alPulsarTecla)
    return () => window.removeEventListener('keydown', alPulsarTecla)
  }, [seleccionada, navigate])

  const teclas = [
    { tecla: '↑ ↓', texto: t.teclas.categoria },
      {
      tecla: 'Esc',
      texto: t.teclas.volver,
      alPulsar: () => (seleccionada !== null ? setSeleccionada(null) : navigate('/')),
    },
  ]

  return (
    <Transicion tipo="tarjetas">
      <main className="app">
        <video
          className="video-seccion video-skills"
          src={videoFondo}
          autoPlay
          loop
          muted
          playsInline
        />

        <h1 className="titulo-seccion">{t.skills.titulo}</h1>

        {/* Lista de categorías, estilo Social Link con su RANK */}
        <ul className="rangos">
          {categorias.map((item, indice) => (
            <li
              key={item.id}
              className={indice === seleccionada ? 'rango activa' : 'rango'}
              onPointerEnter={(evento) => {
                if (evento.pointerType === 'mouse') {
                  setSeleccionada(indice)
                }
              }}
              onClick={() => setSeleccionada(indice)}
            >
              <span className="rango-numero">{item.numero}</span>
              <div className="rango-barra">
                <div className="rango-textos">
                  <span className="rango-titulo">{t.skills.categorias[item.id].titulo}</span>
                  <span className="rango-subtitulo">{t.skills.categorias[item.id].subtitulo}</span>
                </div>
                <span className="rango-etiqueta">Rank</span>
                <span className="rango-valor">{calcularRango(item.skills)}</span>
              </div>
            </li>
          ))}
        </ul>

        {/* Barras de nivel de la categoría seleccionada */}
        <AnimatePresence mode="wait">
          {categoria && (
            <motion.section
              key={categoria.id}
              className="panel-skills"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="panel-skills-cabecera">{t.skills.categorias[categoria.id].titulo}</span>

              {categoria.skills.map((skill, indice) => (
                <div key={skill.nombre} className="skill">
                  <span className="skill-chip">Skill</span>
                  <span className="skill-nombre">{skill.nombre}</span>
                  <span className="skill-nivel">
                    <small>Lv</small> {skill.nivel}
                  </span>
                  <div className="skill-pista">
                    <motion.div
                      className="skill-relleno"
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.nivel}%` }}
                      transition={{ duration: 0.6, delay: 0.1 + indice * 0.08, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              ))}

              <p className="panel-skills-descripcion">{t.skills.categorias[categoria.id].descripcion}</p>
            </motion.section>
          )}
        </AnimatePresence>

        <AyudaTeclas teclas={teclas} />
      </main>
    </Transicion>
  )
}

export default Skills