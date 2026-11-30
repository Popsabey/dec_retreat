/**
 * ============================================================================
 * Gospel Labour Ministry - Special December Retreat Registration Backend
 * Google Apps Script Web App (Code.gs)
 * ============================================================================
 * 
 * Instructions to Update Google Apps Script Deployment:
 * 1. Open the Google Spreadsheet connected to your retreat registration.
 * 2. In the top menu, go to: Extensions > Apps Script.
 * 3. Replace the contents of Code.gs with this code.
 * 4. Click the Save icon (floppy disk).
 * 5. Click the blue "Deploy" button at the top right > "Manage deployments".
 * 6. Click the Edit (pencil) icon next to your active Web App deployment.
 * 7. Under "Version", select "New version".
 * 8. Click "Deploy".
 * 9. Your existing Web App URL will remain exactly the same, but will now run this updated script!
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  // Prevent concurrent write collisions
  lock.tryLock(30000);

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return createJsonResponse({ success: false, message: "No data received" });
    }

    var data;
    try {
      data = JSON.parse(e.postData.contents);
    } catch (err) {
      return createJsonResponse({ success: false, message: "Invalid JSON format: " + err.message });
    }

    // -------------------------------------------------------------
    // BACKEND VALIDATION
    // -------------------------------------------------------------
    if (!data.fullName || String(data.fullName).trim().length < 2) {
      return createJsonResponse({ success: false, message: "Full Name is required (min 2 characters)." });
    }

    if (!data.gender || (data.gender !== "Male" && data.gender !== "Female")) {
      return createJsonResponse({ success: false, message: "Gender is required (Male or Female)." });
    }

    if (!data.churchMember || (data.churchMember !== "Yes" && data.churchMember !== "No")) {
      return createJsonResponse({ success: false, message: "Please specify if you are a church member (Yes or No)." });
    }

    if (!data.firstTime || (data.firstTime !== "Yes" && data.firstTime !== "No")) {
      return createJsonResponse({ success: false, message: "Please specify if this is your first time attending (Yes or No)." });
    }

    if (!data.phone || String(data.phone).trim().length < 7) {
      return createJsonResponse({ success: false, message: "A valid WhatsApp Phone Number is required." });
    }

    if (!data.email || String(data.email).indexOf("@") === -1) {
      return createJsonResponse({ success: false, message: "A valid Email Address is required." });
    }

    if (!data.address || String(data.address).trim().length < 5) {
      return createJsonResponse({ success: false, message: "Residential Address is required." });
    }

    if (!data.schoolOrWork || (data.schoolOrWork !== "Student" && data.schoolOrWork !== "Working")) {
      return createJsonResponse({ success: false, message: "School or Work selection is required." });
    }

    if (!data.departmentOrParastatal || String(data.departmentOrParastatal).trim().length === 0) {
      return createJsonResponse({ success: false, message: "Department or Parastatal is required." });
    }

    // -------------------------------------------------------------
    // SPREADSHEET APPEND OPERATION
    // -------------------------------------------------------------
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getActiveSheet();

    // Ensure header row exists and includes "Church Member?" and "First Time?" appended at the end
    ensureColumnsExist(sheet);

    // Row mapping:
    // Columns 1-11: Existing registration columns (Order preserved)
    // Columns 12-13: Appended new columns
    var timestamp = new Date();
    var newRow = [
      timestamp,                                              // 1. Timestamp
      String(data.fullName).trim(),                          // 2. Full Name
      String(data.gender).trim(),                            // 3. Gender
      String(data.phone).trim(),                             // 4. WhatsApp Phone
      String(data.email).trim(),                             // 5. Email Address
      String(data.address).trim(),                           // 6. Residential Address
      String(data.schoolOrWork).trim(),                      // 7. School or Work
      String(data.departmentOrParastatal).trim(),            // 8. Department / Parastatal
      data.schoolOrWorkName ? String(data.schoolOrWorkName).trim() : "", // 9. School / Workplace Name
      data.pastorName ? String(data.pastorName).trim() : "",             // 10. Pastor's Name
      data.invitedBy ? String(data.invitedBy).trim() : "",               // 11. Details of Inviter
      String(data.churchMember).trim(),                      // 12. Church Member? (Appended)
      String(data.firstTime).trim()                          // 13. First Time? (Appended)
    ];

    sheet.appendRow(newRow);

    return createJsonResponse({
      success: true,
      message: "Registration received"
    });

  } catch (err) {
    return createJsonResponse({
      success: false,
      message: err.toString()
    });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Ensures headers exist and appends "Church Member?" and "First Time?" after existing columns
 */
function ensureColumnsExist(sheet) {
  var defaultHeaders = [
    "Timestamp",
    "Full Name",
    "Gender",
    "WhatsApp Phone",
    "Email Address",
    "Residential Address",
    "School or Work",
    "Department / Parastatal",
    "School / Workplace Name",
    "Pastor's Name",
    "Details of Inviter",
    "Church Member?",
    "First Time?"
  ];

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(defaultHeaders);
    sheet.getRange(1, 1, 1, defaultHeaders.length).setFontWeight("bold");
    return;
  }

  // If header row already exists, check if new columns are present
  var currentHeaders = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), 1)).getValues()[0];
  var headersMap = {};
  for (var i = 0; i < currentHeaders.length; i++) {
    headersMap[String(currentHeaders[i]).trim().toLowerCase()] = i + 1;
  }

  var lastCol = sheet.getLastColumn();
  if (!headersMap["church member?"] && !headersMap["church member"]) {
    lastCol++;
    sheet.getRange(1, lastCol).setValue("Church Member?").setFontWeight("bold");
  }

  if (!headersMap["first time?"] && !headersMap["first time"]) {
    lastCol++;
    sheet.getRange(1, lastCol).setValue("First Time?").setFontWeight("bold");
  }
}

/**
 * Builds JSON response with CORS compatibility
 */
function createJsonResponse(outputObject) {
  return ContentService
    .createTextOutput(JSON.stringify(outputObject))
    .setMimeType(ContentService.MimeType.JSON);
}
