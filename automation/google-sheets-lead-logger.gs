/**
 * Sarahtech: Google Sheets lead logger (Google Apps Script web app).
 *
 * Setup (5 minutes, see DEPLOYMENT.md §3):
 *  1. Create a Google Sheet ("Sarahtech leads"). Extensions → Apps Script. Paste this file.
 *  2. Project Settings → Script properties → add  SECRET = <a long random string>.
 *  3. Deploy → New deployment → Web app. Execute as: Me. Who has access: Anyone.
 *  4. Copy the /exec URL into Vercel as SHEETS_WEBHOOK_URL, and the secret as SHEETS_WEBHOOK_SECRET.
 *
 * "Anyone" only means the URL accepts requests: every request must carry the secret, and the
 * script can only append rows to this one sheet.
 */
const COLUMNS = [
  "submittedAt", "source", "name", "email", "company", "market", "website",
  "service", "budget", "enquiry", "message", "freeEmailDomain", "page", "status",
  // Free tools (/tools): which tool, the score shown, and the report the visitor unlocked.
  "tool", "score", "report",
];

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    const secret = PropertiesService.getScriptProperties().getProperty("SECRET");
    if (!secret || body.secret !== secret) return json({ ok: false, error: "unauthorized" });

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Leads")
        || SpreadsheetApp.getActiveSpreadsheet().insertSheet("Leads");
      if (sheet.getLastRow() === 0) {
        sheet.appendRow(COLUMNS);
        sheet.setFrozenRows(1);
        sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight("bold");
      }
      const lead = Object.assign({}, body.lead, { status: "New" });
      // Prefix values that a spreadsheet would treat as formulas (formula-injection guard).
      sheet.appendRow(COLUMNS.map((c) => {
        const v = lead[c] == null ? "" : String(lead[c]);
        return /^[=+\-@]/.test(v) ? "'" + v : v;
      }));
    } finally {
      lock.releaseLock();
    }
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
