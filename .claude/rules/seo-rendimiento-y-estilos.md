---
paths:
  - "src/layouts/**"
  - "src/components/**"
  - "src/styles/**"
  - "public/**"
  - "astro.config.mjs"
  - "tailwind.config.mjs"
---

# SEO, rendimiento y estilos

- El proyecto cuida Core Web Vitals y Search Console. Los cambios de `<head>`, JSON-LD y metadatos se hacen en `Layout.astro`, no en cada página.
- Todo el CSS se incluye en línea en el HTML (`inlineStylesheets: 'always'`). No añadas hojas de estilo externas bloqueantes.
- Las fuentes (Inter y un subset de Phosphor) están self-hosted en `public/fonts/`. No cargues fuentes desde Google Fonts. Si cambias una fuente, renombra el archivo, porque se sirve como inmutable por un año.
- `public/_headers` controla el caché y las cabeceras de seguridad. Los assets con hash de `/_astro/*` son inmutables. `/rss.xml` lleva `noindex` a propósito.
- Los colores y el tema salen de `tailwind.config.mjs` y de las variables CSS de `src/styles/global.css`. Usa esos tokens en vez de valores sueltos. El color de acento es el lima `#b4df00`.
- Las imágenes van en `src/assets/` para que Astro las optimice. Usa `public/` solo para archivos que deben tener URL fija, como `og-image.jpg`, iconos y PDFs.
- Las animaciones usan GSAP y Lenis. Evita añadir otra librería de animación o de scroll.
