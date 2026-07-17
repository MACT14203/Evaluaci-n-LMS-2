/**
 * BACKEND OPCIONAL PARA GOOGLE SHEETS
 *
 * 1. Crea una hoja de cálculo nueva en Google Sheets.
 * 2. Abre Extensiones > Apps Script.
 * 3. Reemplaza el contenido con este archivo.
 * 4. Implementa como Aplicación web:
 *    - Ejecutar como: Tú
 *    - Quién tiene acceso: Cualquier persona con el enlace
 * 5. Copia la URL /exec y pégala en DATA_ENDPOINT dentro de config.js.
 *
 * Cada ID se guarda una sola vez. Si la aplicación reintenta el envío,
 * la fila existente se actualiza en lugar de duplicarse.
 */

const SHEET_NAME = 'Respuestas';
const QUESTION_COUNT = 20;

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const payload = JSON.parse((e.postData && e.postData.contents) || '{}');
    if (!payload.id || !payload.answers) {
      return json_({ ok: false, error: 'Respuesta incompleta' });
    }

    const sheet = getSheet_();
    const headers = buildHeaders_();
    ensureHeaders_(sheet, headers);
    const row = buildRow_(payload);

    const existingRow = findRowById_(sheet, payload.id);
    if (existingRow) {
      sheet.getRange(existingRow, 1, 1, row.length).setValues([row]);
    } else {
      sheet.appendRow(row);
    }

    return json_({ ok: true, id: payload.id, action: existingRow ? 'updated' : 'created' });
  } catch (error) {
    return json_({ ok: false, error: String(error) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return json_({ ok: true, service: 'Evaluación Tecnológica Piloto LMS', timestamp: new Date().toISOString() });
}

function getSheet_() {
  const file = SpreadsheetApp.getActiveSpreadsheet();
  return file.getSheetByName(SHEET_NAME) || file.insertSheet(SHEET_NAME);
}

function buildHeaders_() {
  const headers = [
    'ID',
    'Fecha de envío',
    'Versión',
    'Organización',
    'Nombre del cronómetro',
    'Estado del cronómetro',
    'Inicio ISO',
    'Final ISO',
    'Tiempo activo exacto (ms)',
    'Tiempo en pausa exacto (ms)',
    'Cantidad de pausas',
    'Detalle de pausas JSON',
    'Navegador',
    'Pantalla',
    'Viewport'
  ];
  for (let i = 1; i <= QUESTION_COUNT; i++) headers.push('P' + i);
  return headers;
}

function buildRow_(payload) {
  const timer = payload.timer || {};
  const row = [
    payload.id || '',
    payload.submittedAt || new Date().toISOString(),
    payload.formVersion || '',
    payload.organization || '',
    timer.participantName || '',
    timer.status || '',
    timer.startedAt || '',
    timer.endedAt || '',
    Number(timer.activeMs || 0),
    Number(timer.pausedMs || 0),
    Number(timer.pauses || 0),
    JSON.stringify(timer.pauseEvents || []),
    payload.metadata && payload.metadata.userAgent || '',
    payload.metadata && payload.metadata.screen || '',
    payload.metadata && payload.metadata.viewport || ''
  ];

  for (let i = 1; i <= QUESTION_COUNT; i++) {
    row.push(flatten_(payload.answers[String(i)] !== undefined ? payload.answers[String(i)] : payload.answers[i]));
  }
  return row;
}

function ensureHeaders_(sheet, headers) {
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  }
}

function findRowById_(sheet, id) {
  if (sheet.getLastRow() < 2) return 0;
  const match = sheet.getRange(2, 1, sheet.getLastRow() - 1, 1)
    .createTextFinder(String(id))
    .matchEntireCell(true)
    .findNext();
  return match ? match.getRow() : 0;
}

function flatten_(value) {
  if (value === undefined || value === null) return '';
  if (Array.isArray(value)) return value.join(' | ');
  if (typeof value === 'object') {
    const hours = Number(value.hours || 0);
    const minutes = Number(value.minutes || 0);
    return String(hours).padStart(2, '0') + ':' + String(minutes).padStart(2, '0');
  }
  return String(value);
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
