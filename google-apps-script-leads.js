const SHEET_NAME = "Leads";

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);

  try {
    const payload = JSON.parse(e.postData.contents || "{}");
    const sheet = getLeadSheet_();
    sheet.appendRow([
      new Date(),
      payload.name || "",
      payload.phone || "",
      payload.email || "",
      payload.city || "",
      payload.source || "",
      (payload.assessmentAnswers || []).join(" | "),
      payload.userAgent || "",
      payload.submittedAt || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(error) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function getLeadSheet_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Captured At",
      "Name",
      "Phone",
      "Email",
      "City",
      "Source",
      "Assessment Answers",
      "User Agent",
      "Submitted At"
    ]);
  }

  return sheet;
}
