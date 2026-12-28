# Fuentes Técnicas Verificadas · ¿ChatGPT se queda con los datos de mi empresa?

Fecha de verificación: `2026-12-28`

1. **OpenAI — Enterprise Privacy & API Data Policy**
   - URL: https://openai.com/enterprise-privacy/
   - Datos verificados:
     - OpenAI **no utiliza** datos enviados vía API, ChatGPT Enterprise o ChatGPT Business/Team para entrenar o mejorar sus modelos por defecto (solo ocurre con opt-in explícito).
     - En planes personales/gratuitos, las conversaciones pueden usarse para entrenar modelos salvo que el usuario desactive la opción de mejora de modelos en configuración.
     - **En reposo:** cifrado **AES-256**.
     - **En tránsito:** línea base oficial **TLS 1.2 o superior** (con soporte de **TLS 1.3** en endpoints modernos).
     - **Retención por defecto en API:** hasta 30 días para monitoreo de abuso, con opción **Zero Data Retention (ZDR)** para organizaciones elegibles.
   - Nota de rigor honesto aplicada al video: en pantalla se precisa *"Plan gratis (sin desactivar opción)"* frente a *"API privada (sin entrenamiento público)"*, sin afirmar que todo plan pago entrena modelos. En la cota de cifrado se incluye `TLS 1.2+ / 1.3` o `TLS 1.3 · AES-256` con nota técnica precisa.

2. **OpenAI — How your data is used to improve model performance**
   - URL: https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance
   - Respalda la distinción entre cuentas de consumo (donde el usuario debe desactivar la opción de entrenamiento) y servicios comerciales/API (excluidos por defecto).

3. **Colombia — Ley Estatutaria 1581 de 2012 (Protección de Datos Personales)**
   - Portal oficial Función Pública: https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981
   - Superintendencia de Industria y Comercio (SIC): https://www.sic.gov.co/
   - Desarrolla el derecho constitucional de Habeas Data (Art. 15). Principios aplicables: **seguridad**, **confidencialidad**, **acceso y circulación restringida**, **finalidad** y **autorización previa** del titular.

4. **Unión Europea — RGPD / GDPR (Reglamento UE 2016/679)**
   - Portal EUR-Lex: https://eur-lex.europa.eu/eli/reg/2016/679/oj
   - Principios de integridad y confidencialidad (Art. 5.1.f) y seguridad del tratamiento (Art. 32), incluyendo cifrado y seudonimización.
