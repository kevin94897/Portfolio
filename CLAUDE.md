# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Portfolio y blog de Kevin Gómez (https://kevin-gomez.dev). Astro 4 con `output: "hybrid"` desplegado en Cloudflare Workers. El README tiene el detalle de variables, formulario y blog.

## Comandos

```bash
npm run dev       # servidor de desarrollo
npm run build     # build de producción (genera dist/_worker.js)
npm run preview   # build + wrangler dev (Worker y D1 locales)
npm run deploy    # build + wrangler deploy
npm run cf-typegen  # regenera tipos de los bindings de wrangler
npx astro check   # typecheck
```

No hay tests ni linter configurados.

## Arquitectura

- **i18n:** español es el idioma por defecto sin prefijo (`/`); inglés vive en `/en/`. Las páginas de inglés están duplicadas en `src/pages/en/` y los textos en `src/i18n/translations.ts`. El blog es solo en español.
- **Home:** `HomePage.astro` es la página única (secciones y scripts) y la comparten `/` y `/en/`. `Layout.astro` concentra SEO, JSON-LD, analítica, GSAP y Lenis.
- **Proyectos:** los datos y casos de estudio están en `src/data/projects.ts`. Se renderizan con `ProjectCase.astro` vía `proyectos/[slug]` y `en/projects/[slug]`.
- **Blog:** colección de contenido en `src/content/blog/*.md`. El schema (categorías permitidas, `description` máx. 170, `imageAlt` obligatorio si hay `image`) está en `src/content/config.ts`.
- **API en el Worker:** `src/pages/api/contact.ts` valida Origin, rate limit (binding `CONTACT_LIMITER`), honeypot y tiempo de llenado. Guarda el lead en D1 (`LEADS_DB`) antes de llamar a Brevo. `leads.csv.ts` exporta los leads con Basic auth (`LEADS_PASSWORD`).
- **D1:** cambios de esquema van como archivo nuevo en `migrations/` y se aplican con `npx wrangler d1 migrations apply portfolio-leads --remote`.

## Publicación programada de posts

Un post con `pubDate` futuro o `draft: true` no aparece hasta que corra un build en o después de esa fecha. Tres piezas dependen entre sí:

- `getPosts()` en `src/lib/blog.ts` filtra los posts no publicados.
- `src/lib/remark-unpublished-links.mjs` convierte en texto plano los enlaces `/blog/<slug>` hacia posts ocultos. Replica a mano el filtro de `getPosts()`, así que si cambias uno, cambia el otro.
- `.github/workflows/scheduled-deploy.yml` corre a diario a las 06:00 de Lima y despliega solo si algún post tiene la fecha de hoy.

## Cabeceras y caché

`public/_headers` define las cabeceras de seguridad y el caché: assets con hash en `/_astro/*` y fuentes en `/fonts/*` son inmutables por un año, así que al cambiar una fuente hay que renombrar el archivo. `/rss.xml` lleva `noindex` a propósito, por Search Console.

## Notas

- Las fuentes e iconos (Inter y subset de Phosphor) están self-hosted en `public/fonts/`.
- Los secretos `BREVO_API_KEY` y `LEADS_PASSWORD` viven en el Worker, no en GitHub Actions. El workflow solo necesita `CLOUDFLARE_API_TOKEN` y `CLOUDFLARE_ACCOUNT_ID`.
- `.env` es solo para local y no se versiona.
