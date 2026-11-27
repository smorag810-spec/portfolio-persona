import { useRef, useState } from 'react'
import './VideoBucle.css'

// Vídeo en bucle sin cortes, con dos copias del mismo vídeo que se turnan.
// Reglas para que NUNCA se vea un pantallazo:
//  1. La copia que se ve no llega nunca a terminar ni a saltar.
//  2. La otra copia arranca OCULTA un poco antes del final...
//  3. ...y solo se muestra cuando ya se está reproduciendo de verdad.
function VideoBucle({ src }) {
  const videoA = useRef(null)
  const videoB = useRef(null)

  // Qué copia se ve: 0 (la A) o 1 (la B)
  const [visible, setVisible] = useState(0)

  // ¿Estamos arrancando la copia oculta? (useRef: cambia sin repintar)
  const preparando = useRef(false)

  // Se ejecuta varias veces por segundo mientras cada copia se reproduce
  function alAvanzar(indice) {
    const esta = indice === 0 ? videoA.current : videoB.current
    const otra = indice === 0 ? videoB.current : videoA.current

    if (indice === visible) {
      // La copia visible está a menos de 0,8 s del final: arrancamos la otra, oculta
      const quedaPoco = esta.duration - esta.currentTime < 0.8
      if (quedaPoco && !preparando.current) {
        preparando.current = true
        otra.currentTime = 0
        otra.play()
      }
    } else if (preparando.current && esta.currentTime > 0.15) {
      // La copia oculta ya lleva un instante reproduciéndose: ahora sí, la mostramos
      preparando.current = false
      setVisible(indice)
    }
  }

  return (
    <div className="video-bucle">
      <video
        ref={videoA}
        className={visible === 0 ? '' : 'escondido'}
        src={src}
        autoPlay
        muted
        playsInline
        preload="auto"
        onTimeUpdate={() => alAvanzar(0)}
      />
      <video
        ref={videoB}
        className={visible === 1 ? '' : 'escondido'}
        src={src}
        muted
        playsInline
        preload="auto"
        onTimeUpdate={() => alAvanzar(1)}
      />
    </div>
  )
}

export default VideoBucle