# Fuentes y rigor técnico

- **Concepto técnico (Ventana de Contexto / Context Window):**
  - Principio estándar de los LLMs (Transformers): el modelo solo procesa una cantidad acotada de tokens dentro de su ventana de contexto en cada llamada. Al superar ese límite o diluir las instrucciones iniciales entre muchos mensajes largos (*lost in the middle* / truncado), las reglas iniciales pierden peso o salen del rango de atención.
  - Solución de ingeniería estándar (memoria externa / RAG): almacenar reglas de negocio, precios, horarios y políticas en una base de datos externa estructurada y recuperar/re-inyectar únicamente el subconjunto relevante en el contexto activo antes de generar cada respuesta.
- **Referencia Autonomek (fuente interna verificada):**
  - `.agents/skills/videos-explicativos-claude/referencias/contexto-autonomek.md` (Arquitectura RAG sobre PostgreSQL `pgvector` / Supabase Vector + memoria conversacional Redis para agentes reales sin inventar precios ni perder reglas).
  - *Nota:* En este video no se citan cifras inventadas; el "mensaje 50" es un ejemplo ilustrativo claro y reconocible de una conversación larga.
- **Activos de marca:**
  - `branding/03-mineral-jade/isotipo-claro.png` (`#2c7052`).
