/**
 * Husivo – recibe las consultas del formulario de la web y las manda por email.
 *
 * Corre dentro de la cuenta de Google husivono@gmail.com: los correos salen de esa
 * cuenta hacia ella misma, sin servicios externos. Gratis (Gmail permite ~100 por día).
 *
 * Instalación (una sola vez, ver también el README):
 *   1. Entrar a https://script.google.com con la cuenta husivono@gmail.com → «Nuevo proyecto».
 *   2. Borrar lo que hay en el editor, pegar todo este archivo y guardar (ícono de disco).
 *   3. Arriba, elegir la función «probar» y pulsar «Ejecutar». Google pide permisos:
 *      «Revisar permisos» → elegir la cuenta → «Configuración avanzada» →
 *      «Ir a … (no seguro)» → «Permitir». Aparece porque el script es de ustedes y Google
 *      no lo revisó; es normal. Debería llegar un email de prueba a husivono@gmail.com.
 *   4. «Implementar» → «Nueva implementación» → tipo «Aplicación web»:
 *        Ejecutar como:          Yo (husivono@gmail.com)
 *        Quién tiene acceso:     Cualquier usuario
 *      → «Implementar» → copiar la «URL de la aplicación web» (termina en /exec).
 *   5. Esa URL va en CONFIG.form.endpoint, dentro de index.html.
 *
 * Si cambian este código más adelante: «Implementar» → «Administrar implementaciones» →
 * lápiz → Versión: «Nueva versión» → «Implementar». Así la URL sigue siendo la misma.
 */

const DESTINO = 'husivono@gmail.com';      // adónde llegan las consultas
const REMITENTE = 'Husivo – nettsiden';     // nombre que aparece como remitente
const MAX_FOTOS = 6;
const MAX_MB_FOTOS = 18;                   // límite total de adjuntos (Gmail acepta hasta 25 MB)

/** Recibe la consulta (JSON) que manda la web. */
function doPost(e) {
  try {
    const datos = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // Campo trampa: las personas no lo ven; si viene lleno, es un bot y no se manda nada.
    if (datos.honey) return responder({ ok: true });

    const corto = (v, n) => String(v == null ? '' : v).slice(0, n);
    const filas = (Array.isArray(datos.fields) ? datos.fields : [])
      .slice(0, 30)
      .filter(f => Array.isArray(f) && f.length === 2)
      .map(([k, v]) => [corto(k, 60), corto(v, 5000)]);
    if (!filas.length) return responder({ ok: false, error: 'Consulta vacía' });

    // Fotos (la web ya las achica a JPEG de ~1600 px antes de mandarlas).
    const adjuntos = [];
    let bytesTotales = 0;
    (Array.isArray(datos.files) ? datos.files : []).slice(0, MAX_FOTOS).forEach((f, i) => {
      if (!f || !f.data) return;
      const bytes = Utilities.base64Decode(String(f.data));
      if (bytesTotales + bytes.length > MAX_MB_FOTOS * 1024 * 1024) return;
      bytesTotales += bytes.length;
      const tipo = /^image\/[a-z0-9.+-]+$/i.test(f.type || '') ? f.type : 'image/jpeg';
      adjuntos.push(Utilities.newBlob(bytes, tipo, corto(f.name, 80) || 'foto-' + (i + 1) + '.jpg'));
    });

    const asunto = corto(datos.subject, 160).replace(/[\r\n]+/g, ' ') || 'Ny forespørsel fra nettsiden';
    const responderA = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(datos.replyTo || '') ? datos.replyTo : '';

    const texto = filas.map(([k, v]) => k + ': ' + v).join('\n');
    const html =
      '<table cellpadding="8" cellspacing="0" style="border-collapse:collapse;font:15px/1.45 Arial,sans-serif;color:#1d1f1c">' +
      filas.map(([k, v]) =>
        '<tr><th align="left" valign="top" style="border-bottom:1px solid #e6e1d6;white-space:nowrap;color:#2f5a43">' + esc(k) + '</th>' +
        '<td style="border-bottom:1px solid #e6e1d6">' + esc(v).replace(/\n/g, '<br>') + '</td></tr>'
      ).join('') +
      '</table>' +
      (adjuntos.length ? '<p style="font:14px Arial,sans-serif;color:#555">' + adjuntos.length + ' foto(s) adjunta(s).</p>' : '');

    const opciones = { to: DESTINO, subject: asunto, body: texto, htmlBody: html, name: REMITENTE };
    if (responderA) opciones.replyTo = responderA;   // «Responder» le escribe directo al cliente
    if (adjuntos.length) opciones.attachments = adjuntos;
    MailApp.sendEmail(opciones);

    return responder({ ok: true, fotos: adjuntos.length });
  } catch (err) {
    console.error(err);
    return responder({ ok: false, error: String((err && err.message) || err) });
  }
}

/** Abrir la URL /exec en el navegador muestra esto: sirve para comprobar que está en línea. */
function doGet() {
  return responder({ ok: true, servicio: 'husivo-formulario' });
}

/** Ejecutar a mano desde el editor: pide los permisos y manda un email de prueba. */
function probar() {
  MailApp.sendEmail(DESTINO, 'Husivo: prueba del formulario',
    'Si te llega este email, el script ya puede mandar correos.\n' +
    'Siguiente paso: Implementar → Nueva implementación → Aplicación web (ver instrucciones arriba del código).');
}

function responder(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
