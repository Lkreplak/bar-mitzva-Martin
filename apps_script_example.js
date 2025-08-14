const SHEET_ID = "PON_AQUI_EL_ID_DE_TU_HOJA";
const SHEET_NAME = "Hoja 1";

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const ss = SpreadsheetApp.openById(SHEET_ID);
  const sh = ss.getSheetByName(SHEET_NAME);
  sh.appendRow([
    data.timestamp,
    data.nombre,
    data.email,
    data.asistencia,
    data.acompanantes,
    data.mensaje,
    data.userAgent
  ]);
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
