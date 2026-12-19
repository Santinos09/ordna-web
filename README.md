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
| `form.endpoint` | URL que recibe el formulario. Hoy: FormSubmit hacia husivono@gmail.com. Vacío = no se envía nada y se ofrece un email ya redactado |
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

## Sección «Mer tid til livet»

- `assets/img/life-room-1280.webp` y `-1860.webp`: la ilustración completa (escritorio).
- `assets/img/life-room-tall-720.webp` y `-1060.webp`: recorte con los dos personajes, para móviles y tablets en vertical.

## Formulario (FormSubmit)

- Las consultas llegan a husivono@gmail.com a través de [FormSubmit](https://formsubmit.co), sin cuenta ni servidor propio.
- **Activación (una sola vez):** con la web ya publicada, enviar una consulta de prueba desde el formulario. FormSubmit manda a husivono@gmail.com un email con el botón «Activate Form»; hasta hacer clic ahí no llega ninguna consulta y el visitante ve un aviso con el email como alternativa.
- Opcional: FormSubmit ofrece un alias aleatorio para no mostrar el email en el código; si lo usan, reemplazar la dirección en `form.endpoint` por ese alias.
- Las fotos adjuntas se intentan enviar con la consulta; si el servicio las rechaza, la consulta llega igual sin fotos y se le pide al cliente que las mande por SMS o email.

## Publicar

La web está conectada a Cloudflare Pages: cada push a `main` se publica solo. Configuración recomendada: preset `None`, build command `exit 0`, output directory `/`.

## Pendiente antes del lanzamiento

- Activar FormSubmit (ver arriba) y probar que llegan las consultas, también con fotos.
- Revisar el texto de privacidad (es un borrador; ya menciona que el formulario pasa por FormSubmit).
- Cambiar las URLs de Open Graph a absolutas con el dominio definitivo.
- Considerar alojar las fuentes localmente (GDPR).
- Limpieza: activar solo con la aprobación de Arbeidstilsynet (Renholdsregisteret).
