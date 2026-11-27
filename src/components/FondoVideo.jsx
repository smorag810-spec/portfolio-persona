import { useRef, useState } from 'react'
import './FondoVideo.css'

// Fondo con dos vídeos: primero la "intro" (una sola vez)
// y, cuando termina, el "bucle", que se repite sin fin.
// "inicioBucle" es el segundo desde el que se repite el bucle.
// Si no se indica, vale 9.55: el punto que medimos para el vídeo del menú.
function FondoVideo({ intro, bucle, inicioBucle = 9.55 }) {
  // Estado: ¿el bucle ya se está reproduciendo? Empieza en false (no)
  const [bucleVisible, setBucleVisible] = useState(false)

  // Referencia al vídeo del bucle, para poder controlarlo desde el código
  const videoBucle = useRef(null)

  // Lleva el bucle al segundo "inicioBucle" y lo reproduce
  function reproducirBucle() {
    videoBucle.current.currentTime = inicioBucle
    videoBucle.current.play()
  }

  // Cuando el bucle YA se está viendo de verdad, lo mostramos encima
  function alEmpezarBucle() {
    setBucleVisible(true)
  }

  return (
    <div className="fondo-video">
      <video
        className="video"
        src={intro}
        autoPlay
        muted
        playsInline
        onEnded={reproducirBucle}
      />
      <video
        ref={videoBucle}
        className={bucleVisible ? 'video' : 'video oculto'}
        src={bucle}
        muted
        playsInline
        preload="auto"
        onPlaying={alEmpezarBucle}
        onEnded={reproducirBucle}
      />
    </div>
  )
}

export default FondoVideo