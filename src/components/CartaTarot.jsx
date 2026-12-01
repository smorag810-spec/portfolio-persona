import { motion } from 'motion/react'
import carta from '../assets/carta.jpg'
import './CartaTarot.css'

// Carta del tarot que "se invoca" como una Persona:
// aparece girando, suelta una onda de luz y luego se queda flotando
function CartaTarot() {
  return (
    <div className="carta-escena">
      {/* Onda de luz que se expande al aparecer la carta */}
      <motion.span
        className="carta-onda"
        initial={{ scale: 0.2, opacity: 0.9 }}
        animate={{ scale: 2.4, opacity: 0 }}
        transition={{ duration: 0.9, delay: 0.45, ease: 'easeOut' }}
      />

      {/* 1) La invocación: entra girando sobre sí misma y creciendo */}
      <motion.div
        className="carta-giro"
        initial={{ rotateY: -540, scale: 0.3, opacity: 0, y: 40 }}
        animate={{ rotateY: 0, scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 60, damping: 11 }}
        whileHover={{ scale: 1.08, rotateY: 14 }}
      >
        {/* 2) Después, flota suavemente arriba y abajo, sin parar */}
        <motion.div
          className="carta-flotar"
          animate={{ y: [0, -7, 0], rotateZ: [-2, 2, -2] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <img className="carta-imagen" src={carta} alt="" />
          {/* Reflejo de luz que cruza la carta de vez en cuando */}
          <span className="carta-brillo" />
        </motion.div>
      </motion.div>
    </div>
  )
}

export default CartaTarot