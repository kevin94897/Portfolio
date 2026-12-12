---
paths:
  - "src/pages/api/**"
  - "migrations/**"
  - "wrangler.jsonc"
---

# Formulario de contacto, D1 y secretos

- El formulario de `src/pages/api/contact.ts` aplica en orden: validación de Origin, rate limit por IP (`CONTACT_LIMITER`), honeypot y tiempo mínimo de llenado. No quites ni reordenes esas defensas.
- El lead se guarda en D1 (`LEADS_DB`) antes de llamar a Brevo. Brevo puede fallar sin perder el lead, y el resultado queda en `notify_status` y `list_status`. Mantén ese orden.
- Los endpoints dinámicos deben llevar `export const prerender = false`, porque el sitio es `hybrid`.
- Los secretos `BREVO_API_KEY` y `LEADS_PASSWORD` viven en el Worker. Nunca los pongas en `wrangler.jsonc`, en el código ni en GitHub Actions.
- Un cambio de esquema es un archivo nuevo en `migrations/`. No edites migraciones ya aplicadas. Se aplican con `npx wrangler d1 migrations apply portfolio-leads --remote`.
- Tras cambiar bindings en `wrangler.jsonc`, ejecuta `npm run cf-typegen`.
- Si añades un dominio nuevo al sitio, agrégalo a `ALLOWED_HOSTS` en `contact.ts`.
- `/api/leads.csv` expone datos personales. Debe seguir protegido con Basic auth.
