# Contexto oficial · Autonomek (qué hacemos y qué ofrecemos)

Fuente de verdad comercial, técnica y narrativa para crear vídeos explicativos, Reels, TikToks y Shorts de **Autonomek**.
Sincronizado con `public/llms-full.txt`, `public/llms.txt` y las páginas oficiales de `autonomek.com`.

> **Regla de rigor:** cuando el vídeo sea sobre Autonomek o sus soluciones, usa **exclusivamente** las capacidades, métricas, casos reales y datos de contacto de este documento (y cita `https://autonomek.com` / `public/llms-full.txt` en `fuentes.md`). No inventes cifras, precios cerrados ni funciones que no estén aquí.

---

## 1 · Quiénes somos y qué hacemos

- **Marca:** **Autonomek** (*Autonomek Web & AI*)
- **Qué somos:** firma B2B de ingeniería de software, agentes de Inteligencia Artificial, automatización de procesos y desarrollo web de alto rendimiento.
- **Sede:** Medellín, Colombia.
- **Mercados activos:** Colombia, México, España, Estados Unidos y operaciones remotas B2B globales (atención y web bilingüe **ES / EN**).
- **Propuesta de valor en una frase:** transformamos canales con fricción (WhatsApp, web, Excel, CRM, ERP y facturación) en **sistemas autónomos que atraen clientes, atienden 24/7 y operan sin trabajo manual repetitivo**.
- **Posicionamiento clave (lo que NO somos):**
  - No vendemos plantillas WordPress lentas ni chatbots genéricos de botones.
  - No somos un SaaS que te alquila el sistema cobrando mensualidades por cada usuario.
  - No hay intermediarios comerciales prometiendo imposibles: **hablas directo con ingenieros de software e IA**.

---

## 2 · Los 4 pilares de servicio (qué ofrecemos)

### Pilar 1 · Agentes de IA en WhatsApp 24/7
- **Ruta:** `/servicios/agentes-inteligencia-artificial` (`/en/services/ai-agents`)
- **Qué resuelve:** pérdida de clientes por responder tarde en WhatsApp, no atender de noche o fines de semana, y cuellos de botella en agendamiento y recepción.
- **Cómo funciona por dentro:**
  - Conectado sobre la **API oficial de Meta WhatsApp Business Cloud** (sin riesgo de bloqueos de línea), Instagram, Facebook y chat web.
  - **Arquitectura RAG (Retrieval-Augmented Generation)** sobre PostgreSQL `pgvector` / Supabase Vector anclada al catálogo, tarifas y protocolos reales del cliente → **0 % precios inventados ni alucinaciones**.
  - **Multimodal real:** lee texto, **transcribe notas de voz** y **valida comprobantes bancarios / transferencias por visión computacional (OCR / OpenAI Vision)**.
  - **Agenda en tiempo real** de forma bidireccional en Google Calendar, Outlook o CRM (reservas, confirmaciones, cancelaciones y recordatorios).
  - **Memoria conversacional** (Redis / resumen de historial) y **escalamiento transparente a humano** vía Chatwoot o alerta inmediata por WhatsApp con el resumen del cliente.
- **Impacto verificado:** primera respuesta en **< 1,2 segundos** (1,1 s promedio) 24/7; hasta **+60 %** en conversión de lead a cita agendada.
- **Tiempo típico de despliegue:** 2 – 3 semanas.

### Pilar 2 · Sitios Web de Alto Rendimiento (Next.js + SEO y GEO)
- **Ruta:** `/servicios/paginas-web-alto-rendimiento` (`/en/services/high-performance-websites`)
- **Qué resuelve:** páginas lentas (4+ segundos en WordPress con plugins pesados), sin autoridad visual, invisibles en Google y fuera de las recomendaciones de ChatGPT o Perplexity.
- **Cómo funciona por dentro:**
  - Código a medida con **Next.js App Router, React, TypeScript y Tailwind CSS**, desplegado en CDN global (Edge).
  - Optimización estricta de Core Web Vitals: carga ultrarrápida en **0,6 s** (`LCP < 0,8 s`, `CLS 0.00`).
  - **Ingeniería SEO + AEO + GEO:** arquitectura semántica, grafos `Schema.org` JSON-LD (`Organization`, `Service`, `OfferCatalog`, `FAQPage`, `TechArticle`), rutas bilingües con `hreflang` recíproco y archivos nativos `llms.txt` / `llms-full.txt` para aparecer citado en **Google, Google AI Overviews, ChatGPT y Perplexity**.
  - Embudos de conversión directa a WhatsApp (sin formularios eternos ni fricción).
- **Impacto verificado:** carga en **0,6 s** y arquitectura SEO técnica **98/100**.
- **Tiempo típico de despliegue:** 2 – 4 semanas.

### Pilar 3 · Automatización de Procesos e Integraciones (n8n + APIs + ERP)
- **Ruta:** `/servicios/automatizacion-de-procesos` (`/en/services/process-automation`)
- **Qué resuelve:** equipos que pierden horas cada día copiando y pegando datos a mano entre WhatsApp, Excel, formularios, CRM y contabilidad/facturación, generando errores humanos y retrasos.
- **Cómo funciona por dentro:**
  - Orquestación de alta disponibilidad con **n8n**, webhooks, APIs REST y pipelines transaccionales sobre bases de datos SQL/NoSQL.
  - Integración nativa con **WhatsApp Cloud API, HubSpot, Salesforce, Stripe, Google Workspace (Sheets, Drive, Gmail, Calendar), Telegram, Chatwoot** y software contable/ERP (**Alegra, Siigo, QuickBooks, Xero, facturación electrónica DIAN / SAT / FacturaE**).
  - Generación y envío automático de cotizaciones PDF, contratos legales, recordatorios de cobro, conciliación de pagos y sincronización de inventarios.
- **Impacto verificado:** ahorro promedio de **+25 horas/semana** por equipo operativo y eliminación de errores por digitación manual.
- **Tiempo típico de despliegue:** 1 – 3 semanas.

### Pilar 4 · Software y Plataformas a Medida
- **Ruta:** `/servicios/software-a-medida` (`/en/services/custom-software`)
- **Qué resuelve:** empresas operando sobre hojas de Excel frágiles (fórmulas rotas, versiones duplicadas, cero trazabilidad) o pagando rentas crecientes en licencias SaaS por empleado (`$45–$80 USD/mes` por usuario).
- **Cómo funciona por dentro:**
  - Aplicaciones web full-stack propias (Next.js, Node.js, PostgreSQL, Supabase): CRMs internos, portales de clientes, motores de reservas en vivo, control de inventario y tableros ejecutivos de BI.
  - Control de accesos por roles, métricas en tiempo real, alertas automáticas (WhatsApp/email) y generación de **reportes ejecutivos en PDF en 1 clic**.
- **Impacto verificado:** **100 % propiedad del código fuente y base de datos**, **$0 en licencias mensuales por usuario**, punto de equilibrio típico frente a SaaS por asiento en **10 a 14 meses** (equipos de 20+ personas) y ahorro de hasta **20 h/semana** al reemplazar Excel manual.
- **Tiempo típico de despliegue:** entregas incrementales por sprints quincenales.

---

## 3 · Métricas verificadas (lista blanca para guiones y `fuentes.md`)

Usa estas cifras exactas cuando redactes guiones de Autonomek:

| Dato | Valor verificado | Contexto |
|---|---|---|
| Velocidad de respuesta Agente IA | **< 1,2 s** (1,1 s promedio) | Atención 24/7 en WhatsApp Cloud API |
| Conversión lead a cita | **Hasta +60 %** | Con Agente IA 24/7 y agendamiento directo |
| Carga web Next.js | **0,6 s** (`LCP < 0,8 s`, `CLS 0.00`) | Frente a 4+ s típicos en WordPress cargado |
| Ahorro operativo automatización | **+25 horas/semana** | Por equipo al conectar WhatsApp, CRM y facturación |
| Ahorro al migrar de Excel a plataforma propia | **Hasta 20 horas/semana** | Centralizando datos y reportes PDF en 1 clic |
| Costo de licencias por usuario | **$0 / mes** | Software a medida 100 % propiedad del cliente |
| Costo típico SaaS por usuario (comparativa) | **$45 – $80 USD / usuario / mes** | Base del cálculo ROI (equilibrio en 10–14 meses) |
| Propiedad intelectual | **100 % del cliente** | Código fuente y base de datos transferidos |
| Casos en producción | **15+ sistemas reales** | Documentados en `/proyectos` |
| Garantía técnica post-lanzamiento | **30 días SLA** | Soporte directo de ingeniería incluido |
| Despliegue típico | **1–4 semanas** | 1–3 sem automatización · 2–3 sem agentes · 2–4 sem web |

---

## 4 · Industrias y 15 casos reales en producción (para historias y ejemplos visuales)

Cuando un vídeo necesite mostrar casos concretos de lo que construimos (siempre respetando anonimato de clientes):

1. **Salud y Clínicas:**
   - *Recepción clínica omnicanal IA 24/7:* WhatsApp + Instagram + Facebook + Chatwoot + RAG + memoria Redis; entiende notas de voz, valida anticipos por transferencia, nutre el CRM y escala consultas clínicas a médicos.
   - *Portal médico con voz y texto IA (ElevenLabs):* web con SEO local + asistente de orientación por voz y texto 24/7.
   - *Plataforma de alquiler de equipos biomédicos (ultrasonido):* stock en vivo, calendario interactivo, alertas WhatsApp/email y sync automático.
2. **Restaurantes y Comidas Rápidas:**
   - *Agente multimodal de pedidos y pagos:* WhatsApp Cloud API + catálogo SQL + comprensión de audios y modismos locales + cálculo de combos/domicilio + OCR de comprobantes bancarios + botones interactivos de Aceptar/Rechazar en Telegram para cocina.
   - *Menú digital multisede (5 sedes):* carga sub-segundo y enrutamiento estructurado del pedido al WhatsApp de cada sede.
3. **Turismo y Hospitalidad:**
   - *Motores de reservas directas sin comisiones:* Next.js + Supabase con sincronización bidireccional en tiempo real con Airbnb, Booking y VRBO para evitar dobles reservas + SEO local.
4. **Comercio, Retail y B2B:**
   - *Tienda online propia de moda urbana:* catálogo, carrito, pagos e inventario propio sin comisiones por transacción.
   - *Portal mayorista B2B de hardware GPS 4G:* catálogo técnico, escalas de precios mayoristas y cotizador por volumen.
   - *Motor de prospección B2B autónomo:* extracción (Apify + Firecrawl) + calificación IA (OpenAI) + 3 variantes de contacto personalizado (email/Instagram) + seguimientos automáticos a 7 días en n8n.
5. **Operaciones, Legal y Gobierno de IA:**
   - *Centro de mando y telemetría de agentes IA:* dashboard en vivo con conversaciones, latencia, tasa de escalación, análisis de sentimiento y editor de personalidad sin código.
   - *Base de conocimiento RAG empresarial en tiempo real:* observa carpetas de Google Drive, fragmenta con trazabilidad, vectoriza en `pgvector` y actualiza al agente al instante.
   - *Redacción y despacho automático de contratos legales:* n8n genera el contrato en segundos, adjunta políticas, envía por Gmail + WhatsApp y audita en Google Sheets.
   - *Infraestructura de respaldo redundante n8n:* backups automáticos con marca de tiempo de múltiples instancias hacia Google Drive.

---

## 5 · Metodología de trabajo y garantías

### Cómo trabajamos (4 pasos)
1. **Diagnóstico inicial gratis:** revisamos cómo opera el negocio hoy, detectamos el cuello de botella de mayor retorno (captar clientes, responder WhatsApp o eliminar caos operativo) y definimos el camino.
2. **Propuesta clara y precio fijo:** alcance técnico cerrado, pantallas/arquitectura definidas, cronograma real y presupuesto fijo sin sorpresas.
3. **Desarrollo ágil por etapas:** entregas funcionales cada semana o sprint quincenal en entorno de pruebas para validar avances reales antes de salir a producción.
4. **Puesta en marcha y respaldo:** despliegue seguro, capacitación al equipo, garantía técnica de **30 días SLA** y soporte directo por WhatsApp.

### Seguridad, privacidad y garantías legales
- **100 % propiedad del código y datos** para el cliente (cero *vendor lock-in*).
- **NDA (Acuerdo de Confidencialidad)** mutuo disponible antes de iniciar.
- **Cifrado AES-256** en reposo y **TLS 1.3** en tránsito.
- **Cero entrenamiento de modelos públicos de IA** con datos confidenciales del cliente.
- Cumplimiento de **Ley 1581 de 2012 (Habeas Data Colombia)** y **RGPD europeo**.
- Integraciones sobre **API oficial de Meta WhatsApp Business Cloud**.

---

## 6 · Stack tecnológico real (para visuales técnicos honestos)

- **Web & Plataformas:** Next.js (App Router), React, TypeScript, Tailwind CSS, Node.js, PostgreSQL, Supabase (`pgvector`).
- **Inteligencia Artificial:** OpenAI (GPT, Vision OCR, Embeddings), arquitectura RAG vectorial, memoria conversacional (Redis), voz con ElevenLabs.
- **Automatización & Scraping:** n8n, webhooks, APIs REST, Apify, Firecrawl.
- **Canales y Ecosistema Empresarial:** Meta WhatsApp Cloud API, Chatwoot, Google Calendar / Workspace, Telegram, HubSpot, Salesforce, Stripe, Alegra, Siigo, DIAN / SAT / FacturaE.
- **Despliegue y Telemetría:** Vercel Edge CDN, servidores cloud dedicados, Google Analytics 4, Search Console.

---

## 7 · Guías de contenido y ángulos para Reels / Vídeos Explicativos

### Mapa rápido: Problema → Solución → Metáfora visual recomendada
| Dolor del cliente (Gancho) | Pilar Autonomek | Visual / corte en sección sugerido |
|---|---|---|
| Pierdes ventas en WhatsApp mientras duermes | Agentes IA 24/7 | Reloj `02:14 AM` + teléfono sin responder → compuerta se abre al núcleo `A` que responde en `0,6–1,1 s`, transcribe nota de voz, escanea recibo con láser y marca cita en calendario |
| Tu web en WordPress tarda 4 s y espanta clientes | Web Next.js + SEO/GEO | Velocímetro bajando de `4,2 s` a `0,6 s` + lupa real (`X.lupa`) ampliando `#1` en Google y una cita directa en ChatGPT |
| Tu equipo pierde 25 h/semana copiando y pegando | Automatización n8n | Tubos/nodos desconectados con errores rojos → canalización limpia con partículas jade uniendo WhatsApp → CRM → Factura electrónica en 0 errores |
| Operas toda la empresa en un Excel que se rompe | Software a Medida | Hoja de cálculo saturada (`#REF!`, `v7_FINAL_REAL.xlsx`) → plataforma propia con KPIs en vivo y botón de reporte PDF en 1 clic |
| Pagas licencias por cada empleado nuevo que entra | Software a Medida vs SaaS | Contador de asientos multiplicando `$60 × usuario × mes` → transición a propiedad propia con `$0 por usuario` y barra de retorno en 10–14 meses |
| Pacientes faltan a citas o escriben de madrugada | Agente IA Clínicas | Mensajes nocturnos en WhatsApp/IG/FB entrando al CRM + validación de anticipo + recordatorio automático + escalado instantáneo al médico |

### Temas del Blog listos para adaptar a vídeos explicativos
Cada whitepaper de `https://autonomek.com/blog` tiene tesis y datos ya validados:
1. De Excel a plataforma propia (métricas en vivo y reportes PDF en 1 clic).
2. Cómo funciona un Agente IA de WhatsApp 24/7 con RAG sin inventar precios.
3. Por qué WordPress es lento y cómo Next.js logra carga en 0,6 s.
4. Software a medida vs SaaS por usuario: cuándo deja de convenir alquilar.
5. Cómo eliminar el copiar y pegar conectando WhatsApp, CRM y facturación.
6. Optimización GEO: cómo aparecer recomendado en ChatGPT, Perplexity y Google AI.
7. Cómo se conectan APIs contables (Alegra, Siigo), OCR y n8n (guía educativa).
8. Recepción clínica IA 24/7 en WhatsApp, Instagram y Facebook para clínicas y consultorios.

---

## 8 · Canales oficiales, URLs y CTAs permitidos

- **Sitio web (ES):** `https://autonomek.com` (en pantalla de cierre: `autonomek.com`)
- **Sitio web (EN):** `https://autonomek.com/en`
- **Cotizador / Diagnóstico:** `https://autonomek.com/start`
- **WhatsApp directo (canal de conversión más rápido):** `+57 301 014 7443` (`https://wa.me/573010147443`)
- **Instagram:** `@autonomek`
- **Correo oficial:** `contacto@autonomek.com` / `contact@autonomek.com`
- **Tono de marca en guiones:** directo, claro, sin jerga innecesaria ni exageraciones de vendedor; orientado a mostrar **cómo funciona el sistema por dentro** y el impacto medible real.

---

## 9 · Voces oficiales de Autonomek (ElevenLabs)

El registro maestro vive en `referencias/voces-autonomek.json` y se aplica en todo el proyecto vía `AGENTS.md` y `scripts/voz.py`:

| Alias | Nombre | Voice ID | Acento / Perfil | Uso en plan gratuito |
|---|---|---|---|---|
| `fernando` | **Fernando Martínez** | `dlGxemPxFMTY7iXagmOj` | Latinoamérica · Rápido, persuasivo | `elevenlabs.io` + `voz.py --alinear` (o API en plan pago) |
| `antonio` | **Antonio** | `htFfPSZGJwjBv1CL0aMD` | Latinoamérica · Seguro, claro, conversacional | `elevenlabs.io` + `voz.py --alinear` (o API en plan pago) |
| `liam` | **Liam** | `TX3LPaxmHKxFdv7VOQHJ` | Multilingüe ES · Joven, enérgico (Reels / stick-figure) | Directo por API (`--voz liam`) |
| `adam` | **Adam** *(por defecto API)* | `pNInz6obpgDQGcFmaJgB` | Multilingüe ES · Firme, directo, documental | Directo por API (`--voz adam`) |
