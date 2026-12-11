/*
 * CONFIGURACIÓN GENERAL DE LA WEB
 * Cambia aquí los datos de contacto y la señal en directo.
 * Deja un valor entre comillas vacías ("") si todavía no lo tienes.
 */
window.CAN10 = window.CAN10 || {};

window.CAN10.config = {
  // Enlace de la señal en directo (stream). Debe empezar por https://
  // Ejemplo: "https://servidor.ejemplo.com:8000/stream"
  stream_url: "https://radios.solumedia.com:6716/stream",   // Solumedia, MP3 128 kbps

  frecuencia: "96.7 FM",
  telefono_directo: "931 915 808",
  email: "info@candeufm.com",            // [VERIFICAR] sacado de un directorio de radios
  direccion: "",                         // Dirección de los estudios, si se quiere mostrar
  facebook: "https://www.facebook.com/candeufm/",
  instagram: "",
  ivoox: "",                             // Página de podcasts (iVoox, Spotify...)
  app: "",                               // Enlace para descargar la app

  // Idioma con el que se abre la web: "es" (castellano) o "ca" (catalán)
  idioma_por_defecto: "es"
};
