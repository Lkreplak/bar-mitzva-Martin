# Sitio de la Bar Mitzvá de Martín

¡Gracias por descargar! Este mini‑sitio incluye:
- Portada elegante y responsiva
- Detalles del evento y mapa integrado
- Enlaces de calendario (Google y archivo `.ics`)
- Formulario de RSVP conectado (opcional) a Google Sheets
- Fallback por correo

## 1) Cómo editar textos, colores y fotos
- Abre `index.html` y edita fecha, hora, direcciones y textos.
- Cambia la imagen de portada en `styles.css` (propiedad `.hero .overlay background-image`).
- Colores principales están en `:root` dentro de `styles.css`.

## 2) Mapa
Sustituye el `src` del `<iframe>` por la URL de Google Maps Embed de tu ubicación.
- Abre Google Maps → comparte → “Insertar un mapa” → copia el iframe.

## 3) Calendario
- El botón **Añadir a Google Calendar** se genera en `script.js` (ajusta fechas, zona horaria y ubicación).
- El archivo `event.ics` funciona para Apple/Outlook. Ajusta fechas/horas y ubicación si lo necesitas.

## 4) Habilitar el RSVP guardado en Google Sheets (sin servidor)
1. Crea una **hoja de cálculo** en Google Drive llamada, por ejemplo, `RSVP Martin` con encabezados: `timestamp, nombre, email, asistencia, acompanantes, mensaje, userAgent`.
2. En la hoja, ve a **Extensiones → Apps Script** y pega el siguiente código (reemplaza el ID de tu hoja):

```javascript
const SHEET_ID = "PON_AQUI_EL_ID_DE_TU_HOJA"; // el ID está en la URL
const SHEET_NAME = "Hoja 1"; // o el nombre que uses

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const ss = SpreadsheetApp.openById(SHEET_ID);
  const sh = ss.getSheetByName(SHEET_NAME);
  sh.appendRow([
    data.timestamp,
    data.nombre,
    data.email,
    data.asistencia,
    data.acompanantes,
    data.mensaje,
    data.userAgent
  ]);
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

3. Haz clic en **Desplegar → Implementar como aplicación web**.
   - Ejecutar como: **Tú**
   - Quién tiene acceso: **Cualquiera con el enlace**
   - Copia la **URL del despliegue**.

4. En `script.js`, pega esa URL en `APPS_SCRIPT_WEBAPP_URL`. Sube los archivos a tu hosting (o GitHub Pages/Netlify).

> Nota: Si quieres leer la respuesta del servidor en la web, habilita CORS en Apps Script:
```javascript
return ContentService
 .createTextOutput(JSON.stringify({ ok: true }))
 .setMimeType(ContentService.MimeType.JSON)
 .setHeader("Access-Control-Allow-Origin", "*");
```

## 5) Opción alternativa (sin Google)
- Usa servicios como Formspree o Netlify Forms y cambia el `fetch` de `script.js` al endpoint del servicio.


## 6) Publicar el sitio
- Puedes alojar gratis en **GitHub Pages** o **Netlify**.
- Archivos clave: `index.html`, `styles.css`, `script.js`, `event.ics`.

---

¿Necesitas que lo personalice con fotos reales, texto final y ubicaciones exactas? Puedo generar una versión 100% lista con tus datos.
