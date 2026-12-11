/*
 * PROGRAMAS
 * - id: nombre corto sin espacios ni acentos (se usa en la parrilla).
 * - nombre: nombre del programa.
 * - etiqueta: palabra grande que sale en la ficha (corta).
 * - presentadores: lista de nombres ([] si no tiene).
 * - descripcion: texto opcional en castellano (es) y catalán (ca).
 * - color / color_texto: opcionales. Si se dejan vacíos, la web los reparte sola.
 * - patrocinador: nombre del patrocinador del programa, o "".
 * - imagen: ruta a una foto (por ejemplo "img/programas/rincon.jpg"), o "".
 * - listar: false para que no salga en la lista de programas (pero sí en la parrilla).
 * Datos tomados de la web antigua (diciembre de 2026).
 */
window.CAN10 = window.CAN10 || {};

window.CAN10.programas = [
  { id: "seleccion-musical",   nombre: "Selección musical",                 etiqueta: "MÚSICA",   presentadores: [], listar: false },
  { id: "primer-cafe",         nombre: "El primer café",                    etiqueta: "CAFÉ",     presentadores: ["Xavi"] },
  { id: "llenate-de-radio",    nombre: "Llénate de radio",                  etiqueta: "RADIO",    presentadores: ["María José Salvador"] },
  { id: "gente-divertida",     nombre: "Gente Divertida",                   etiqueta: "GENTE",    presentadores: ["María Jesús Mahiques"] },
  { id: "top-90-2000",         nombre: "Top 90's y 2000",                   etiqueta: "90s",      presentadores: ["Fran Sobrino"] },
  { id: "remember-joyas",      nombre: "Remember Joyas",                    etiqueta: "JOYAS",    presentadores: ["Charo Campillo"] },
  { id: "top10",               nombre: "El TOP10 de Can10FM",               etiqueta: "TOP10",    presentadores: [] },
  { id: "entidades",           nombre: "Las entidades hablan con nosotros", etiqueta: "ENTITATS", presentadores: ["Núria Hurtado"] },
  { id: "desmarcate",          nombre: "¡Desmárcate!",                      etiqueta: "¡DES!",    presentadores: ["Omar Oller"] },
  { id: "de-camino",           nombre: "De Camino a Tu Lado",               etiqueta: "CAMINO",   presentadores: [] },
  { id: "tendencias",          nombre: "Tendencias Musicales",              etiqueta: "TREND",    presentadores: ["Antonio Raya"] },
  { id: "canciones-recordar",  nombre: "Canciones para recordar",           etiqueta: "RECUERDA", presentadores: ["Antonio Raya"] },
  { id: "top-formula",         nombre: "Top Fórmula",                       etiqueta: "TOP F",    presentadores: ["Iván Zayas"] },
  { id: "rincon-flamenco",     nombre: "Rincón Flamenco",                   etiqueta: "OLÉ",      presentadores: [] },
  { id: "dance-remember",      nombre: "Dance Remember",                    etiqueta: "DANCE",    presentadores: ["Xavi Dj"] },
  { id: "play-90",             nombre: "Play 90",                           etiqueta: "PLAY 90",  presentadores: ["Juanma Velasco"] },
  { id: "vamonos",             nombre: "Vámonos que vámonos",               etiqueta: "VÁMONOS",  presentadores: ["Nicolás Carmona"] },
  { id: "estamos-80",          nombre: "Estamos en los 80",                 etiqueta: "80s",      presentadores: ["Dani Senior"] },
  { id: "play-formula",        nombre: "Play Fórmula",                      etiqueta: "PLAY F",   presentadores: ["Juanjo Colmena"] },
  { id: "locos-radio",         nombre: "Los locos de la radio",             etiqueta: "LOCOS",    presentadores: ["José María Colmena"] },
  { id: "fiesta-sur",          nombre: "Fiesta en el sur",                  etiqueta: "FIESTA",   presentadores: ["Juan Carlos Ortega"] },
  { id: "quedate-conmigo",     nombre: "Quédate conmigo",                   etiqueta: "QUÉDATE",  presentadores: ["Juanjo Colmena"] },
  { id: "non-stop",            nombre: "Non Stop Music Show",               etiqueta: "NON STOP", presentadores: ["Seve Martín"] },
  { id: "estereomania",        nombre: "La Estereomanía",                   etiqueta: "ESTÉREO",  presentadores: ["Gelo Ruiz"] },
  { id: "correcaminos",        nombre: "Correcaminos 3.0",                  etiqueta: "3.0",      presentadores: ["Francisco Tordillo"] }
];
