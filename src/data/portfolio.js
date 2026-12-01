// Todo el contenido del portafolio vive aquí.
// Para actualizar textos, enlaces o proyectos, edita solo este archivo.

export const profile = {
  name: "Daniel Getial",
  fullName: "Daniel Felipe Getial Pulgarin",
  role: "Desarrollador Full Stack",
  greeting: "Hola, soy",
  bio: "Tecnólogo en Desarrollo de Software. Creo soluciones prácticas e innovadoras: analizo el problema, propongo una solución y la construyo de principio a fin.",
  about:
    "Soy desarrollador Full Stack y Tecnólogo en Desarrollo de Software, con enfoque en la creación de soluciones prácticas e innovadoras. Me gusta analizar problemas, proponer soluciones y aprender nuevas tecnologías. Me considero una persona responsable y proactiva, con facilidad para trabajar tanto de forma individual como en equipo.",
  email: "danielg.soft29@gmail.com",
  phone: "+57 310 469 2336",
  phoneHref: "+573104692336",
  location: "Cali, Colombia",
  github: "https://github.com/danielfgetial29",
  linkedin: "https://www.linkedin.com/in/daniel-getial-pulgarin",
  cv: "/Daniel_Getial_CV.pdf",
  // Para mostrar tu foto: guarda la imagen en /public (ej. public/foto.jpg)
  // y escribe aquí "/foto.jpg". Mientras sea null se muestra el marcador.
  photo: "/public/miFotojpg.jpg",
};

export const navItems = [
  { id: "proyectos", label: "Proyectos" },
  { id: "trayectoria", label: "Trayectoria" },
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "contacto", label: "Contacto" },
];

export const projects = [
  {
    tag: "Multiplataforma",
    title: "Sistema de Reservas Multiplataforma",
    desc: "Sistema distribuido de reservas accesible desde diferentes dispositivos: una aplicación de escritorio en Java y una web con React. Incluye CRUD, autenticación de usuarios, análisis de datos y un chatbot con inteligencia artificial para mejorar la atención al usuario.",
    stack: ["Java", "React", "Chatbot con IA"],
    // Para mostrar una captura: guarda la imagen en /public/projects/
    // y escribe aquí, por ejemplo, "/projects/reservas.png"
    image: null,
  },
  {
    tag: "Más proyectos",
    title: "Explora mi GitHub",
    desc: "Encuentra mi código y el resto de mis repositorios.",
    href: profile.github,
    caption: "github.com/danielfgetial29",
  },
];

export const experience = [
  {
    company: "EPS SOS",
    place: "Cali, Colombia",
    role: "Analista de Software (Practicante)",
    period: "08/2025 — 02/2026",
    points: [
      "Administré en Jira el trabajo del equipo de Soluciones Informáticas bajo Scrum, creando dashboards para medir la efectividad del equipo y dar seguimiento a su desempeño.",
      "Actualicé y optimicé código en las bases de datos de SOS con T-SQL y buenas prácticas SQL, logrando un código más organizado y consistente.",
      "Construí, consumí e integré APIs para el intercambio de información entre sistemas, facilitando procesos de consulta y validación de datos.",
      "Desarrollé soluciones web sobre el proyecto base de SOS, hecho con React y Diseño Atómico, promoviendo la reutilización de componentes, la escalabilidad y la consistencia visual.",
    ],
  },
];

export const education = [
  {
    school: "Generation Colombia",
    title: "Desarrollador Full Stack en Java",
    period: "09/2026 — 12/2026",
  },
  {
    school: "Universidad del Valle",
    title: "Tecnólogo en Desarrollo de Software",
    period: "02/2023 — 06/2026",
  },
];

export const languages = [
  { name: "Inglés", level: "B1" },
  { name: "Español", level: "Nativo" },
];

export const skills = [
  {
    group: "Frontend y JavaScript",
    items: ["React", "JavaScript", "Node.js", "Diseño Atómico"],
  },
  {
    group: "Backend",
    items: ["Python", "FastAPI", "Java", "Spring Boot", "APIs"],
  },
  { group: "Bases de datos", items: ["SQL", "T-SQL", "NoSQL"] },
  { group: "Metodología", items: ["Scrum", "Jira"] },
];

export const quotes = [
  "Me gusta analizar problemas y proponer soluciones.",
  "Aprender nuevas tecnologías es parte del trabajo.",
  "Responsable, proactivo y listo para el equipo.",
];

export const process = [
  {
    n: "01",
    title: "Descubrir",
    text: "Analizo el problema y defino lo que realmente hay que resolver.",
  },
  {
    n: "02",
    title: "Diseñar",
    text: "Estructura, flujos y una interfaz con intención.",
  },
  {
    n: "03",
    title: "Construir",
    text: "Código limpio, con buenas prácticas y fácil de mantener.",
  },
  {
    n: "04",
    title: "Lanzar",
    text: "Entrega, seguimiento del avance y mejora continua con Scrum.",
  },
];
