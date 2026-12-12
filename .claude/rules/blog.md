---
paths:
  - "src/content/blog/**"
  - "src/content/config.ts"
  - "src/lib/blog.ts"
  - "src/lib/remark-unpublished-links.mjs"
  - "src/pages/blog/**"
---

# Blog

- Los posts van en español, en `src/content/blog/<slug>.md`. El nombre del archivo es el slug de la URL.
- El frontmatter debe cumplir el schema de `src/content/config.ts`. La `description` tiene máximo 170 caracteres y la `category` solo puede ser un valor del enum.
- Si el post lleva `image`, `imageAlt` es obligatorio. La portada se exporta a 1200×630 y vive en `src/assets/blog/`.
- Solo un post puede tener `featured: true`.
- Un `pubDate` futuro o `draft: true` oculta el post hasta que corra un build en esa fecha o después. Para publicar un post programado, el workflow diario debe desplegar `main`.
- Los enlaces internos a otros posts usan `/blog/<slug>/`. Si el destino aún no está publicado, el plugin remark los deja como texto plano, así que no los quites a mano.
- Si cambias el filtro de publicación en `getPosts()`, cambia también `remark-unpublished-links.mjs`. Replica esa lógica a mano.
- Si añades una categoría al enum, revisa dónde se listan o agrupan las categorías en `src/pages/blog/`.
