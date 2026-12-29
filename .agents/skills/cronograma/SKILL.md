---
name: cronograma
description: >
  Runbook operativo completo del sistema de cronograma y backlog de videos de Autonomek sobre Notion + Google Drive + carpeta local videos/.
  Úsala siempre que el usuario mencione /cronograma, pida actualizar Notion o Drive, agregar o priorizar ideas de contenido, programar la parrilla diaria (2 videos/día), o inmediatamente después de terminar de renderizar cualquier video en VDO para subirlo a Drive y registrar sus 2 opciones de pie de video en Notion.
---

# Sistema de Cronograma de Videos · `/cronograma`

Esta skill documenta el sistema completo de organización, almacenamiento y publicación de videos de **Autonomek** en **Local (`videos/`) + Google Drive + Notion**, para que cualquier agente conozca todos los IDs, reglas y pasos exactos sin tener que redescubrirlos.

> [!IMPORTANT]
> **Alcance y límite explícito:** El agente gestiona `videos/`, Google Drive, `Base de Videos` (incluyendo **2 opciones de pie de video**, `Estilo`, `Pilar`, `Estado`, `Fecha`, `Turno` y `Link Video (Drive)`) e `Ideas de Contenido`.
> **NO llenar, buscar ni raspar** `Link Blog`, `Link YouTube Short` ni artículos de blog: esos campos y URLs de publicación los completa el usuario manualmente.

---

## 1. Mapa del Sistema (IDs y Recursos Reales)

### 1.1 Carpeta local de entregas
- Ruta de proyectos editables: `contenido reels/<AAAA-MM-DD>-<slug>/`
- **Carpeta obligatoria de entregas finales:** `videos/` (en la raíz del repo `VDO`).
  - Todo video renderizado debe quedar copiado aquí con nombre limpio `AAAA-MM-DD-slug.mp4`.

### 1.2 Notion · Página Maestra y Bases de Datos
- **Página maestra:** `Cronograma`
  - Page ID: `4445f52c-a4b0-81ba-aeac-e172ba5bfd23`
  - URL: `https://app.notion.com/p/4445f52ca4b081baaeace172ba5bfd23`
  - **No renombrar** la página `Cronograma` ni las bases de datos.

#### Tabla 1 · `Base de Videos` (Calendario y producción)
- **Database ID:** `4445f52c-a4b0-8140-bbdd-f4c8e47d396a`
- **Data Source ID:** `collection://4445f52c-a4b0-81eb-a8b8-000b3b96bf21`
- **Vistas guardadas:**
  - `Calendario`: `view://4445f52c-a4b0-8124-b62e-000ce9426b23`
  - `Listos para subir`: `view://4445f52c-a4b0-8171-a7ff-000c043b5ffe`
  - `Tablero por estado`: `view://4445f52c-a4b0-81d3-b1ea-000c5ce4c52a`
  - `Historial publicados`: `view://4445f52c-a4b0-81a9-9a45-000cf5b6a093`
  - `Todos los videos`: `view://4445f52c-a4b0-81e5-8d34-000ca452fd57`

| Propiedad | Tipo | Valores exactos / uso |
|---|---|---|
| `Video` | `TITLE` | Título claro y escaneable del video |
| `Estado` | `STATUS` | `Idea`, `En producción`, `Listo para subir`, `Programado`, `Publicado`, `Muestra / Archivo` |
| `Fecha` | `DATE` | Usar `date:Fecha:start` (`YYYY-MM-DD`) y `date:Fecha:is_datetime: 0` |
| `Turno` | `SELECT` | `1 - Mañana (9:00)`, `2 - Tarde (14:00)`, `3 - Noche (19:00)`, `Histórico` |
| `Pilar` | `SELECT` | `Agentes IA y WhatsApp`, `SEO / GEO y Web`, `Automatización y Sistemas`, `ERP / CRM y Datos`, `Estrategia y Procesos`, `Educativo IA`, `Muestra técnica` |
| `Estilo` | `SELECT` | `UI Reel`, `Cartoon 2D`, `Editorial`, `Pen-Plotter`, `Precise Mechanism`, `Assembly-Line`, `Stick Explainer`, `Mineral Jade (SVG)`, `Tétrico / Suspenso`, `Rústico / Artesanal`, `Datos 3D`, `Teardown 3D`, `Hardcore Info`, `Tilt-Shift 3D` |
| `Redes` | `MULTI_SELECT` | `Instagram Reels`, `TikTok`, `YouTube Shorts`, `Blog Autonomek` *(por defecto al subir: las 3 redes de video)* |
| `Link Video (Drive)` | `URL` | `https://drive.google.com/file/d/<FILE_ID>/view` |
| `Pie Opción 1` | `TEXT` | Pie de video directo (gancho + valor + CTA claro + hashtags) |
| `Pie Opción 2` | `TEXT` | Pie de video conversacional (historia/pregunta + CTA suave + hashtags) |
| `Opción elegida` | `SELECT` | `Opción 1`, `Opción 2`, `Publicado (ver YouTube)` *(la marca el usuario al publicar)* |
| `Archivo local` | `TEXT` | Nombre del archivo `.mp4` en `videos/` (ej. `2026-12-28-que-es-un-token.mp4`) |
| `Link Blog` / `Link YouTube Short` | `URL` | **Uso exclusivo del usuario — dejar vacíos** |

#### Tabla 2 · `Ideas de Contenido` (Backlog vivo)
- **Database ID:** `4445f52c-a4b0-8198-be24-c7e81deb55a5`
- **Data Source ID:** `collection://4445f52c-a4b0-81b0-8371-000b085f030e`
- **Vistas guardadas:**
  - `Pendientes (Backlog)`: `view://4445f52c-a4b0-81af-9890-000cb2b5f920`
  - `Tablero por estado`: `view://4445f52c-a4b0-81a2-813c-000c4a40a7c6`
  - `Todas las ideas`: `view://4445f52c-a4b0-8142-b9ab-000c3b0c1d6c`

| Propiedad | Tipo | Valores exactos / uso |
|---|---|---|
| `Idea` | `TITLE` | Título o concepto de la idea |
| `Estado` | `STATUS` | `Pendiente`, `Prioritaria`, `En guion`, `En producción`, `Producido`, `Descartada` |
| `Bloque` | `SELECT` | `Bloque A · Criterio y Autoridad`, `Bloque B · Diccionario Sin Jerga`, `Bloque C · Comparativas y Despieces`, `Comercial / Caso de Uso`, `Tendencia / Viral` |
| `Pilar` | `SELECT` | Mismos 6 pilares de negocio/educación que `Base de Videos` |
| `Estilo sugerido` | `SELECT` | Mismos 14 estilos visuales que `Base de Videos` |
| `Sub-estilo / Notas` | `TEXT` | Slug o notas visuales (ej. `swiss-motion`, `rubber-hose`, `corte técnico`) |
| `Tipo / Venta` | `SELECT` | `Educativo puro (0% venta)`, `Criterio / Autoridad`, `Educativo + mención sutil`, `Comercial Autonomek` |
| `Voz sugerida` | `SELECT` | `antonio`, `martin`, `liam` |
| `Enfoque / Ángulo` | `TEXT` | Ángulo central, metáfora o estructura narrativa |
| `Fuente base` | `URL` | URL de artículo o referencia técnica (si aplica) |
| `Video generado` | `RELATION` | Relación a la fila creada en `Base de Videos` cuando la idea se produce |

### 1.3 Google Drive · Carpetas Espejo por `Estado`
- Carpeta padre: `AUTONOMEK` (`1jnvqHzPEV8dJ__7mgS3jzGyv0xm1rwgL`) → `Videos Reels` (`1XWxcWEd9XTXwC0yrssnH-03OiQj--1GW`)
- Cada `Estado` de `Base de Videos` tiene una carpeta con el **mismo nombre**:

| Estado en Notion | Folder ID en Google Drive | URL |
|---|---|---|
| `Idea` | `1lZXSknuOCfUTO2i6qI0ZgPnKX32jbpfv` | `https://drive.google.com/drive/folders/1lZXSknuOCfUTO2i6qI0ZgPnKX32jbpfv` |
| `En producción` | `13cqyIj26mUMKocxTuhHHeSvaCi6La3kr` | `https://drive.google.com/drive/folders/13cqyIj26mUMKocxTuhHHeSvaCi6La3kr` |
| `Listo para subir` | `1VjxDsV48WI57OByLlzQDqlDxAePOL6LZ` | `https://drive.google.com/drive/folders/1VjxDsV48WI57OByLlzQDqlDxAePOL6LZ` |
| `Programado` | `1H5_Jie2KAoM2zGAmNh2g7V6cXaBsK04D` | `https://drive.google.com/drive/folders/1H5_Jie2KAoM2zGAmNh2g7V6cXaBsK04D` |
| `Publicado` | `1xdEyKSm0-HqxUniGA_JUxbHLU1lrnrdJ` | `https://drive.google.com/drive/folders/1xdEyKSm0-HqxUniGA_JUxbHLU1lrnrdJ` |
| `Muestra / Archivo` | `13Ye8zvouC4QWTSGAU5ZQRMvnP2Fe16lX` | `https://drive.google.com/drive/folders/13Ye8zvouC4QWTSGAU5ZQRMvnP2Fe16lX` |

### 1.4 Sincronización Automática Notion → Drive (24/7 en la nube)
- Archivo de referencia en el repo: `scripts/sync-notion-drive.gs` (Google Apps Script).
- Corre automáticamente cada 5 minutos en Google Cloud usando `NOTION_TOKEN` guardado en *Script Properties*.
- Cuando el usuario cambia `Estado` en `Base de Videos` (desde el celular o el PC), el script lee `Link Video (Drive)` y mueve el `.mp4` a la carpeta de Drive correspondiente.
- **No modificar los nombres de las carpetas en Drive ni los nombres exactos de los 6 estados en Notion**, ya que el script depende de esa correspondencia.

---

## 2. Flujo A · Post-Render Obligatorio (cada vez que se renderiza un video)

Siempre que termines de renderizar un video nuevo (o el usuario pida registrar uno ya renderizado), ejecuta estos **5 pasos en orden**:

### Paso 1 · Guardar en `videos/`
Copia el `.mp4` final aprobado a la carpeta local `videos/` con nombre `AAAA-MM-DD-slug.mp4`:
```powershell
Copy-Item "<proyecto>\resultados\video-final.mp4" "videos\<AAAA-MM-DD>-<slug>.mp4" -Force
```

### Paso 2 · Subir a Google Drive (`gdrive`)
Verifica primero si el archivo ya existe en Drive para no duplicarlo, y si no existe súbelo a la carpeta de su estado (por defecto `Listo para subir` → `1VjxDsV48WI57OByLlzQDqlDxAePOL6LZ`):
```powershell
gdrive readonly search --name-contains "<AAAA-MM-DD>-<slug>.mp4"
gdrive mutate upload "videos\<AAAA-MM-DD>-<slug>.mp4" --parent 1VjxDsV48WI57OByLlzQDqlDxAePOL6LZ
```
- Guarda el `FILE_ID` devuelto y construye el enlace: `https://drive.google.com/file/d/<FILE_ID>/view`.
- Si estás actualizando una nueva versión de un video ya subido, reemplázalo in-place para conservar el mismo ID y link:
  ```powershell
  gdrive mutate update <FILE_ID> "videos\<AAAA-MM-DD>-<slug>.mp4"
  ```
- **Límite de tasa (Rate Limit):** Si subes o mueves más de 1 archivo, ejecuta las llamadas **secuencialmente** con `Start-Sleep -Seconds 2` entre cada `gdrive mutate` para evitar `RATE_LIMIT_EXCEEDED (403)`.

### Paso 3 · Redactar 2 opciones de pie de video (copy móvil listo para pegar)
Redacta dos alternativas distintas y listas para copiar desde el celular:
- **Pie Opción 1 (Directo):** Gancho fuerte en la primera línea + beneficio o idea clave en 2–3 líneas cortas + CTA claro + 4–6 hashtags relevantes.
- **Pie Opción 2 (Conversacional):** Pregunta o micro-situación cotidiana + reflexión cercana + CTA suave (guardar, compartir o comentar con postura) + 4–6 hashtags relevantes.
- **Reglas de copy obligatorias:**
  - Español LatAm natural, UTF-8 limpio (`¿`, `¡`, `ñ`, tildes perfectas).
  - **Prohibido mencionar `n8n`** en piezas comerciales de Autonomek (usa `"automatización"`, `"integración"` o `"conexión directa"`).
  - No repetir en todos los videos la misma fórmula mecánica de *"Comenta PALABRA"*; variar el cierre según si la pieza es educativa pura (0% venta) o comercial.

### Paso 4 · Crear o actualizar la fila en Notion (`Base de Videos`)
Usa el MCP `notion_notion` (`notion-create-pages` con `parent: { type: "data_source_id", data_source_id: "4445f52c-a4b0-81eb-a8b8-000b3b96bf21" }`, o `notion-update-page` si la fila ya existía en `Idea` / `En producción`).

Completa estas propiedades:
- `Video`: título claro del video.
- `Estado`: `"Listo para subir"` (o `"Programado"` si ya tiene fecha y turno asignados).
- `Fecha` y `Turno`: solo si ya está agendado en parrilla (`date:Fecha:start: "YYYY-MM-DD"`, `date:Fecha:is_datetime: 0`).
- `Pilar`: una de las opciones exactas de la tabla.
- `Estilo`: una de las 14 opciones exactas de la tabla.
- `Redes`: `["Instagram Reels", "TikTok", "YouTube Shorts"]`.
- `Link Video (Drive)`: `https://drive.google.com/file/d/<FILE_ID>/view`.
- `Pie Opción 1` y `Pie Opción 2`: el texto completo de cada opción.
- `Archivo local`: `<AAAA-MM-DD>-<slug>.mp4`.
- **Dejar vacíos** `Link Blog` y `Link YouTube Short`.

**Cuerpo de la tarjeta (obligatorio para copiar en 1 toque desde celular):**
Incluye ambos pies de video dentro de bloques de código (` ``` `) en el `content` de la página de Notion:
```markdown
## Pie Opción 1 (Directo)

```text
<texto completo de la opción 1>
```

## Pie Opción 2 (Conversacional)

```text
<texto completo de la opción 2>
```
```

### Paso 5 · Actualizar el Backlog (`Ideas de Contenido`) si la idea venía de ahí
Busca la idea en `collection://4445f52c-a4b0-81b0-8371-000b085f030e` y actualízala con `notion-update-page`:
- `Estado`: `"Producido"`
- `Video generado`: `["<URL de la nueva fila en Base de Videos>"]`

---

## 3. Flujo B · Gestionar el Backlog (`Ideas de Contenido`)

- **Agregar nuevas ideas:** Consulta antes `collection://4445f52c-a4b0-81b0-8371-000b085f030e` para evitar duplicados y crea la fila con `Idea`, `Estado` (`Pendiente` o `Prioritaria`), `Bloque`, `Pilar`, `Estilo sugerido`, `Sub-estilo / Notas`, `Tipo / Venta`, `Voz sugerida`, `Enfoque / Ángulo` y `Fuente base` (si hay fuente).
- **Seleccionar el próximo video a producir:**
  1. Revisa la vista `Pendientes (Backlog)` (`Pendiente` / `Prioritaria`).
  2. Revisa los últimos videos creados en `Base de Videos` para **no repetir el mismo `Estilo` dos veces seguidas**.
  3. Al comenzar la producción de una idea, pasa su `Estado` a `En producción` (o `En guion`).
- **Reglas editoriales vigentes del backlog:**
  - Priorizar variedad real de estilos (evitar abusar de un solo formato consecutivo).
  - Cero menciones a `n8n` en piezas comerciales.
  - Equilibrar piezas de criterio/educativas puras (0% venta) con piezas educativas con mención sutil o comerciales.

---

## 4. Flujo C · Planificar la Parrilla Diaria (2 videos/día)

Cuando el usuario pida programar o llenar el calendario de los próximos días:
1. Consulta en `Base de Videos` todas las filas con `Estado = "Listo para subir"` (y revisa la última fecha ya programada).
2. Distribuye **2 videos por día** usando los turnos exactos disponibles (`1 - Mañana (9:00)`, `2 - Tarde (14:00)`, `3 - Noche (19:00)`), siguiendo la rotación semanal de 7 días para cubrir los **13 estilos** sin repetir estilo consecutivo:
   - Día 1: `Hardcore Info` + `Assembly-Line`
   - Día 2: `Datos 3D` + `Tétrico / Suspenso`
   - Día 3: `Pen-Plotter` + `Precise Mechanism`
   - Día 4: `Teardown 3D` + `Rústico / Artesanal`
   - Día 5: `UI Reel` + `Cartoon 2D`
   - Día 6: `Tilt-Shift 3D` + `Stick Explainer`
   - Día 7: `Editorial` + `UI Reel`
3. **Regla de variedad en parrilla:**
   - No colocar el mismo `Estilo` en dos turnos consecutivos (ni entre el último turno de un día y el primero del siguiente).
   - En lo posible, usar 2 `Pilar` distintos dentro del mismo día.
4. Actualiza cada fila con `Fecha` (`date:Fecha:start`, `date:Fecha:is_datetime: 0`), `Turno` y `Estado = "Programado"`.
5. El Apps Script moverá los `.mp4` en Drive a la carpeta `Programado` en ≤5 minutos. Si el usuario pide ver el cambio al instante, ejecuta `gdrive mutate mv <FILE_ID> 1H5_Jie2KAoM2zGAmNh2g7V6cXaBsK04D` (con pausa de `2 s` entre archivos).

---

## 5. Flujo D · Sincronización y Mantenimiento Rápido

- **Cambiar estado desde el agente:** actualiza `Estado` en `Base de Videos`. Si además se necesita reflejarlo en Drive de inmediato, mueve el archivo al Folder ID de la tabla de la sección 1.3 con `gdrive mutate mv <FILE_ID> <DEST_FOLDER_ID>`.
- **Diagnóstico de Notion MCP:** siempre leer `collection://...` en consultas (`notion-query-data-sources` en modo `rows` o `view`) y usar nombres exactos de propiedades sin comillas escapadas extra.
- **Diagnóstico de `gdrive`:** usar siempre el comando pelado `gdrive` (nunca rutas internas de scripts).

---

## 6. Checklist de Verificación antes de Responder al Usuario

Antes de cerrar cualquier tarea de `/cronograma`, verifica:
- [ ] El `.mp4` existe en `videos/` con nombre `AAAA-MM-DD-slug.mp4`.
- [ ] El `.mp4` está subido en Google Drive dentro de la carpeta exacta de su `Estado`.
- [ ] La fila en `Base de Videos` tiene `Estado`, `Pilar`, `Estilo`, `Link Video (Drive)`, `Archivo local` y **ambas opciones de pie de video** (en propiedades y en bloques copiables dentro del cuerpo de la página).
- [ ] No se tocaron ni inventaron `Link Blog` ni `Link YouTube Short`.
- [ ] Si provenía de `Ideas de Contenido`, la idea quedó en `Producido` y enlazada en `Video generado`.
