import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import videoFondo from '../assets/skills.mp4'
import Transicion from '../components/Transicion'
import AyudaTeclas from '../components/AyudaTeclas'
import './Seccion.css'
import './Skills.css'

// Categorías de habilidades. ¡Ajusta los niveles (0-100) con sinceridad!
const categorias = [
  {
    id: 'frontend',
    numero: 'I',
    titulo: 'Frontend',
    subtitulo: 'Lo que se ve en el navegador',
    descripcion: 'Maquetación, estilos e interactividad. Este portfolio está hecho con React.',
    skills: [
      { nombre: 'HTML', nivel: 80 },
      { nombre: 'CSS', nivel: 75 },
      { nombre: 'JavaScript', nivel: 60 },
      { nombre: 'React', nivel: 35 },
    ],
  },
  {
    id: 'backend',
    numero: 'II',
    titulo: 'Backend',
    subtitulo: 'La lógica del servidor',
    descripcion: 'Programación del lado del servidor que estoy aprendiendo en DAW.',
    skills: [
      { nombre: 'Java', nivel: 55 },
      { nombre: 'PHP', nivel: 40 },
      { nombre: 'Node.js', nivel: 15 },
    ],
  },
  {
    id: 'bases-de-datos',
    numero: 'III',
    titulo: 'Bases de datos',
    subtitulo: 'Guardar y consultar datos',
    descripcion: 'Diseño de tablas y consultas para guardar la información de las aplicaciones.',
    skills: [
      { nombre: 'SQL', nivel: 60 },
      { nombre: 'MySQL', nivel: 55 },
    ],
  },
  {
    id: 'herramientas',
    numero: 'IV',
    titulo: 'Herramientas',
    subtitulo: 'Mi equipo de trabajo',
    descripcion: 'Lo que uso cada día para programar, probar y publicar.',
    skills: [
      { nombre: 'VS Code', nivel: 80 },
      { nombre: 'Vite', nivel: 40 },
      { nombre: 'Git y GitHub', nivel: 30 },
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

  // Qué categoría está seleccionada
  const [seleccionada, setSeleccionada] = useState(0)

  const categoria = categorias[seleccionada]

  // Controles de teclado de esta página
  useEffect(() => {
    function alPulsarTecla(evento) {
      if (evento.key === 'ArrowDown') {
        evento.preventDefault()
        setSeleccionada((seleccionada + 1) % categorias.length)
      }

      if (evento.key === 'ArrowUp') {
        evento.preventDefault()
        setSeleccionada((seleccionada - 1 + categorias.length) % categorias.length)
      }

      if (evento.key === 'Escape') {
        navigate('/')
      }
    }

    window.addEventListener('keydown', alPulsarTecla)
    return () => window.removeEventListener('keydown', alPulsarTecla)
  }, [seleccionada, navigate])

  const teclas = [
    { tecla: '↑ ↓', texto: 'Categoría' },
    { tecla: 'Esc', texto: 'Volver', alPulsar: () => navigate('/') },
  ]

  return (
    <Transicion tipo="tarjetas">
      <main className="app">
        <video
          className="video-seccion"
          src={videoFondo}
          autoPlay
          loop
          muted
          playsInline
        />

        <h1 className="titulo-seccion">Skills</h1>

        {/* Lista de categorías, estilo Social Link con su RANK */}
        <ul className="rangos">
          {categorias.map((item, indice) => (
            <li
              key={item.id}
              className={indice === seleccionada ? 'rango activa' : 'rango'}
              onMouseEnter={() => setSeleccionada(indice)}
              onClick={() => setSeleccionada(indice)}
            >
              <span className="rango-numero">{item.numero}</span>
              <div className="rango-barra">
                <div className="rango-textos">
                  <span className="rango-titulo">{item.titulo}</span>
                  <span className="rango-subtitulo">{item.subtitulo}</span>
                </div>
                <span className="rango-etiqueta">Rank</span>
                <span className="rango-valor">{calcularRango(item.skills)}</span>
              </div>
            </li>
          ))}
        </ul>

        {/* Barras de nivel de la categoría seleccionada */}
        <AnimatePresence mode="wait">
          <motion.section
            key={categoria.id}
            className="panel-skills"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="panel-skills-cabecera">{categoria.titulo}</span>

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

            <p className="panel-skills-descripcion">{categoria.descripcion}</p>
          </motion.section>
        </AnimatePresence>

        <AyudaTeclas teclas={teclas} />
      </main>
    </Transicion>
  )
}

export default Skills