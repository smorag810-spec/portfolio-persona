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

**Mobile version**

![Mobile version](docs/capturas/movil.jpg)

## ✨ Features

- **Persona 3–style menu** with a wedge selection effect, animations and keyboard navigation (↑ ↓ Enter Esc).
- **Background videos** with seamless loops and a **different transition** for each section.
- **About me:** "party member" cards that reveal an animated info panel.
- **Skills:** categories with a RANK calculated from my skill levels.
- **Projects:** loaded **automatically from the GitHub API**.
- **Contact:** direct links and a copy-to-clipboard button.
- **Responsive** and touch-friendly on mobile.
- **Automatic deployment** to GitHub Pages with GitHub Actions on every `git push`.

## 🛠️ Tech stack

- [React](https://react.dev/) and [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/) for the pages
- [Motion](https://motion.dev/) for the transitions
- Custom CSS: `clip-path`, `@keyframes`, CSS variables, Grid, Flexbox and media queries
- GitHub Actions + GitHub Pages

## 💻 Run it locally

You need [Node.js](https://nodejs.org/) (LTS version).

```bash
git clone https://github.com/smorag810-spec/portfolio-persona.git
cd portfolio-persona
npm install
npm run dev
```

Then open `http://localhost:5173/portfolio-persona/` in your browser.

## 📁 Project structure

```text
src/
├── components/   Reusable pieces: menu, background videos, transitions...
├── pages/        One page per section: Inicio, SobreMi, Skills, Proyectos, Contacto
└── assets/       Videos and images
```

## ⚠️ Disclaimer

Non-commercial fan project made for learning purposes. *Persona* is a trademark of Atlus / SEGA. The videos and illustrations come from community projects ([MdHussain121/Persona3_themed_website](https://github.com/MdHussain121/Persona3_themed_website) and [mikedimeji/persona-portfolio](https://github.com/mikedimeji/persona-portfolio)). All the code in this website is my own.

## 📬 Contact

- GitHub: [smorag810-spec](https://github.com/smorag810-spec)
- LinkedIn: [samuelmorag](https://www.linkedin.com/in/samuelmorag)