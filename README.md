# Portfolio · Samuel Mora Gómez

Personal portfolio inspired by the **Persona 3 Reload** menus, built with React while learning the framework.

🔗 **Live site:** https://smorag810-spec.github.io/portfolio-persona/

![Main menu](docs/capturas/menu.jpg)

## 📸 Screenshots

| About me | Skills |
|---|---|
| ![About me](docs/capturas/sobre-mi.jpg) | ![Skills](docs/capturas/skills.jpg) |

| Projects | Contact |
|---|---|
| ![Projects](docs/capturas/proyectos.jpg) | ![Contact](docs/capturas/contacto.jpg) |

**The CV comes out of a tarot card**

![CV viewer](docs/capturas/cv.jpg)

**Mobile version**

![Mobile version](docs/capturas/movil.jpg)

## ✨ Features

- **Persona 3–style menu** with a wedge selection effect, animations and keyboard navigation (↑ ↓ Enter Esc).
- **Background videos** with seamless loops and a **different transition** for each section.
- **Bilingual (Spanish / English):** the language is detected from the browser and the choice is remembered.
- **About me:** "party member" cards that reveal an animated info panel.
- **Skills:** categories with a RANK calculated from my skill levels.
- **Projects:** loaded **automatically from the GitHub API**.
- **Contact:** direct links, copy-to-clipboard, and my **CV inside a tarot card** that flies to the centre of the screen and flips to reveal it.
- **Responsive** and touch-friendly on mobile, with attention to accessibility (keyboard, `aria` attributes, reduced motion).
- **Automatic deployment** to GitHub Pages with GitHub Actions on every `git push`.

## 🛠️ Tech stack

- [React](https://react.dev/) and [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/) for the pages
- [Motion](https://motion.dev/) for the transitions and the 3D card animations
- React Context for the language switch (i18n)
- Custom CSS: `clip-path`, `@keyframes`, 3D transforms, CSS variables, Grid, Flexbox and media queries
- GitHub Actions + GitHub Pages

## 📁 Project structure

```text
src/
├── components/   Reusable pieces: menu, background videos, transitions, tarot card, CV viewer...
├── pages/        One page per section: Inicio, SobreMi, Skills, Proyectos, Contacto
├── hooks/        Custom hooks: useTeclado (keyboard controls for every section)
├── idioma/       Spanish and English texts, and the language context
└── assets/       Videos, images and the CV
```

## 🚀 Run locally

You need [Node.js](https://nodejs.org/) (LTS version) and npm.

```bash
git clone https://github.com/smorag810-spec/portfolio-persona.git
cd portfolio-persona
npm install
npm run dev
```

Then open http://localhost:5173/portfolio-persona/ in your browser.

Other scripts: `npm run build` (production build), `npm run preview` (test the build) and `npm run lint` (ESLint).

## 📚 What I learned

- **React fundamentals:** components, props, state (`useState`) and effects (`useEffect`).
- **Custom hooks:** `useIdioma` for the language, and `useTeclado` to handle the keyboard controls in one place instead of repeating the same code on every page.
- **Working with an API:** loading my repositories from the GitHub REST API with `fetch` and `async/await`, with loading and error states.
- **React Context** to share the language with the whole app without passing props down.
- **Animations with Motion:** page transitions, a 3D card flip and a FLIP animation.
- **Advanced CSS:** `clip-path`, 3D transforms, responsive layouts and touch support.
- **Performance:** compressing the videos with ffmpeg (from about 173 MB to about 20 MB) and building a seamless video loop.
- **CI/CD:** automatic deployment to GitHub Pages with GitHub Actions, and why a broken build stops the deploy.
- **Open Graph tags,** so the link shows a preview image when it is shared on LinkedIn.
- **Debugging:** finding the cause of a blank screen and adding a fallback error screen.

## ⚠️ Disclaimer

Non-commercial fan project made for learning purposes. *Persona* is a trademark of Atlus / SEGA. The videos and illustrations come from community projects ([MdHussain121/Persona3_themed_website](https://github.com/MdHussain121/Persona3_themed_website) and [mikedimeji/persona-portfolio](https://github.com/mikedimeji/persona-portfolio)). All the code in this website is my own.

## 📬 Contact

- GitHub: [smorag810-spec](https://github.com/smorag810-spec)
- LinkedIn: [samuelmorag](https://www.linkedin.com/in/samuelmorag)