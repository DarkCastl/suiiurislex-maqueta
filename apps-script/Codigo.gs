// Guarda los cambios de la maqueta editable de Sui Juris Lex en esta hoja de Google.
// Pegue este código en Extensiones > Apps Script de la hoja (vea README.md).

// Cambie este PIN antes de implementar. Es lo que el cliente escribe para poder editar.
const PIN = 'CAMBIE-ESTE-PIN';

// ID de la hoja (la parte larga de su enlace, entre /d/ y /edit).
const HOJA_ID = '1zW88eYrXW0U-cj1hMevxEUyrafzezXnKQsYci0qJ6RI';

function hoja_(nombre, encabezados) {
  const ss = SpreadsheetApp.openById(HOJA_ID);
  let sh = ss.getSheetByName(nombre);
  if (!sh) {
    sh = ss.insertSheet(nombre);
    sh.getRange(1, 1, 1, encabezados.length).setValues([encabezados]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

function responder_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// La maqueta pide los cambios guardados.
function doGet() {
  const sh = hoja_('Estado', ['estado_json', 'actualizado']);
  const json = sh.getRange('A2').getValue();
  const at = sh.getRange('B2').getValue();
  let state = { t: {}, n: {} };
  try { if (json) state = JSON.parse(json); } catch (e) {}
  return responder_({ ok: true, state: state, at: at ? String(at) : null });
}

// La maqueta guarda los cambios (o verifica el PIN).
function doPost(e) {
  let b;
  try { b = JSON.parse(e.postData.contents); } catch (err) { return responder_({ ok: false, error: 'formato' }); }
  if (String(b.pin || '') !== PIN) return responder_({ ok: false, error: 'pin' });
  if (b.action === 'check') return responder_({ ok: true });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const json = JSON.stringify(b.state || { t: {}, n: {} });
    if (json.length > 45000) return responder_({ ok: false, error: 'grande' });
    const at = new Date().toISOString();
    const est = hoja_('Estado', ['estado_json', 'actualizado']);
    est.getRange('A2:B2').setValues([[json, at]]);

    // Lista legible de los cambios actuales.
    const cam = hoja_('Cambios', ['Sección', 'Antes', 'Ahora']);
    if (cam.getLastRow() > 1) cam.getRange(2, 1, cam.getLastRow() - 1, 3).clearContent();
    const filas = (Array.isArray(b.filas) ? b.filas : []).slice(0, 500)
      .map(function (f) { return [String(f[0] || ''), String(f[1] || ''), String(f[2] || '')]; });
    if (filas.length) cam.getRange(2, 1, filas.length, 3).setValues(filas);

    // Copia de respaldo como máximo cada 10 minutos, para poder recuperar algo borrado.
    const his = hoja_('Historial', ['fecha', 'estado_json']);
    const ultima = his.getLastRow() > 1 ? new Date(his.getRange(his.getLastRow(), 1).getValue()) : null;
    if (!ultima || (new Date() - ultima) > 10 * 60 * 1000) his.appendRow([at, json]);

    return responder_({ ok: true, at: at });
  } finally {
    lock.releaseLock();
  }
}
