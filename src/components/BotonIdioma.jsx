import { useIdioma } from '../idioma/contexto'
import './BotonIdioma.css'

// Botón ES / EN, siempre visible arriba a la derecha
function BotonIdioma() {
  const { idioma, cambiarIdioma, t } = useIdioma()

  return (
    <div className="boton-idioma" role="group" aria-label={t.cambiarIdioma}>
      <button
        type="button"
        className={idioma === 'es' ? 'activo' : ''}
        aria-pressed={idioma === 'es'}
        onClick={() => cambiarIdioma('es')}
      >
        ES
      </button>
      <button
        type="button"
        className={idioma === 'en' ? 'activo' : ''}
        aria-pressed={idioma === 'en'}
        onClick={() => cambiarIdioma('en')}
      >
        EN
      </button>
    </div>
  )
}

export default BotonIdioma