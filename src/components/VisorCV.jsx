import { motion } from 'motion/react'
import carta from '../assets/carta.jpg'
import cvImagen from '../assets/cv-imagen.jpg'
import './VisorCV.css'

// La carta del tarot sale volando desde la ficha hasta el centro de la pantalla,
// crece mientras gira y, al terminar, se queda mostrando su otra cara: tu CV.
//
// Props:
//  - origen: posición y tamaño de la carta pequeña (para salir desde ahí)
//  - pdf: dirección del PDF, para el botón de descarga
//  - textos: los textos en el idioma actual
//  - alCerrar: función que cierra el visor
function VisorCV({ origen, pdf, textos, alCerrar }) {
  // Tamaño final de la carta: lo más grande posible sin salirse de la pantalla.
  // La carta y un folio A4 tienen casi la misma forma (ancho = 0,707 × alto)
  const alto = Math.min(window.innerHeight * 0.84, (window.innerWidth * 0.92) / 0.707)
  const ancho = alto * 0.707

  // Dónde está la carta pequeña, contado desde el centro de la pantalla
  const desdeX = origen.left + origen.width / 2 - window.innerWidth / 2
  const desdeY = origen.top + origen.height / 2 - window.innerHeight / 2
  const desdeEscala = origen.width / ancho

  // Estado de "carta pequeña" (al empezar y al cerrar)
  const pequena = { x: desdeX, y: desdeY, scale: desdeEscala, rotateY: 0 }

  return (
    <div className="visor-cv" role="dialog" aria-modal="true" aria-label={textos.titulo}>
      {/* Fondo oscuro: al tocarlo, se cierra */}
      <motion.div
        className="visor-velo"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={alCerrar}
      />

      {/* La carta: dos caras, delante el tarot y detrás el CV */}
      <motion.div
        className="visor-carta"
        style={{ width: ancho, height: alto, marginLeft: -ancho / 2, marginTop: -alto / 2 }}
        initial={pequena}
        // 900° = dos vueltas y media: termina enseñando la cara de detrás (el CV)
        animate={{ x: 0, y: 0, scale: 1, rotateY: 900 }}
        exit={pequena}
        transition={{ duration: 1.3, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <img className="visor-cara visor-delante" src={carta} alt="" />
        <img
          className="visor-cara visor-detras"
          src={cvImagen}
          alt={textos.titulo}
        />
      </motion.div>

      {/* Botones: aparecen cuando la carta ya ha terminado de girar */}
      <motion.div
        className="visor-botones"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0, transition: { delay: 1.2 } }}
        exit={{ opacity: 0, transition: { duration: 0.15 } }}
      >
        <a className="ficha-boton principal" href={pdf} download="CV_Samuel_Mora_Gomez.pdf">
          {textos.descargar}
        </a>
        <button type="button" className="ficha-boton" onClick={alCerrar}>
          {textos.cerrar}
        </button>
      </motion.div>
    </div>
  )
}

export default VisorCV