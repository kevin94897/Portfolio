---
paths:
  - "src/lib/analytics.ts"
  - "src/lib/consent.ts"
  - "src/layouts/Layout.astro"
---

# Analítica y consentimiento

- GA4 y Microsoft Clarity funcionan con Consent Mode v2. El consentimiento de analítica es denegado por defecto hasta que el visitante acepta.
- `CONSENT_KEY` en `src/lib/consent.ts` y el script inline de `Layout.astro` leen la misma clave de `localStorage`. Si cambias una, cambia la otra.
- Si cambias la forma del objeto guardado, sube `VERSION` en `consent.ts` para invalidar las elecciones antiguas.
- No cargues ningún script de seguimiento nuevo fuera del flujo de consentimiento.
- Los IDs de GA4 y Clarity se pueden sobrescribir con `PUBLIC_GA_ID` y `PUBLIC_CLARITY_ID`. No los cambies en el código sin que lo pidan.
