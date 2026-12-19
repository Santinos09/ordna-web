# Ordna – hjemmetjenester i Oslo

Primera versión de la web (nombre provisional **Ordna**). Página estática: `index.html` contiene todo el HTML, CSS y JavaScript; las imágenes están en `assets/img/`.

## Ver en local

Abrí `index.html` en el navegador, o mejor con un servidor simple:

```bash
python3 -m http.server 8000
```

y entrá a `http://localhost:8000`. Las animaciones (GSAP, ScrollTrigger, Lenis) y las fuentes se cargan desde CDN; sin conexión la página funciona igual, sin animaciones.

## Qué editar

Todo lo configurable está en el bloque `CONFIG` al inicio del último `<script>` de `index.html`:

| Campo | Para qué |
| --- | --- |
| `brand` | Nombre de la marca (también buscar «Ordna» en `<head>`: title, meta, JSON-LD) |
| `contact.phone` / `phoneDisplay` / `email` | Teléfono y email (hoy son de relleno) |
| `form.endpoint` | URL que recibe el formulario (p. ej. Formspree). Vacío = no se envía nada y se ofrece un email ya redactado |
| `features.cleaning` | `'soon'` (Kommer snart), `'active'` o `'hidden'` para Rengjøring y Flyttevask |
| `founders` | Nombres de los fundadores |
| `company.orgNumber` | Número de organización (aparece en el pie si se completa) |
| `coverage.zones` | Zonas y rangos de códigos postales |

Textos: el noruego está directamente en el HTML (`data-i18n="clave"`); el inglés está en `I18N.en` dentro del script, con las mismas claves.

Fotos de los fundadores: reemplazar los marcos «Bilde kommer» en la sección `#om-oss`.

## Publicar con GitHub Pages

Settings → Pages → *Deploy from a branch* → `main` / `(root)`. Las rutas de imágenes son relativas, así que funciona tal cual.

## Pendiente antes del lanzamiento

- Teléfono, email, nombres y fotos reales.
- Endpoint del formulario.
- Revisar el texto de privacidad (es un borrador).
- Cambiar las URLs de Open Graph a absolutas con el dominio definitivo.
- Considerar alojar las fuentes localmente (GDPR).
- Limpieza: activar solo con la aprobación de Arbeidstilsynet (Renholdsregisteret).
