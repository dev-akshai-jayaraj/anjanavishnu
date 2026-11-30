/**
 * RSVP collector for Anjana & Vishnu's wedding invitation.
 * Bind this script to a Google Sheet (Extensions → Apps Script), then
 * Deploy → New deployment → Web app → Execute as: Me, Access: Anyone.
 * Paste the resulting /exec URL into CONFIG.RSVP_ENDPOINT in assets/js/main.js.
 */
const SHEET_NAME = 'RSVPs';
const HEADERS = ['Received', 'Name', 'Phone', 'Attending', 'Guests', 'Guest of', 'Message', 'Submitted (client)'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    const p = (e && e.parameter) || {};
    if (p.website) return json_({ ok: true }); // honeypot filled → bot

    const attending = p.attending === 'Yes' ? 'Yes' : p.attending === 'No' ? 'No' : '';
    const guests = attending === 'No' ? 0 : Math.min(15, Math.max(1, parseInt(p.guests, 10) || 1));

    sheet.appendRow([
      new Date(),
      clean_(p.name, 80),
      clean_(p.phone, 20),
      attending,
      guests,
      clean_(p.side, 40),
      clean_(p.message, 500),
      clean_(p.submittedAt, 40),
    ]);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Simple health check: open the /exec URL in a browser.
function doGet() {
  return json_({ ok: true, service: 'Anjana & Vishnu RSVP' });
}

// Trim, cap length, and neutralise spreadsheet formula injection (=, +, -, @).
function clean_(v, max) {
  let s = String(v == null ? '' : v).trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
