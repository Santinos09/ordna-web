# Husivo – hjemmetjenester i Oslo

Web de **Husivo**. Página estática: `index.html` contiene todo el HTML, CSS y JavaScript; las imágenes están en `assets/img/` y el video de la portada en `assets/video/`.

## Ver en local

Abrí `index.html` en el navegador, o mejor con un servidor simple:

```bash
python3 -m http.server 8000
```

y entrá a `http://localhost:8000`. Las animaciones (GSAP y ScrollTrigger) y las fuentes se cargan desde CDN; sin conexión la página funciona igual, sin animaciones.

## Qué editar

Todo lo configurable está en el bloque `CONFIG` al inicio del último `<script>` de `index.html`:

| Campo | Para qué |
| --- | --- |
| `brand` | Nombre de la marca (también buscar «Husivo» en `<head>`: title, meta, JSON-LD, y la palabra grande del pie) |
| `contact.phone` / `phoneDisplay` / `email` | Teléfono (+47 969 61 926, para llamadas y SMS) y email (husivono@gmail.com). Se usan en todos los enlaces de la página |
| `form.endpoint` | URL del script de Google que manda las consultas a husivono@gmail.com (ver «Formulario»). Vacío = no se envía nada y se ofrece un email ya redactado |
| `features.cleaning` | Rengjøring (limpieza). Hoy está en `'hidden'`: no se muestra en ninguna parte. `'active'` la habilita para pedidos y la suma al texto de la portada; `'soon'` la muestra como «Kommer snart» |
| `heroVideo.wide` / `heroVideo.tall` | Video de la portada (horizontal y vertical para móviles). Vacío = solo la foto fija |
| `company.orgNumber` | Número de organización (aparece en el pie si se completa) |

Textos: el noruego está directamente en el HTML (`data-i18n="clave"`); el inglés está en `I18N.en` dentro del script, con las mismas claves.

## Portada (video)

- `assets/video/hero-winter.mp4` (1920×1080) y `hero-winter-tall.mp4` (720×1280): MP4 H.264 sin sonido, en bucle de 5,4 s.
- La foto fija (`assets/img/hero-winter-*.webp`) se muestra primero y queda sola si el visitante prefiere menos movimiento, tiene el ahorro de datos activado o el navegador bloquea la reproducción automática.
- Para cambiar el video: reemplazar los archivos con el mismo nombre (y las fotos fijas con el primer fotograma), o cambiar las rutas en `CONFIG.heroVideo`.

## Fundadores («Kort fortalt»)

- `assets/img/founders-600.webp`, `-900.webp` y `-1160.webp`: la ilustración de ustedes dos, con fondo transparente. Para cambiarla, reemplazar los tres archivos con una imagen PNG/WebP transparente de proporción parecida (≈ 0,88 : 1), recortada a la altura de las piernas: la parte de abajo se apoya sobre la línea de los beneficios.

## Tarjetas con video («Maling», «Snømåking», «Møbelmontering», «Hagearbeid», «Rydding og organisering» y «Småjobber»)

- Imágenes fijas: `assets/img/paint-duo-960.webp` / `-1536.webp` (pintura), `snow-duo-*` (nieve), `assembly-duo-*` (montaje), `garden-duo-*` (jardín), `organize-duo-*` (orden) y `tasks-duo-800.webp` / `-1400.webp` (småjobber): las ilustraciones de ustedes dos.
- Videos: `assets/video/paint-duo.mp4`, `snow-duo.mp4`, `assembly-duo.mp4`, `garden-duo.mp4` y `organize-duo.mp4` (1168×768, computadora), y las versiones `-sm.mp4` (704×464, celular). Småjobber usa `assets/video/tasks-duo.mp4` (1072×848) y `tasks-duo-sm.mp4` (704×560), con la proporción de su ilustración. Todos sin sonido y en bucle de 2 a 2,7 s. Se generaron con Higgsfield a partir de cada ilustración (3 s) y el bucle vuelve a empezar con un fundido corto de 0,4 s, sin ir hacia atrás.
- En computadora se reproducen al pasar el cursor; en celular, cuando la tarjeta está en pantalla. Con «reducir movimiento» o ahorro de datos no se descargan y queda la imagen fija.
- Para cambiarlos: reemplazar los archivos con el mismo nombre. La imagen fija debe tener el mismo encuadre que el video (1168:768), así el cambio no se nota. Las medidas del video de celular conviene que sean múltiplos de 16 (por ejemplo 704×464): otras medidas pueden mostrar una línea defectuosa abajo en algunos teléfonos.

## Tarjetas de servicios

- «Snømåking», «Møbelmontering», «Hagearbeid» y «Rydding og organisering» (y «Rengjøring» cuando se active) usan el mismo formato: imagen completa en 3:2 arriba, fundido al verde y el texto debajo. En tablet, la imagen va a la izquierda.
- «Maling» es la tarjeta más grande, pero usa la misma tipografía y tamaño de título que las demás, y la descripción se ve siempre.
- En todas, el ícono y el título suben sobre el fundido de la imagen (`margin-top: calc(-8.2% - var(--pad))` en `.card__body`), así no queda espacio vacío entre la imagen y el título. Un fondo del color de la tarjeta (`.card__body::before`) tapa el borde inferior de la imagen, que en muchos Android se veía como una línea clara.
- «Småjobber» (`card--wide`) mantiene su formato propio: fondo verde claro, imagen redondeada a la izquierda en computadora y debajo del texto en celular. El encuadre (`object-position: 50% 20%`, y `50% 12%` en celular) deja a los dos siempre a la vista.
- Colores: verde bosque (`card--scene`) o el verde oscuro de «Maling» (`card--scene card--deep`, hoy en «Hagearbeid»).
- Para agregar video a otra tarjeta: poner la ilustración (1536×1010) y un `<video class="card__video" data-card-video …>` como en «Møbelmontering»; el script se encarga del resto.

## Sección «Mer tid til livet»

- `assets/img/life-room-1280.webp` y `-1860.webp`: la ilustración completa (escritorio).
- `assets/img/life-room-tall-720.webp` y `-1060.webp`: recorte con los dos personajes, para móviles y tablets en vertical.

## Formulario (Google Apps Script)

Las consultas llegan a husivono@gmail.com a través de un pequeño script de Google que corre en esa misma cuenta: gratis, sin servicios externos y con las fotos adjuntas. El código está en [`formulario-google/Codigo.gs`](formulario-google/Codigo.gs).

**Instalación (una sola vez, unos 5 minutos):**

1. Entrar a [script.google.com](https://script.google.com) con la cuenta **husivono@gmail.com** y pulsar **Nuevo proyecto**.
2. Borrar lo que hay en el editor, pegar todo el contenido de `formulario-google/Codigo.gs` y guardar (ícono de disco).
3. Arriba, elegir la función **probar** y pulsar **Ejecutar**. Google pide permisos: **Revisar permisos** → elegir la cuenta → **Configuración avanzada** → **Ir a … (no seguro)** → **Permitir**. El aviso aparece porque el script es de ustedes y Google no lo revisó; es normal. Debería llegar un email de prueba a husivono@gmail.com.
4. **Implementar** → **Nueva implementación** → tipo **Aplicación web**. *Ejecutar como:* **Yo**. *Quién tiene acceso:* **Cualquier usuario**. Pulsar **Implementar** y copiar la **URL de la aplicación web** (termina en `/exec`).
5. Poner esa URL en `CONFIG.form.endpoint` dentro de `index.html` (o mandármela y la pongo yo).

**Estado:** instalado y conectado (diciembre de 2026). La URL ya está en `CONFIG.form.endpoint` y se probó con una consulta real con foto.

**Cómo funciona:**

- La página manda la consulta y solo muestra «Takk! Forespørselen er sendt.» cuando el script confirma que envió el email.
- Si el script no responde en 25 segundos (45 con fotos), el formulario no se queda colgado: muestra un aviso con el email ya redactado, el teléfono y el SMS como alternativa.
- Las fotos se achican en el teléfono del cliente (JPEG de hasta 1600 px, unos 300 kB cada una) para que el envío sea rápido. Si no pasan, la consulta llega igual sin fotos y se le pide al cliente que las mande por SMS o email.
- «Responder» en el email le escribe directo al cliente, si dejó su email.
- Mientras `form.endpoint` esté vacío no se envía nada: el visitante ve el aviso y el botón para mandar la consulta por email.
- Si cambian el código del script: **Implementar** → **Administrar implementaciones** → lápiz → *Versión:* **Nueva versión** → **Implementar**. La URL sigue siendo la misma.

## Vista previa en redes y favicon

- **Imagen para compartir** (WhatsApp, Facebook, X, etc.): `assets/img/og-husivo.jpg`, 1200×630. Título «Husivo — Mer tid til livet.» y descripción «Praktisk hjelp i Oslo og omegn. Få et gratis og uforpliktende tilbud.», en las etiquetas `og:*` y `twitter:*` del `<head>`, con URLs absolutas de https://husivo.pages.dev/.
- Para cambiar la imagen, conviene usar un **nombre de archivo nuevo** y actualizarlo en el `<head>`: Facebook y WhatsApp guardan en memoria las imágenes viejas.
- WhatsApp también guarda la vista previa de cada enlace ya compartido: para ver la nueva, probar en un chat donde no se haya mandado antes. En Facebook se puede forzar con su «Sharing Debugger».
- **Favicon:** `favicon.ico` (16, 32 y 48 px, en la raíz), `assets/icons/favicon-32.png` y `assets/icons/icon-192.png` / `icon-512.png` (Android, vía `site.webmanifest`), con las esquinas redondeadas y fondo transparente. `assets/icons/apple-touch-icon.png` (180 px, iPhone «Agregar a inicio») queda cuadrado a propósito: el iPhone le redondea las esquinas solo, y las partes transparentes las mostraría en negro.
- Si cambian el favicon, suban el número de `?v=2` en los enlaces del `<head>`, así los navegadores no siguen mostrando el viejo.

## Google (sitemap y robots)

- `robots.txt` deja que los buscadores lean toda la web, salvo este README y la carpeta del script del formulario, y les indica dónde está el sitemap.
- `sitemap.xml` lista la página (https://husivo.pages.dev/). Si hacen cambios grandes, actualizar la fecha de `<lastmod>`.
- Si compran un dominio propio, cambiar `husivo.pages.dev` también en estos dos archivos.
- Para aparecer antes en Google: darla de alta en [Google Search Console](https://search.google.com/search-console) como propiedad de **prefijo de URL** (`https://husivo.pages.dev/`), verificarla con la **etiqueta HTML** (me pasan la etiqueta y la agrego) y enviar `sitemap.xml` en **Sitemaps**.

## Publicar

La web está conectada a Cloudflare Pages: cada push a `main` se publica solo. Configuración recomendada: preset `None`, build command `exit 0`, output directory `/`.

## Pendiente antes del lanzamiento

- Revisar el texto de privacidad (es un borrador; ya dice que el formulario llega por su cuenta de Google).
- Si compran un dominio propio: buscar `husivo.pages.dev` en `index.html` (canonical, Open Graph y datos estructurados) y cambiarlo por el dominio nuevo.
- Considerar alojar las fuentes localmente (GDPR).
- Limpieza: activar solo con la aprobación de Arbeidstilsynet (Renholdsregisteret).
