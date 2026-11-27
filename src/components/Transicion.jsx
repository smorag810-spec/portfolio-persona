import { motion } from 'motion/react'
import './Transicion.css'

// Franjas inclinadas que barren la pantalla de izquierda a derecha
const franjas = [
  { color: '#0a1a3f', arriba: '-20vh', retraso: 0 },
  { color: '#3ce2ff', arriba: '12vh', retraso: 0.04 },
  { color: '#ffffff', arriba: '44vh', retraso: 0.08 },
  { color: '#0a1a3f', arriba: '76vh', retraso: 0.12 },
]

// Bloques de color a pantalla completa, uno detrás de otro
const bloques = [
  { color: '#0a1a3f', retraso: 0 },
  { color: '#1a4fa0', retraso: 0.05 },
  { color: '#3ce2ff', retraso: 0.1 },
]

// Tarjetas horizontales que cruzan la pantalla, una debajo de otra
const tarjetas = [
  { color: '#0a1a3f', arriba: '0vh', retraso: 0 },
  { color: '#3ce2ff', arriba: '25vh', retraso: 0.05 },
  { color: '#ffffff', arriba: '50vh', retraso: 0.1 },
  { color: '#0a1a3f', arriba: '75vh', retraso: 0.15 },
]

// Franjas verticales inclinadas que caen desde arriba
const caida = [
  { color: '#0a1a3f', izquierda: '-10vw', retraso: 0 },
  { color: '#3ce2ff', izquierda: '14vw', retraso: 0.04 },
  { color: '#ffffff', izquierda: '38vw', retraso: 0.08 },
  { color: '#0a1a3f', izquierda: '62vw', retraso: 0.12 },
  { color: '#3ce2ff', izquierda: '86vw', retraso: 0.16 },
]

// Ajustes comunes de la animación de las capas:
// entran, se quedan quietas un instante y salen por el otro lado
const movimiento = {
  duration: 0.7,
  times: [0, 0.4, 0.6, 1],
  ease: [0.76, 0, 0.24, 1],
}

// Envuelve una página: pinta la transición por encima
// y hace aparecer el contenido cuando la pantalla está tapada
function Transicion({ tipo, children }) {
  return (
    <>
      {tipo === 'franjas' &&
        franjas.map((franja, indice) => (
          <motion.div
            key={franja.arriba}
            className="transicion-franja"
            style={{ top: franja.arriba, background: franja.color, zIndex: 100 - indice }}
            initial={{ x: '-130vw' }}
            animate={{ x: ['-130vw', '-15vw', '-15vw', '170vw'] }}
            transition={{ ...movimiento, delay: franja.retraso }}
          />
        ))}

      {tipo === 'bloques' &&
        bloques.map((bloque, indice) => (
          <motion.div
            key={bloque.color}
            className="transicion-bloque"
            style={{ background: bloque.color, zIndex: 100 - indice }}
            initial={{ x: '-100%' }}
            animate={{ x: ['-100%', '0%', '0%', '100%'] }}
            transition={{ ...movimiento, delay: bloque.retraso }}
          />
        ))}

      {tipo === 'tarjetas' &&
        tarjetas.map((tarjeta, indice) => (
          <motion.div
            key={tarjeta.arriba}
            className="transicion-tarjeta"
            style={{ top: tarjeta.arriba, background: tarjeta.color, zIndex: 100 - indice }}
            initial={{ x: '-120vw' }}
            animate={{ x: ['-120vw', '0vw', '0vw', '120vw'] }}
            transition={{ ...movimiento, delay: tarjeta.retraso }}
          />
        ))}

      {tipo === 'caida' &&
        caida.map((franja, indice) => (
          <motion.div
            key={franja.izquierda}
            className="transicion-caida"
            style={{ left: franja.izquierda, background: franja.color, zIndex: 100 - indice, skewX: -12 }}
            initial={{ y: '-130vh' }}
            animate={{ y: ['-130vh', '0vh', '0vh', '130vh'] }}
            transition={{ ...movimiento, delay: franja.retraso }}
          />
        ))}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.15 } }}
        transition={{ duration: 0.2, delay: 0.3 }}
      >
        {children}
      </motion.div>
    </>
  )
}

export default Transicion