/*
 * BANNERS DE PUBLICIDAD
 * Hay tres espacios:
 * - "portada-arriba": horizontal 970 × 90 px (en móvil se ve más pequeño)
 * - "portada-medio":  grande 970 × 250 px
 * - "movil":          320 × 100 px, solo en móvil
 * Si un espacio no tiene banner, sale un recuadro "Anúnciate aquí".
 * - imagen: ruta (súbela a img/banners/); web: enlace al anunciante; texto: descripción para accesibilidad.
 */
window.CAN10 = window.CAN10 || {};

window.CAN10.banners = {
  "portada-arriba": null,
  "portada-medio": null,
  "movil": null
  // Ejemplo:
  // "portada-arriba": { imagen: "img/banners/taller.jpg", web: "https://...", texto: "Taller Ejemplo, Sabadell" }
};
