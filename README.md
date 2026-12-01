# Portfolio · Samuel Mora Gómez

Portfolio personal inspirado en los menús de **Persona 3 Reload**, hecho con React mientras aprendía el framework.

🔗 **Web:** https://smorag810-spec.github.io/portfolio-persona/


![Menú principal](docs/capturas/menu.jpg)

## 📸 Capturas

| Sobre mí | Skills |
|---|---|
| ![Sobre mí](docs/capturas/sobre-mi.jpg) | ![Skills](docs/capturas/skills.jpg) |

| Proyectos | Contacto |
|---|---|
| ![Proyectos](docs/capturas/proyectos.jpg) | ![Contacto](docs/capturas/contacto.jpg) |

**Versión móvil**

![Versión móvil](docs/capturas/movil.jpg)

## ✨ Características

- **Menú estilo Persona 3** con selección en cuña, animaciones y navegación con teclado (↑ ↓ Enter Esc).
- **Vídeos de fondo** con bucle sin cortes y **transiciones** distintas para cada sección.
- **Sobre mí:** tarjetas de "equipo" que se revelan con un panel animado.
- **Skills:** categorías con RANK calculado a partir de mis niveles.
- **Proyectos:** se cargan **automáticamente desde la API de GitHub**.
- **Contacto:** enlaces directos y botón para copiar al portapapeles.
- **Adaptado a móvil** y a pantallas táctiles.
- **Publicación automática** en GitHub Pages con GitHub Actions en cada `git push`.

## 🛠️ Tecnologías

- [React](https://react.dev/) y [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/) para las páginas
- [Motion](https://motion.dev/) para las transiciones
- CSS propio: `clip-path`, `@keyframes`, variables CSS, Grid, Flexbox y media queries
- GitHub Actions + GitHub Pages

## 💻 Cómo ejecutarlo en local

Necesitas [Node.js](https://nodejs.org/) (versión LTS).

```bash
git clone https://github.com/smorag810-spec/portfolio-persona.git
cd portfolio-persona
npm install
npm run dev
```

Abre `http://localhost:5173/portfolio-persona/` en el navegador.

## 📁 Estructura

```text
src/
├── components/   Piezas reutilizables: menú, vídeos de fondo, transiciones...
├── pages/        Una página por sección: Inicio, SobreMi, Skills, Proyectos, Contacto
└── assets/       Vídeos e imágenes
```

## ⚠️ Aviso

Proyecto personal y sin ánimo de lucro, hecho por un fan con fines de aprendizaje. *Persona* es una marca de Atlus / SEGA. Los vídeos y las ilustraciones proceden de proyectos de la comunidad ([MdHussain121/Persona3_themed_website](https://github.com/MdHussain121/Persona3_themed_website) y [mikedimeji/persona-portfolio](https://github.com/mikedimeji/persona-portfolio)). El código de esta web es propio.

## 📬 Contacto

- GitHub: [smorag810-spec](https://github.com/smorag810-spec)
- LinkedIn: [samuelmorag](https://www.linkedin.com/in/samuelmorag)