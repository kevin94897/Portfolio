---
title: "Hiciste tu web con IA: cómo publicarla y que aparezca en Google"
description: "Guía para subir a internet una web creada con IA (Lovable, Bolt, v0, ChatGPT) con dominio propio, y los pasos SEO para que Google la encuentre y la posicione."
pubDate: 2026-11-27
updatedDate: 2026-12-12
category: "SEO"
tags: ["web hecha con ia", "publicar página web", "vibe coding", "seo", "google search console"]
---

Le pediste a una IA que te haga la web de tu negocio y quedó bonita. El problema llega después: **¿cómo la subo a internet? ¿Por qué no aparece en Google aunque ya está publicada?** Es la consulta que más me llega desde que herramientas como Lovable, Bolt, v0 o el propio ChatGPT permiten crear una web en una tarde.

La buena noticia es que no tienes que rehacer nada. La mala, que **publicar una web y que Google la muestre son dos cosas distintas**. En esta guía te explico las dos: cómo ponerla en línea con tu propio dominio y qué le falta para que la gente te encuentre cuando busca lo que ofreces.

## Paso 1: saca tu web del "modo prueba"

Casi todas las herramientas de IA te dan un enlace para ver tu web, algo como `mi-proyecto.lovable.app` o `mi-proyecto.vercel.app`. Sirve para mostrarla a un amigo, pero no para un negocio:

- **No transmite confianza.** Un cliente desconfía de una dirección que no es tuya.
- **No es tuyo.** Si cambias de herramienta o la plataforma cambia sus condiciones, pierdes la dirección y todo lo que hayas posicionado con ella.
- **Google lo trata como un subdominio más** dentro de miles de proyectos de prueba.

Lo primero es comprar un **dominio propio** (`tunegocio.com` o `tunegocio.pe`) y conectarlo. Cuesta entre 10 y 50 dólares al año según la extensión, y es la inversión más barata y duradera de todo el proyecto.

## Paso 2: elige dónde alojarla

Si tu web es solo código (HTML, React, Next.js, Astro), no necesitas un hosting tradicional. Estas plataformas la publican gratis o casi gratis para una web de negocio pequeña:

| Plataforma | Ideal para | Plan gratuito |
| --- | --- | --- |
| **Vercel** | Proyectos en Next.js o React | Sí, para uso personal |
| **Netlify** | Webs estáticas y formularios simples | Sí |
| **Cloudflare Pages** | Webs rápidas con tráfico global | Sí, muy generoso |

El flujo habitual es: exportas el código de la herramienta de IA a **GitHub**, conectas el repositorio a la plataforma y, desde ahí, cada cambio que subas se publica solo. Luego apuntas tu dominio a la plataforma desde el panel donde lo compraste, y el certificado de seguridad (el candado HTTPS) se activa automáticamente.

Un detalle que suele olvidarse: **revisa que no hayas subido claves privadas** al repositorio. Las herramientas de IA a veces dejan la clave de la base de datos o de la API de pagos escrita en el código. Si el repositorio es público, cualquiera puede verla. Lo explico con más detalle en [lo que nadie te dice del vibe coding](/blog/crear-pagina-web-con-inteligencia-artificial/).

## Paso 3: entiende por qué Google todavía no te ve

Aquí está la parte que más sorprende. Tu web ya se ve en el navegador, pero no aparece en Google. Las causas más comunes en webs hechas con IA son estas:

### Tu web se "arma" en el navegador

Muchas herramientas generan lo que se llama una **SPA** (aplicación de una sola página): el servidor envía una página casi vacía y el contenido se dibuja después con JavaScript. Para ti se ve igual, pero Google recibe primero ese esqueleto vacío. Puede procesar el JavaScript más tarde, pero tarda más, y otros buscadores y los asistentes de IA a veces no lo hacen.

La solución es que la web entregue el contenido ya armado desde el servidor (lo que se llama **renderizado en servidor** o **generación estática**). Frameworks como Next.js o Astro lo hacen de forma nativa. A veces basta con un ajuste; otras, conviene migrar el proyecto.

### Todas las páginas tienen el mismo título

Abre tu web y mira el nombre de la pestaña del navegador. Si dice "Vite + React", "My App" o lo mismo en todas las páginas, Google no sabe de qué trata cada una. Cada página necesita su propio **título** y **descripción**, pensados para lo que tu cliente escribe en el buscador: "pastelería en Miraflores", no "Inicio".

### Faltan el mapa del sitio y el archivo robots

El **sitemap** es una lista de tus páginas para que Google las encuentre todas. El **robots.txt** le dice qué puede revisar. Las herramientas de IA rara vez los crean, y sin ellos Google descubre tu web más lento o de forma incompleta. En [bots de IA y robots.txt](/blog/bots-de-ia-robots-txt/) te explico también cómo dejar que ChatGPT o Gemini lean tu web, si te interesa aparecer en sus respuestas.

### La web es lenta en el celular

Las webs generadas con IA suelen cargar imágenes enormes, fuentes de más y librerías que no usan. Google mide esa velocidad y la tiene en cuenta. Prueba tu web en [PageSpeed Insights](https://pagespeed.web.dev/) y, si sale en rojo, revisa mi guía de [Core Web Vitals](/blog/velocidad-web-core-web-vitals/).

## Paso 4: avísale a Google que existes

Una vez que la web está en tu dominio y corregida, no esperes a que Google la encuentre solo:

1. **Crea una cuenta en Google Search Console** y verifica tu dominio. Es gratis.
2. **Envía tu sitemap** (normalmente `tudominio.com/sitemap.xml`).
3. **Solicita la indexación** de tu página principal con la herramienta "Inspección de URLs".
4. **Instala Google Analytics** para saber cuántas personas llegan y desde dónde.

En unos días Search Console te mostrará qué páginas ya están en Google, qué búsquedas te muestran y si hay errores. Es tu mejor fuente de información, y casi nadie la usa.

## Paso 5: dale a Google razones para mostrarte

Estar indexado no es lo mismo que estar posicionado. Para aparecer en las primeras posiciones, Google necesita entender **qué ofreces, dónde y por qué eres confiable**:

- **Textos propios y específicos.** El texto genérico que escribió la IA ("Somos una empresa líder comprometida con la excelencia") no ayuda. Explica tus servicios, precios de referencia, zona de atención y cómo trabajas.
- **Una página por servicio.** Si haces tortas, bocaditos y catering, cada uno merece su página. Así puedes aparecer en tres búsquedas distintas.
- **Perfil de Google Business.** Si atiendes en una ciudad, es lo que te hace aparecer en el mapa. Te cuento cómo en [SEO para empresas en Lima](/blog/seo-para-empresas-en-lima/).
- **Enlaces y menciones.** Tu web enlazada desde tus redes, directorios del sector y otros sitios le indica a Google que existes de verdad.

## Checklist rápido antes de publicar tu web hecha con IA

- [ ] Dominio propio conectado y con HTTPS
- [ ] Sin claves privadas en el código ni en el repositorio
- [ ] El contenido aparece en el código fuente de la página (clic derecho → "Ver código fuente")
- [ ] Título y descripción únicos en cada página
- [ ] `sitemap.xml` y `robots.txt` publicados
- [ ] PageSpeed en verde o amarillo en celular
- [ ] Google Search Console configurado y sitemap enviado
- [ ] Google Analytics instalado
- [ ] Formulario de contacto o WhatsApp probados de punta a punta

## ¿Quieres que te ayude a publicarla?

Si ya hiciste tu web con IA y quieres que salga bien desde el primer día, te ayudo a **publicarla en la nube con tu dominio y a dejarla lista para posicionar en Google**: reviso la seguridad, la velocidad y el SEO técnico, corrijo lo necesario sin rehacer tu trabajo y te dejo Search Console y Analytics funcionando.

[Agenda una llamada gratuita](https://calendly.com/kevin94897/llamada-con-kevin-gomez) y vemos juntos tu proyecto.

## Preguntas frecuentes

### ¿Dónde publico la app que hice con ChatGPT o Lovable para que funcione en internet?

Si la herramienta te deja exportar el código, súbelo a GitHub y conéctalo a Vercel, Netlify o Cloudflare Pages: las tres publican webs y apps pequeñas gratis o casi gratis. Lovable, Bolt y v0 también tienen un botón para publicar en su propio subdominio, que sirve para probar, pero para un negocio conviene conectar tu dominio propio. Si la app usa base de datos o inicio de sesión, revisa antes que las claves no queden expuestas en el código.

### Hice una aplicación con IA y no sé programar, ¿cómo la pongo en línea con mi dominio?

Compra el dominio (por ejemplo en Cloudflare, Namecheap o Punto.pe para `.pe`), publica la app en Vercel, Netlify o Cloudflare Pages y, en el panel de la plataforma, agrega tu dominio. La plataforma te indica qué registros DNS copiar en el panel donde compraste el dominio; en unas horas la app responde en tu dirección con HTTPS. No necesitas programar, pero sí revisar que todo funcione después: formularios, pagos y que Google pueda leer el contenido.

### ¿Cuánto cuesta publicar una web hecha con IA?

El hosting puede ser gratis en plataformas como Vercel, Netlify o Cloudflare Pages para una web de negocio pequeña. El gasto fijo principal es el dominio, entre 10 y 50 dólares al año. Si necesitas ayuda para revisar y optimizar la web, ese trabajo se cotiza aparte según lo que haya que corregir.

### ¿Cuánto tarda Google en mostrar mi web?

Después de enviar el sitemap en Search Console, Google suele indexar las páginas en unos días. Aparecer en buenas posiciones para búsquedas competidas toma semanas o meses, según la calidad del contenido y la competencia.

### ¿Google penaliza las webs creadas con inteligencia artificial?

No. Google no penaliza la herramienta con la que se hizo la web, sino el contenido pobre, las páginas lentas y la mala experiencia. Una web hecha con IA y bien optimizada puede posicionar igual que cualquier otra.

### ¿Puedo seguir editando mi web con IA después de publicarla?

Sí. Si la conectas a GitHub y a una plataforma como Vercel o Cloudflare Pages, cada cambio que hagas con la herramienta de IA se publica automáticamente. Solo conviene revisar que los cambios no rompan los títulos, el sitemap o la velocidad.
