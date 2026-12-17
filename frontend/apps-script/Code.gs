var SHEET_NAME = 'Enquiries';
var DRIVE_FOLDER_NAME = 'MM_Engineering_RFQ_Drawings';
var RECIPIENT_EMAIL = 'mmeworks10@gmail.com';
var MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB
var ALLOWED_MIME_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Prevent Google Sheets formula injection by prefixing leading formula characters.
 */
function sanitizeCell(value) {
  var str = String(value == null ? '' : value).trim();
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function getOrCreateSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      'Timestamp (IST)',
      'Reference ID',
      'Source',
      'Name',
      'Company',
      'Email',
      'Phone',
      'Enquiry Type',
      'Category',
      'Material',
      'Dimensions / Specs',
      'Quantity',
      'Notes',
      'Drawing File (Private Drive)'
    ]);
  }
  return sheet;
}

function getOrCreateFolder() {
  var folders = DriveApp.getFoldersByName(DRIVE_FOLDER_NAME);
  var folder = folders.hasNext() ? folders.next() : DriveApp.createFolder(DRIVE_FOLDER_NAME);
  folder.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);
  return folder;
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: 'Empty request body.' });
    }

    var data = JSON.parse(e.postData.contents);

    // Silently ignore honeypot spam submissions
    if (data.honeypot && String(data.honeypot).trim() !== '') {
      return jsonResponse({ ok: true, refId: 'MM-RECEIVED' });
    }

    // Validate required fields
    var required = ['name', 'company', 'email', 'phone', 'quantity'];
    for (var i = 0; i < required.length; i++) {
      if (!data[required[i]] || String(data[required[i]]).trim() === '') {
        return jsonResponse({ ok: false, error: 'Missing required field: ' + required[i] });
      }
    }

    if (String(data.email).indexOf('@') === -1) {
      return jsonResponse({ ok: false, error: 'Invalid email address.' });
    }

    // Validate and save optional drawing upload
    var blob = null;
    var driveFileUrl = '';
    if (data.file && data.file.base64) {
      var mimeType = String(data.file.mimeType || '');
      if (ALLOWED_MIME_TYPES.indexOf(mimeType) === -1) {
        return jsonResponse({ ok: false, error: 'Unsupported file type. Only PDF, JPG, and PNG are allowed.' });
      }

      var bytes = Utilities.base64Decode(String(data.file.base64));
      if (bytes.length > MAX_FILE_BYTES) {
        return jsonResponse({ ok: false, error: 'File exceeds the 5 MB limit.' });
      }

      var safeName = String(data.file.name || 'drawing').replace(/[^a-zA-Z0-9._-]/g, '_');
      blob = Utilities.newBlob(bytes, mimeType, safeName);
    }

    var timestamp = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss');
    var refId =
      'MM-' +
      Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyMMdd') +
      '-' +
      Utilities.getUuid().slice(0, 4).toUpperCase();

    if (blob) {
      var folder = getOrCreateFolder();
      var savedFile = folder.createFile(blob.copyBlob().setName(refId + '_' + blob.getName()));
      savedFile.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);
      driveFileUrl = savedFile.getUrl();
    }

    var sheet = getOrCreateSheet();
    sheet.appendRow([
      timestamp,
      refId,
      sanitizeCell(data.source || 'website'),
      sanitizeCell(data.name),
      sanitizeCell(data.company),
      sanitizeCell(data.email),
      sanitizeCell(data.phone),
      sanitizeCell(data.enquiryType || ''),
      sanitizeCell(data.category || ''),
      sanitizeCell(data.material || ''),
      sanitizeCell(data.specs || ''),
      sanitizeCell(data.quantity),
      sanitizeCell(data.notes || ''),
      driveFileUrl
    ]);

    var emailBody = [
      'New RFQ Enquiry Received (' + refId + ')',
      '----------------------------------------',
      'Source: ' + (data.source || 'website'),
      'Name: ' + data.name,
      'Company: ' + data.company,
      'Email: ' + data.email,
      'Phone: ' + data.phone,
      'Enquiry Type: ' + (data.enquiryType || '-'),
      'Category: ' + (data.category || '-'),
      'Material: ' + (data.material || '-'),
      'Dimensions / Specs: ' + (data.specs || '-'),
      'Quantity: ' + data.quantity,
      'Notes: ' + (data.notes || '-'),
      driveFileUrl ? 'Private Drive File: ' + driveFileUrl : 'Drawing Attached: None'
    ].join('\n');

    var mailOptions = {
      to: RECIPIENT_EMAIL,
      subject: '[MM Engineering RFQ] ' + refId + ' - ' + data.company,
      body: emailBody,
      replyTo: String(data.email).trim()
    };
    if (blob) {
      mailOptions.attachments = [blob];
    }

    MailApp.sendEmail(mailOptions);

    return jsonResponse({ ok: true, refId: refId });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: 'Server error processing enquiry. Please email mmeworks10@gmail.com.'
    });
  }
}
