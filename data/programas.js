/*
 * PROGRAMAS
 * - id: nombre corto sin espacios ni acentos (se usa en la parrilla).
 * - etiqueta: palabra grande que sale en la ficha.
 * - color / color_texto: colores de la ficha.
 * - presentadores: lista de nombres.
 * - patrocinador: nombre del patrocinador del programa, o "" si no tiene.
 * - imagen: ruta a una foto (por ejemplo "img/programas/deca.jpg"), o "".
 * Los textos van en castellano (es) y catalán (ca).
 */
window.CAN10 = window.CAN10 || {};

window.CAN10.programas = [
  {
    id: "estas-en-los-80",
    nombre: "Estás en los 80",
    etiqueta: "80s",
    color: "#FF6A2B", color_texto: "#15131A",
    presentadores: [],                                  // [PENDIENTE]
    descripcion: {
      es: "Los grandes éxitos de los años ochenta.",
      ca: "Els grans èxits dels anys vuitanta."
    },
    patrocinador: "",
    imagen: ""
  },
  {
    id: "deca-dancing",
    nombre: "Deca Dancing",
    etiqueta: "DECA",
    color: "#2B3BFF", color_texto: "#FFFFFF",
    presentadores: ["José Luis Navas"],                 // [VERIFICAR] consta en 2020
    descripcion: {
      es: "Música para bailar.",
      ca: "Música per ballar."
    },
    patrocinador: "",
    imagen: ""
  },
  {
    id: "sabadell-sound",
    nombre: "Sabadell Sound",
    etiqueta: "SBD",
    color: "#E1251B", color_texto: "#FFFFFF",
    presentadores: ["Juanjo Colmena"],                  // [VERIFICAR] según cartel
    descripcion: {
      es: "Música de los 80 y entrevistas.",
      ca: "Música dels 80 i entrevistes."
    },
    patrocinador: "",
    imagen: ""
  },
  {
    id: "musica-latina-urbana",
    nombre: "Música latina urbana",
    etiqueta: "LATINA",
    color: "#FFD23F", color_texto: "#15131A",
    presentadores: [],                                  // [PENDIENTE]
    descripcion: {
      es: "Lo último de la música latina.",
      ca: "El més nou de la música llatina."
    },
    patrocinador: "",
    imagen: ""
  },
  {
    id: "entidades",
    nombre: "Las entidades hablan con nosotros",
    etiqueta: "ENTITATS",
    color: "#15131A", color_texto: "#F6F1E9",
    presentadores: ["Nuria Hurtado"],                   // [VERIFICAR] consta en 2021
    descripcion: {
      es: "Las entidades y asociaciones de Sabadell pasan por nuestro micrófono.",
      ca: "Les entitats i associacions de Sabadell passen pel nostre micròfon."
    },
    patrocinador: "",
    imagen: ""
  }
];
