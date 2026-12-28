/**
 * Sincronización automática Notion -> Google Drive (100% gratis, 24/7 en la nube)
 *
 * Cuando cambias la columna "Estado" de cualquier video en la base de datos
 * "Base de Videos" de Notion, este script mueve el archivo .mp4 en
 * Google Drive a la carpeta que tiene el mismo nombre del estado.
 *
 * CONFIGURACIÓN EN 2 MINUTOS:
 * 1. Ve a https://www.notion.so/profile/integrations -> "Nueva integración" (interna).
 *    Copia el "Internal Integration Secret" (empieza por ntn_ o secret_).
 * 2. En Notion, abre la página "Cronograma" -> menú "···" ->
 *    "Conexiones" -> agrega la integración que acabas de crear.
 * 3. Ve a https://script.google.com -> "Nuevo proyecto" -> pega este archivo completo.
 *    En "Configuración del proyecto" (⚙️) -> "Propiedades de la secuencia de comandos",
 *    agrega:  NOTION_TOKEN  =  <tu token de Notion>
 * 4. En el editor, elige la función "instalarTriggerCada5Min" y pulsa "Ejecutar".
 *    Acepta los permisos de Google Drive y ejecución externa. ¡Listo!
 *    A partir de ahí corre solo cada 5 minutos aunque tu computador esté apagado.
 */

const NOTION_DATABASE_ID = "4445f52c-a4b0-8140-bbdd-f4c8e47d396a";
const NOTION_DATA_SOURCE_ID = "4445f52c-a4b0-81eb-a8b8-000b3b96bf21";

// Carpetas reales dentro de AUTONOMEK / Videos Reels (1XWxcWEd9XTXwC0yrssnH-03OiQj--1GW)
const ESTADO_A_CARPETA = {
  "Idea": "1lZXSknuOCfUTO2i6qI0ZgPnKX32jbpfv",
  "En producción": "13cqyIj26mUMKocxTuhHHeSvaCi6La3kr",
  "Listo para subir": "1VjxDsV48WI57OByLlzQDqlDxAePOL6LZ",
  "Programado": "1H5_Jie2KAoM2zGAmNh2g7V6cXaBsK04D",
  "Publicado": "1xdEyKSm0-HqxUniGA_JUxbHLU1lrnrdJ",
  "Muestra / Archivo": "13Ye8zvouC4QWTSGAU5ZQRMvnP2Fe16lX",
};

const PROP_ESTADO = "Estado";
const PROP_DRIVE_URL = "Link Video (Drive)";

/**
 * Obtiene el token de Notion desde Script Properties (nunca hardcodeado).
 */
function obtenerNotionToken_() {
  const token = PropertiesService.getScriptProperties().getProperty("NOTION_TOKEN");
  if (!token || !token.trim()) {
    throw new Error(
      "Falta configurar la propiedad de script 'NOTION_TOKEN'. " +
      "Ve a Configuración del proyecto (⚙️) -> Propiedades de la secuencia de comandos -> " +
      "agrega NOTION_TOKEN con el token secreto de tu integración de Notion."
    );
  }
  return token.trim();
}

/**
 * Extrae el ID de archivo de Google Drive desde distintos formatos de enlace.
 */
function extraerDriveFileId_(url) {
  if (!url || typeof url !== "string") return null;
  const matchD = url.match(/\/d\/([a-zA-Z0-9_-]{10,})/);
  if (matchD) return matchD[1];
  const matchId = url.match(/[?&]id=([a-zA-Z0-9_-]{10,})/);
  if (matchId) return matchId[1];
  return null;
}

/**
 * Consulta una página de resultados en Notion.
 * Intenta primero el endpoint nuevo /v1/data_sources/{id}/query (2025-09-03)
 * y hace fallback automático a /v1/databases/{id}/query (2022-06-28).
 */
function consultarPaginaNotion_(token, startCursor, useLegacy) {
  const payload = { page_size: 100 };
  if (startCursor) payload.start_cursor = startCursor;

  const url = useLegacy
    ? `https://api.notion.com/v1/databases/${NOTION_DATABASE_ID}/query`
    : `https://api.notion.com/v1/data_sources/${NOTION_DATA_SOURCE_ID}/query`;

  const version = useLegacy ? "2022-06-28" : "2025-09-03";

  const resp = UrlFetchApp.fetch(url, {
    method: "post",
    contentType: "application/json",
    headers: {
      "Authorization": `Bearer ${token}`,
      "Notion-Version": version,
    },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true,
  });

  const code = resp.getResponseCode();
  const body = resp.getContentText();
  if (code >= 200 && code < 300) {
    return { data: JSON.parse(body), useLegacy };
  }

  if (!useLegacy && (code === 400 || code === 404)) {
    Logger.log(`Fallback a endpoint legacy /databases/.../query (HTTP ${code})`);
    return consultarPaginaNotion_(token, startCursor, true);
  }

  throw new Error(`Error consultando Notion (HTTP ${code}): ${body}`);
}

/**
 * Lee todas las filas de la base de datos con paginación completa.
 */
function listarTodosLosVideosNotion_(token) {
  const resultados = [];
  let cursor = null;
  let useLegacy = false;

  do {
    const res = consultarPaginaNotion_(token, cursor, useLegacy);
    useLegacy = res.useLegacy;
    const items = res.data.results || [];
    for (let i = 0; i < items.length; i++) {
      resultados.push(items[i]);
    }
    cursor = res.data.has_more ? res.data.next_cursor : null;
  } while (cursor);

  return resultados;
}

/**
 * Lee el nombre del estado de una página de Notion (soporta Status o Select).
 */
function leerEstado_(props) {
  const p = props[PROP_ESTADO];
  if (!p) return null;
  if (p.status && p.status.name) return p.status.name;
  if (p.select && p.select.name) return p.select.name;
  return null;
}

/**
 * Lee el título visible de la fila para logs claros.
 */
function leerTitulo_(props) {
  const p = props["Video"];
  if (!p || !Array.isArray(p.title)) return "(sin título)";
  return p.title.map((t) => t.plain_text || "").join("").trim() || "(sin título)";
}

/**
 * Sincroniza la ubicación de cada archivo .mp4 en Drive según su "Estado" en Notion.
 */
function sincronizarNotionADrive() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) {
    Logger.log("Ya hay una sincronización en ejecución. Se omite esta corrida.");
    return;
  }

  try {
    const token = obtenerNotionToken_();
    const paginas = listarTodosLosVideosNotion_(token);
    const cacheCarpetas = {};

    let revisados = 0;
    let movidos = 0;
    let omitidos = 0;
    let errores = 0;

    for (let i = 0; i < paginas.length; i++) {
      const page = paginas[i];
      const props = page.properties || {};
      const titulo = leerTitulo_(props);
      const estado = leerEstado_(props);
      const driveUrl = props[PROP_DRIVE_URL] ? props[PROP_DRIVE_URL].url : null;

      if (!driveUrl) {
        omitidos++;
        continue;
      }

      const fileId = extraerDriveFileId_(driveUrl);
      if (!fileId) {
        Logger.log(`OMITIDO (URL Drive no reconocida): ${titulo} -> ${driveUrl}`);
        omitidos++;
        continue;
      }

      const targetFolderId = ESTADO_A_CARPETA[estado];
      if (!targetFolderId) {
        Logger.log(`OMITIDO (estado sin carpeta mapeada): ${titulo} -> "${estado}"`);
        omitidos++;
        continue;
      }

      revisados++;

      try {
        const file = DriveApp.getFileById(fileId);
        const parents = file.getParents();
        let yaEstaEnDestino = false;
        const padresActuales = [];

        while (parents.hasNext()) {
          const parent = parents.next();
          padresActuales.push(parent.getName());
          if (parent.getId() === targetFolderId) {
            yaEstaEnDestino = true;
          }
        }

        if (!yaEstaEnDestino) {
          if (!cacheCarpetas[targetFolderId]) {
            cacheCarpetas[targetFolderId] = DriveApp.getFolderById(targetFolderId);
          }
          file.moveTo(cacheCarpetas[targetFolderId]);
          movidos++;
          Logger.log(
            `MOVIDO: "${titulo}" (${file.getName()}) | [${padresActuales.join(", ") || "sin carpeta"}] -> [${estado}]`
          );
        }
      } catch (err) {
        errores++;
        Logger.log(`ERROR con "${titulo}" (${fileId}): ${err.message}`);
      }
    }

    Logger.log(
      `Resumen sync Notion -> Drive | Filas Notion: ${paginas.length} | Con video: ${revisados} | Movidos: ${movidos} | Omitidos: ${omitidos} | Errores: ${errores}`
    );
  } finally {
    lock.releaseLock();
  }
}

/**
 * Instala un trigger automático cada 5 minutos y corre una primera sincronización.
 */
function instalarTriggerCada5Min() {
  desinstalarTriggers();
  ScriptApp.newTrigger("sincronizarNotionADrive")
    .timeBased()
    .everyMinutes(5)
    .create();
  Logger.log("Trigger instalado: sincronizarNotionADrive cada 5 minutos.");
  sincronizarNotionADrive();
}

/**
 * Elimina todos los triggers de sincronizarNotionADrive (para pausar la automatización).
 */
function desinstalarTriggers() {
  const triggers = ScriptApp.getProjectTriggers();
  let eliminados = 0;
  for (let i = 0; i < triggers.length; i++) {
    if (triggers[i].getHandlerFunction() === "sincronizarNotionADrive") {
      ScriptApp.deleteTrigger(triggers[i]);
      eliminados++;
    }
  }
  Logger.log(`Triggers eliminados: ${eliminados}`);
}
