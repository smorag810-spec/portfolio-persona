// Todos los textos de la web, en español (es) y en inglés (en).
// Para cambiar un texto, solo hay que tocarlo aquí.
// Las dos versiones deben tener SIEMPRE las mismas claves.

const textos = {
  es: {
    // Botón de idioma
    cambiarIdioma: 'Cambiar idioma',

    // Textos de la barra de teclas (abajo a la derecha)
    teclas: {
      seleccionar: 'Seleccionar',
      confirmar: 'Confirmar',
      volver: 'Volver',
      ver: 'Ver',
      ocultar: 'Ocultar',
      categoria: 'Categoría',
      verEnGithub: 'Ver en GitHub',
      abrir: 'Abrir',
      copiar: 'Copiar',
    },

    // Opciones del menú principal (la clave es el id de cada opción)
    menu: {
      'sobre-mi': 'Sobre mí',
      skills: 'Skills',
      proyectos: 'Proyectos',
      contacto: 'Contacto',
    },

    sobreMi: {
      titulo: 'Sobre mí',
      pista: 'Enter para ver',
      tarjetas: {
        'sobre-mi': {
          titulo: 'Sobre mí',
          lineas: ['Samuel Mora Gómez', 'Desarrollador de software en formación'],
          detalle:
            'Estudiante de 2.º de DAW en Madrid. Me encanta crear interfaces cuidadas y aprendo construyendo proyectos reales, como este portfolio.',
        },
        formacion: {
          titulo: 'Formación',
          lineas: [
            'Grado Superior DAW · DIGITECH FP (2025-2027)',
            'Bachillerato de Ciencias · IES Ramiro de Maeztu (2023-2025)',
          ],
        },
        idiomas: {
          titulo: 'Idiomas',
          lineas: ['Español · Nativo', 'Inglés · Nivel B2'],
          detalle: 'Puedo leer documentación técnica y comunicarme en inglés con soltura.',
        },
      },
    },

    skills: {
      titulo: 'Skills',
      categorias: {
        frontend: {
          titulo: 'Frontend',
          subtitulo: 'Lo que se ve en el navegador',
          descripcion: 'Maquetación, estilos e interactividad. Este portfolio está hecho con React.',
        },
        backend: {
          titulo: 'Backend',
          subtitulo: 'La lógica del servidor',
          descripcion: 'Programación del lado del servidor que estoy aprendiendo en DAW.',
        },
        'bases-de-datos': {
          titulo: 'Bases de datos',
          subtitulo: 'Guardar y consultar datos',
          descripcion: 'Diseño de tablas y consultas para guardar la información de las aplicaciones.',
        },
        herramientas: {
          titulo: 'Despliegue',
          subtitulo: 'Sistemas, servidores y herramientas',
          descripcion: 'Control de versiones, Linux, contenedores y publicación automática. Este portfolio se publica solo con GitHub Actions.',
        },
      },
    },

    proyectos: {
      titulo: 'Proyectos',
      cabecera: 'Side projects · GitHub',
      cargando: 'Now loading...',
      error: 'No se han podido cargar los proyectos. Puedes verlos en',
      miGithub: 'mi GitHub',
      sinDescripcion: 'Sin descripción todavía.',
      actualizado: 'Actualizado el',
      verWeb: 'Ver la web',
      // Formato de las fechas: "26 nov 2026"
      formatoFecha: 'es-ES',
    },

    contacto: {
      titulo: 'Contacto',
      disponible: 'Disponible para prácticas en desarrollo de software',
      usuario: 'Usuario',
      enlace: 'Enlace',
      copiar: 'Copiar',
      copiado: '¡Copiado!',
      acciones: {
        github: 'Ver mi código',
        linkedin: 'Conectar conmigo',
        email: 'Escribirme un correo',
        cv: 'Ver CV',
      },
      cvTexto: 'Mi currículum en PDF, de una página.',
      descargar: 'Descargar',
      cerrar: 'Cerrar',
      cvTitulo: 'Currículum de Samuel Mora Gómez',
    },
  },

  en: {
    cambiarIdioma: 'Change language',

    teclas: {
      seleccionar: 'Select',
      confirmar: 'Confirm',
      volver: 'Back',
      ver: 'View',
      ocultar: 'Hide',
      categoria: 'Category',
      verEnGithub: 'View on GitHub',
      abrir: 'Open',
      copiar: 'Copy',
    },

    menu: {
      'sobre-mi': 'About me',
      skills: 'Skills',
      proyectos: 'Projects',
      contacto: 'Contact',
    },

    sobreMi: {
      titulo: 'About me',
      pista: 'Enter to view',
      tarjetas: {
        'sobre-mi': {
          titulo: 'About me',
          lineas: ['Samuel Mora Gómez', 'Software developer in training'],
          detalle:
            "Second-year Web Application Development student in Madrid. I love building polished interfaces, and I learn by building real projects, like this portfolio.",
        },
                formacion: {
          titulo: 'Education',
          lineas: [
            'Web App Development (DAW) · DIGITECH FP (2025-2027)',
            'Science Baccalaureate · IES Ramiro de Maeztu (2023-2025)',
          ],
          detalle:
            'Web Application Development (DAW): HTML, CSS, JavaScript, databases and server-side programming.',
        },
        idiomas: {
          titulo: 'Languages',
          lineas: ['Spanish · Native', 'English · B2 level'],
          detalle: 'I can read technical documentation and communicate in English with ease.',
        },
      },
    },

    skills: {
      titulo: 'Skills',
      categorias: {
        frontend: {
          titulo: 'Frontend',
          subtitulo: 'What you see in the browser',
          descripcion: 'Layout, styling and interactivity. This portfolio is built with React.',
        },
        backend: {
          titulo: 'Backend',
          subtitulo: 'Server-side logic',
          descripcion: "Server-side programming I'm learning in my course.",
        },
        'bases-de-datos': {
          titulo: 'Databases',
          subtitulo: 'Storing and querying data',
          descripcion: 'Designing tables and queries to store application data.',
        },
        herramientas: {
          titulo: 'Deployment',
          subtitulo: 'Systems, servers and tools',
          descripcion: 'Version control, Linux, containers and automated deployment. This portfolio deploys itself with GitHub Actions.',
        },
      },
    },

    proyectos: {
      titulo: 'Projects',
      cabecera: 'Side projects · GitHub',
      cargando: 'Now loading...',
      error: "Couldn't load the projects. You can see them on",
      miGithub: 'my GitHub',
      sinDescripcion: 'No description yet.',
      actualizado: 'Updated',
      verWeb: 'Visit site',
      formatoFecha: 'en-GB',
    },

    contacto: {
      titulo: 'Contact',
      disponible: 'Open to software development internships',
      usuario: 'User',
      enlace: 'Link',
      copiar: 'Copy',
      copiado: 'Copied!',
      acciones: {
        github: 'See my code',
        linkedin: 'Connect with me',
        email: 'Send me an email',
        cv: 'View CV',
      },
      cvTexto: 'My one-page CV as a PDF (in Spanish).',
      descargar: 'Download',
      cerrar: 'Close',
      cvTitulo: "Samuel Mora Gómez's CV",
    },
  },
}
export default textos