import { useIdioma } from '../idioma/contexto'
import './BotonIdioma.css'

// Los idiomas disponibles, en el orden en que aparecen
const idiomas = ['es', 'en']

// Botón ES / EN, siempre visible arriba a la derecha.
// Usa el mismo efecto de cuña que las opciones del menú
function BotonIdioma() {
  const { idioma, cambiarIdioma, t } = useIdioma()

  return (
    <div className="boton-idioma" role="group" aria-label={t.cambiarIdioma}>
      {idiomas.map((codigo) => (
        <button
          key={codigo}
          type="button"
          className={idioma === codigo ? 'idioma activo' : 'idioma'}
          aria-pressed={idioma === codigo}
          onClick={() => cambiarIdioma(codigo)}
        >
          <span className="idioma-sombra" />
          <span className="idioma-cuna" />
          <span className="idioma-texto">{codigo.toUpperCase()}</span>
          <span className="idioma-rojo" aria-hidden="true">{codigo.toUpperCase()}</span>
        </button>
      ))}
    </div>
  )
}

export default BotonIdioma