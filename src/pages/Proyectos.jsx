import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import videoFondo from '../assets/proyectos.mp4'
import Transicion from '../components/Transicion'
import AyudaTeclas from '../components/AyudaTeclas'
import './Seccion.css'
import './Proyectos.css'

// Tu usuario de GitHub: de aquí salen los proyectos
const USUARIO_GITHUB = 'smorag810-spec'
const URL_API = `https://api.github.com/users/${USUARIO_GITHUB}/repos?sort=updated&per_page=12`

// Convierte una fecha de GitHub en algo legible: "26 nov 2026"
function formatearFecha(fecha) {
  return new Date(fecha).toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function Proyectos() {
  const navigate = useNavigate()

  // Los tres estados de cualquier petición a internet:
  const [proyectos, setProyectos] = useState([]) // los datos que llegan
  const [cargando, setCargando] = useState(true) // ¿estamos esperando?
  const [error, setError] = useState(false) // ¿ha fallado algo?

  // Qué proyecto está seleccionado
  const [seleccionado, setSeleccionado] = useState(0)

  // Pedimos los repositorios a GitHub UNA sola vez, al entrar en la página
  useEffect(() => {
    async function cargarProyectos() {
      try {
        const respuesta = await fetch(URL_API)

        if (!respuesta.ok) {
          throw new Error('GitHub respondió con un error')
        }

        const datos = await respuesta.json()

        // Quitamos los "forks" (copias de proyectos de otras personas)
        setProyectos(datos.filter((repo) => !repo.fork))
      } catch {
        setError(true)
      } finally {
        setCargando(false)
      }
    }

    cargarProyectos()
  }, [])

  // Abre el proyecto en GitHub en una pestaña nueva
  function abrirProyecto(proyecto) {
    window.open(proyecto.html_url, '_blank', 'noopener,noreferrer')
  }

  // Controles de teclado de esta página
  useEffect(() => {
    function alPulsarTecla(evento) {
      if (evento.key === 'Escape') {
        navigate('/')
      }

      // Sin proyectos no hay nada que seleccionar
      if (proyectos.length === 0) {
        return
      }

      if (evento.key === 'ArrowDown') {
        evento.preventDefault()
        setSeleccionado((seleccionado + 1) % proyectos.length)
      }

      if (evento.key === 'ArrowUp') {
        evento.preventDefault()
        setSeleccionado((seleccionado - 1 + proyectos.length) % proyectos.length)
      }

      if (evento.key === 'Enter') {
        window.open(proyectos[seleccionado].html_url, '_blank', 'noopener,noreferrer')
      }
    }

    window.addEventListener('keydown', alPulsarTecla)
    return () => window.removeEventListener('keydown', alPulsarTecla)
  }, [seleccionado, proyectos, navigate])

  const teclas = [
    { tecla: '↑ ↓', texto: 'Seleccionar' },
    { tecla: 'Enter', texto: 'Ver en GitHub' },
    { tecla: 'Esc', texto: 'Volver', alPulsar: () => navigate('/') },
  ]

  return (
    <Transicion tipo="bloques">
      <main className="app">
        <video
          className="video-seccion"
          src={videoFondo}
          autoPlay
          loop
          muted
          playsInline
        />

        <h1 className="titulo-seccion titulo-contorno">Proyectos</h1>

        <section className="proyectos">
          <span className="proyectos-cabecera">Side projects · GitHub</span>

          {/* 1) Mientras esperamos la respuesta */}
          {cargando && <p className="proyectos-aviso">Now loading...</p>}

          {/* 2) Si algo ha fallado */}
          {error && (
            <p className="proyectos-aviso">
              No se han podido cargar los proyectos. Puedes verlos en{' '}
              <a href={`https://github.com/${USUARIO_GITHUB}`} target="_blank" rel="noreferrer">
                mi GitHub
              </a>
              .
            </p>
          )}

          {/* 3) Cuando ya tenemos los datos */}
          <ol className="proyectos-lista">
            {proyectos.map((proyecto, indice) => {
              const esActivo = indice === seleccionado

              return (
                <li
                  key={proyecto.id}
                  className={esActivo ? 'proyecto activo' : 'proyecto'}
                                    onPointerEnter={(evento) => {
                    if (evento.pointerType === 'mouse') {
                      setSeleccionado(indice)
                    }
                  }}
                  // Primer toque: seleccionar. Segundo toque (o clic, que ya viene seleccionado): abrir
                  onClick={() => {
                    if (indice === seleccionado) {
                      abrirProyecto(proyecto)
                    } else {
                      setSeleccionado(indice)
                    }
                  }}
                >
                  <div className="proyecto-fila">
                    <span className="proyecto-numero">{indice + 1}</span>
                    <span className="proyecto-lenguaje">{proyecto.language || 'Código'}</span>
                    <span className="proyecto-nombre">{proyecto.name}</span>
                    <span className="proyecto-estado">{proyecto.homepage ? 'Live' : 'Repo'}</span>
                    <span className="proyecto-flecha">▸</span>
                  </div>

                  {/* El detalle solo se despliega en el proyecto seleccionado */}
                  <AnimatePresence initial={false}>
                    {esActivo && (
                      <motion.div
                        className="proyecto-detalle"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p>{proyecto.description || 'Sin descripción todavía.'}</p>
                        <p className="proyecto-meta">
                          Actualizado el {formatearFecha(proyecto.updated_at)} · ★{' '}
                          {proyecto.stargazers_count}
                          {proyecto.homepage && (
                            <>
                              {' · '}
                              <a
                                href={proyecto.homepage}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(evento) => evento.stopPropagation()}
                              >
                                Ver la web
                              </a>
                            </>
                          )}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ol>
        </section>

        <AyudaTeclas teclas={teclas} />
      </main>
    </Transicion>
  )
}

export default Proyectos