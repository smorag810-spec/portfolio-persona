import videoIntro from '../assets/menu-intro.mp4'
import videoBucle from '../assets/menu-bucle.mp4'
import FondoVideo from '../components/FondoVideo'
import Menu from '../components/Menu'
import AyudaTeclas from '../components/AyudaTeclas'
import Transicion from '../components/Transicion'
import { useIdioma } from '../idioma/contexto'

// Pantalla principal: vídeo, tu nombre, el menú y la ayuda de teclas
function Inicio() {
  const { t } = useIdioma()

  // Teclas que se muestran abajo a la derecha en el menú
  const teclasMenu = [
    { tecla: '↑ ↓', texto: t.teclas.seleccionar },
    { tecla: 'Enter', texto: t.teclas.confirmar },
  ]

  return (
    <Transicion tipo="bloques">
      <main className="app">
        <FondoVideo intro={videoIntro} bucle={videoBucle} />

        <header className="cabecera">
          <h1 className="nombre">Samuel</h1>
          <p className="apellidos">Mora Gómez</p>
        </header>

        <Menu />
        <AyudaTeclas teclas={teclasMenu} />
      </main>
    </Transicion>
  )
}

export default Inicio