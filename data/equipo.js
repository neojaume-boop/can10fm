/*
 * EQUIPO Y LOCUTORES
 * - foto: ruta a la foto (img/locutores/), o "".
 * - cargo: texto opcional en castellano (es) y catalán (ca).
 * - programas: lista de "id" de programas (ver programas.js). Los horarios salen solos de la parrilla.
 * - portada: true para que salga en la portada.
 * Datos y fotos tomados de la web antigua (diciembre de 2026).
 */
window.CAN10 = window.CAN10 || {};

window.CAN10.equipo = [
  {
    nombre: "Juanjo Colmena",
    foto: "img/locutores/juanjo-colmena.jpg",
    cargo: { es: "Director de la emisora", ca: "Director de l'emissora" },
    programas: ["play-formula", "quedate-conmigo"],
    portada: true
  },
  {
    nombre: "José María Colmena",
    foto: "img/locutores/jose-maria-colmena.jpg",
    cargo: { es: "Relaciones públicas", ca: "Relacions públiques" },
    programas: ["locos-radio"],
    portada: true
  },
  {
    nombre: "Elisabeth Pérez",
    foto: "",
    cargo: {
      es: "Secretaria de la emisora. Se encarga de la administración, los eventos y los festivales.",
      ca: "Secretària de l'emissora. S'encarrega de l'administració, els esdeveniments i els festivals."
    },
    programas: [],
    portada: false
  },
  {
    nombre: "Seve Martín",
    foto: "img/locutores/seve-martin.jpg",
    cargo: { es: "", ca: "" },
    programas: ["non-stop"],
    portada: false
  },
  {
    nombre: "Antonio Raya",
    foto: "img/locutores/antonio-raya.jpg",
    cargo: { es: "", ca: "" },
    programas: ["tendencias", "canciones-recordar"],
    portada: true
  },
  {
    nombre: "Núria Hurtado",
    foto: "img/locutores/nuria-hurtado.jpg",
    cargo: { es: "", ca: "" },
    programas: ["entidades"],
    portada: true
  }
];
