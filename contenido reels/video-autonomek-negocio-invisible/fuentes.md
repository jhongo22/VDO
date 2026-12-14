# Fuentes verificadas · Por qué la web de tu negocio no aparece en Google ni en ChatGPT

Cada dato y mecanismo explicado en el vídeo está respaldado por documentación oficial o especificaciones verificadas de Autonomek:

1. **Cómo funciona Google Search (rastreo, indexación y publicación / ranking):**
   - Google Search Central — *In-Depth Guide to How Google Search Works*:
     https://developers.google.com/search/docs/fundamentals/how-search-works
2. **Core Web Vitals y experiencia de página (impacto de la velocidad de carga en posicionamiento y retención):**
   - Google Search Central — *Understanding Core Web Vitals and Google search results*:
     https://developers.google.com/search/docs/appearance/core-web-vitals
   - web.dev (Google) — *Why speed matters*:
     https://web.dev/learn/performance/why-speed-matters
3. **Bloqueos de indexación y rastreo (`noindex`, `robots.txt` y renderizado JavaScript):**
   - Google Search Central — *Block Search indexing with `noindex`*:
     https://developers.google.com/search/docs/crawling-indexing/block-indexing
   - Google Search Central — *Introduction to `robots.txt`*:
     https://developers.google.com/search/docs/crawling-indexing/robots/intro
   - Google Search Central — *Understand the JavaScript SEO basics*:
     https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
   - Search Console Help — *Why is my page missing from Google Search?* (incluye operador `site:`):
     https://support.google.com/webmasters/answer/7474347
4. **Datos estructurados (`Schema.org` JSON-LD) para identificar negocio, servicios y ubicación:**
   - Google Search Central — *Introduction to structured data markup in Google Search*:
     https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
5. **Visibilidad e indexación en ChatGPT Search (`OAI-SearchBot`) y protocolo `/llms.txt`:**
   - OpenAI Platform Docs — *Overview of OpenAI crawlers (`OAI-SearchBot`)*:
     https://developers.openai.com/api/docs/bots
   - Especificación `/llms.txt`:
     https://llmstxt.org/
6. **Arquitectura y métricas de Autonomek (0.6 s LCP, 98–100/100 Core Web Vitals, SEO + GEO con Schema.org + `/llms.txt`, embudos a WhatsApp):**
   - Repositorio local Autonomek: `src/app/(main)/servicios/paginas-web-alto-rendimiento/paginas-web-client.tsx` y `src/data/blog.ts` (`por-que-wordpress-lento-migrar-nextjs-0-6s` y `como-aparecer-en-chatgpt-google-ai-optimizacion-geo-empresas`).
