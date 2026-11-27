import './AyudaTeclas.css'

// Indicaciones de los controles, abajo a la derecha, como en el juego.
// Recibe la lista de teclas por props. Si una tecla tiene "alPulsar",
// se convierte en un botón que también funciona con el ratón.
function AyudaTeclas({ teclas }) {
  return (
    <div className="ayuda-teclas">
      {teclas.map((item) =>
        item.alPulsar ? (
          <button
            key={item.tecla}
            type="button"
            className="ayuda-fila ayuda-boton"
            onClick={item.alPulsar}
          >
            <span className="tecla">{item.tecla}</span>
            <span>{item.texto}</span>
          </button>
        ) : (
          <div key={item.tecla} className="ayuda-fila">
            <span className="tecla">{item.tecla}</span>
            <span>{item.texto}</span>
          </div>
        )
      )}
    </div>
  )
}

export default AyudaTeclas