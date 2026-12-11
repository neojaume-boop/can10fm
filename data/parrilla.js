/*
 * PARRILLA DE PROGRAMACIÓN
 * Una línea por cada emisión.
 * - dia: 1 = lunes, 2 = martes ... 6 = sábado, 7 = domingo
 * - inicio / fin: hora en formato "HH:MM" (24 horas)
 * - programa: el "id" del programa (ver programas.js)
 * La web calcula sola qué programa está sonando ahora.
 */
window.CAN10 = window.CAN10 || {};

window.CAN10.parrilla = [
  { dia: 6, inicio: "10:00", fin: "12:00", programa: "sabadell-sound" }   // [VERIFICAR] según cartel

  // [PENDIENTE] Añadir el resto de programas, por ejemplo:
  // { dia: 1, inicio: "18:00", fin: "20:00", programa: "estas-en-los-80" },
];
