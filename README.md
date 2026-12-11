# can10fm · web

Web de can10fm (96.7 FM · La cultura de Sabadell), en castellano y catalán.
No necesita servidor ni base de datos: son archivos fijos (HTML, CSS y JavaScript).

## Ver la web en tu ordenador

Haz doble clic en `index.html`.

## Cambiar contenidos

Todo el contenido está en la carpeta `data/`. Cada archivo explica arriba cómo rellenarlo.

| Archivo | Qué contiene |
|---|---|
| `data/config.js` | Señal en directo (stream), teléfono, email, redes, idioma por defecto |
| `data/programas.js` | Programas: nombre, presentadores, descripción, color, patrocinador |
| `data/parrilla.js` | Horarios de cada programa (la web calcula sola qué suena ahora) |
| `data/equipo.js` | Locutores y equipo, con foto y programas |
| `data/eventos.js` | Festivales y eventos, con su cartel |
| `data/patrocinadores.js` | Patrocinadores principales y colaboradores, con su logo |
| `data/banners.js` | Los tres espacios de publicidad |
| `js/i18n.js` | Todos los textos fijos de la web en castellano y catalán, y el aviso legal |

Las imágenes van en `img/locutores/`, `img/carteles/`, `img/patrocinadores/` e `img/banners/`.

Cuidado al editar: respeta las comillas, las comas y las llaves. Si después de un cambio la web sale en blanco, casi siempre falta o sobra una coma.

## Si un cambio no aparece

El navegador guarda la web unos minutos. Pulsa Ctrl + F5 para recargarla. Si cambias el diseño o los datos y quieres que todos lo vean al momento, sube en uno el número `?v=` de las líneas `<script>` y `<link>` de `index.html` (por ejemplo, de `?v=3` a `?v=4`).

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub (por ejemplo `can10fm-web`) y sube todo el contenido de esta carpeta, incluido el archivo `.nojekyll`.
2. En el repositorio: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, rama `main`, carpeta `/ (root)`.
3. En un par de minutos la web estará en `https://TU-USUARIO.github.io/can10fm-web/`.

### Usar el dominio candeufm.com

Hazlo solo cuando la web esté revisada y aprobada por la radio:

1. En **Settings → Pages → Custom domain**, escribe `candeufm.com` y guarda. GitHub creará un archivo `CNAME`.
2. En el panel donde está registrado el dominio, cambia los DNS:
   - Cuatro registros `A` para `candeufm.com`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153` y `185.199.111.153`.
   - Un registro `CNAME` para `www` que apunte a `TU-USUARIO.github.io`.
3. Cuando GitHub lo detecte, marca **Enforce HTTPS**. Así la web tendrá el candado de seguridad.

Ojo: si el dominio tiene correo (por ejemplo info@candeufm.com), no toques los registros `MX`.

## Pendiente antes de publicar

- [x] Enlace de la señal en directo (Solumedia), ya configurado.
- [ ] Logo original en buena calidad.
- [x] Parrilla completa, tomada de la web antigua.
- [ ] Descripciones de los programas (opcionales) y fotos de los locutores en mejor calidad.
- [ ] Sábado de 00:00 a 12:00: la parrilla antigua no dice qué suena.
- [ ] Juanjo Colmena, sábado a las 15:00: la parrilla dice «Play Fórmula» y su ficha, «Lo más bailado». Confirmar cuál es.
- [ ] Carteles de los festivales.
- [ ] Logos y webs de los patrocinadores, y quiénes son principales.
- [ ] Datos del titular en el aviso legal (`legal_html` en `js/i18n.js`).
- [ ] Que alguien de la radio revise los textos en catalán.
- [ ] Enlaces a la app, a los podcasts y a Instagram, si los hay.

## Paso futuro a PHP con panel

Los archivos de `data/` tienen la misma estructura que tendrán las tablas de la base de datos: programas, parrilla, eventos, patrocinadores y banners. Al pasar a PHP se sustituyen esos archivos por consultas a MySQL y un panel para editarlos, y el diseño se mantiene.

## Tipografías

Archivo e Inter, con licencia SIL Open Font License (ver la carpeta `fonts/`). Están incluidas en la web, así que no se conecta a Google ni usa cookies.
