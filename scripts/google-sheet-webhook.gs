/** @OnlyCurrentDoc */
// ^ Limits the permission Google asks for to THIS spreadsheet only, instead of
//   "see, edit, create and delete all your Google Sheets spreadsheets".

/**
 * Google Apps Script that receives each new request from the website
 * (lib/sheets.ts) and appends it as a row. Setup: see "Google Sheet" in CLAUDE.md.
 *
 * Script property required (Project Settings → Script properties):
 *   SECRET = the same long random string as GOOGLE_SHEET_WEBHOOK_SECRET on Vercel
 * Deploy as: Web app · Execute as: Me · Who has access: Anyone.
 */
const SHEET_NAME = "Requests";

function doPost(e) {
  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return reply({ ok: false, error: "Bad JSON" });
  }

  const secret = PropertiesService.getScriptProperties().getProperty("SECRET");
  if (!secret || data.secret !== secret) return reply({ ok: false, error: "Unauthorized" });
  if (!Array.isArray(data.row)) return reply({ ok: false, error: "No row" });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000); // two guests submitting at once must not overwrite each other
  try {
    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME);

    if (sheet.getLastRow() === 0 && Array.isArray(data.headers)) {
      sheet.appendRow(data.headers);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, data.headers.length).setFontWeight("bold");
    }

    const rowNumber = sheet.getLastRow() + 1;
    const range = sheet.getRange(rowNumber, 1, 1, data.row.length);
    // Guest-typed text (name, notes…) must never be read as a formula such as =IMPORTXML(...):
    // text cells are formatted as plain text first, numbers stay numbers.
    range.setNumberFormats([data.row.map((v) => (typeof v === "number" ? "General" : "@"))]);
    range.setValues([data.row]);
  } finally {
    lock.releaseLock();
  }
  return reply({ ok: true });
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
