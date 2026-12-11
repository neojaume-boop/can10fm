/*
 * PARRILLA DE PROGRAMACIÓN
 * Una línea por cada emisión.
 * - dia: 1 = lunes, 2 = martes ... 6 = sábado, 7 = domingo
 * - inicio / fin: hora "HH:MM" (24 horas). "24:00" = medianoche.
 * - programa: el "id" del programa (ver programas.js)
 * La web calcula sola qué programa está sonando ahora.
 * Datos tomados de la web antigua (diciembre de 2026).
 */
window.CAN10 = window.CAN10 || {};

window.CAN10.parrilla = [
  // Lunes
  { dia: 1, inicio: "00:00", fin: "07:00", programa: "seleccion-musical" },
  { dia: 1, inicio: "07:00", fin: "11:00", programa: "primer-cafe" },
  { dia: 1, inicio: "11:00", fin: "14:00", programa: "llenate-de-radio" },
  { dia: 1, inicio: "14:00", fin: "16:00", programa: "top-90-2000" },
  { dia: 1, inicio: "16:00", fin: "17:00", programa: "remember-joyas" },
  { dia: 1, inicio: "17:00", fin: "18:00", programa: "seleccion-musical" },
  { dia: 1, inicio: "18:00", fin: "21:30", programa: "top10" },
  { dia: 1, inicio: "21:30", fin: "22:30", programa: "rincon-flamenco" },
  { dia: 1, inicio: "22:30", fin: "24:00", programa: "dance-remember" },

  // Martes
  { dia: 2, inicio: "00:00", fin: "07:00", programa: "seleccion-musical" },
  { dia: 2, inicio: "07:00", fin: "11:00", programa: "primer-cafe" },
  { dia: 2, inicio: "11:00", fin: "14:00", programa: "gente-divertida" },
  { dia: 2, inicio: "14:00", fin: "16:00", programa: "top-90-2000" },
  { dia: 2, inicio: "16:00", fin: "17:00", programa: "remember-joyas" },
  { dia: 2, inicio: "17:00", fin: "21:30", programa: "seleccion-musical" },
  { dia: 2, inicio: "21:30", fin: "22:30", programa: "rincon-flamenco" },
  { dia: 2, inicio: "22:30", fin: "24:00", programa: "dance-remember" },

  // Miércoles
  { dia: 3, inicio: "00:00", fin: "07:00", programa: "seleccion-musical" },
  { dia: 3, inicio: "07:00", fin: "11:00", programa: "primer-cafe" },
  { dia: 3, inicio: "11:00", fin: "14:00", programa: "gente-divertida" },
  { dia: 3, inicio: "14:00", fin: "16:00", programa: "top-90-2000" },
  { dia: 3, inicio: "16:00", fin: "17:00", programa: "remember-joyas" },
  { dia: 3, inicio: "17:00", fin: "20:00", programa: "seleccion-musical" },
  { dia: 3, inicio: "20:00", fin: "21:00", programa: "entidades" },
  { dia: 3, inicio: "21:00", fin: "21:30", programa: "seleccion-musical" },
  { dia: 3, inicio: "21:30", fin: "22:30", programa: "rincon-flamenco" },
  { dia: 3, inicio: "22:30", fin: "24:00", programa: "dance-remember" },

  // Jueves
  { dia: 4, inicio: "00:00", fin: "07:00", programa: "seleccion-musical" },
  { dia: 4, inicio: "07:00", fin: "11:00", programa: "primer-cafe" },
  { dia: 4, inicio: "11:00", fin: "14:00", programa: "gente-divertida" },
  { dia: 4, inicio: "14:00", fin: "16:00", programa: "top-90-2000" },
  { dia: 4, inicio: "16:00", fin: "17:00", programa: "remember-joyas" },
  { dia: 4, inicio: "17:00", fin: "19:00", programa: "desmarcate" },
  { dia: 4, inicio: "19:00", fin: "21:00", programa: "de-camino" },
  { dia: 4, inicio: "21:00", fin: "22:30", programa: "rincon-flamenco" },
  { dia: 4, inicio: "22:30", fin: "24:00", programa: "dance-remember" },

  // Viernes
  { dia: 5, inicio: "00:00", fin: "07:00", programa: "seleccion-musical" },
  { dia: 5, inicio: "07:00", fin: "11:00", programa: "primer-cafe" },
  { dia: 5, inicio: "11:00", fin: "14:00", programa: "gente-divertida" },
  { dia: 5, inicio: "14:00", fin: "16:00", programa: "top-90-2000" },
  { dia: 5, inicio: "16:00", fin: "17:00", programa: "remember-joyas" },
  { dia: 5, inicio: "17:00", fin: "18:00", programa: "tendencias" },
  { dia: 5, inicio: "18:00", fin: "20:00", programa: "canciones-recordar" },
  { dia: 5, inicio: "20:00", fin: "21:30", programa: "top-formula" },
  { dia: 5, inicio: "21:30", fin: "22:30", programa: "rincon-flamenco" },
  { dia: 5, inicio: "22:30", fin: "24:00", programa: "dance-remember" },

  // Sábado
  { dia: 6, inicio: "12:00", fin: "13:00", programa: "play-90" },
  { dia: 6, inicio: "13:00", fin: "14:00", programa: "vamonos" },
  { dia: 6, inicio: "14:00", fin: "15:00", programa: "estamos-80" },
  { dia: 6, inicio: "15:00", fin: "17:00", programa: "play-formula" },
  { dia: 6, inicio: "17:00", fin: "21:00", programa: "locos-radio" },
  { dia: 6, inicio: "21:00", fin: "21:30", programa: "seleccion-musical" },
  { dia: 6, inicio: "21:30", fin: "22:30", programa: "rincon-flamenco" },
  { dia: 6, inicio: "22:30", fin: "24:00", programa: "seleccion-musical" },

  // Domingo
  { dia: 7, inicio: "00:00", fin: "10:00", programa: "seleccion-musical" },
  { dia: 7, inicio: "10:00", fin: "11:00", programa: "fiesta-sur" },
  { dia: 7, inicio: "11:00", fin: "15:00", programa: "quedate-conmigo" },
  { dia: 7, inicio: "15:00", fin: "16:00", programa: "non-stop" },
  { dia: 7, inicio: "16:00", fin: "17:00", programa: "estamos-80" },
  { dia: 7, inicio: "17:00", fin: "18:00", programa: "play-formula" },
  { dia: 7, inicio: "18:00", fin: "19:00", programa: "vamonos" },
  { dia: 7, inicio: "19:00", fin: "21:00", programa: "estereomania" },
  { dia: 7, inicio: "21:00", fin: "22:00", programa: "rincon-flamenco" },
  { dia: 7, inicio: "22:00", fin: "24:00", programa: "correcaminos" }
];
