/**
 * Mark Man Tailors — Booking, Custom Stitch & Real-Time Calendar Sync
 * Deploy inside a Google Sheet (Extensions -> Apps Script -> Deploy -> Web app).
 *
 * - Execute as: Me
 * - Who has access: Anyone
 *
 * Automatically uses the deploying Google account's Calendar, Drive, and Gmail,
 * making ownership handoff effortless (just File -> Make a copy under the new owner's Gmail).
 */

const TIMEZONE = 'Asia/Kolkata';
const FOLDER_NAME = 'Mark Man Tailors — Design References';
const SHEET_NAME = 'All Requests';
const SLOT_LABELS = ['11:00 AM', '12:30 PM', '02:30 PM', '04:30 PM', '06:30 PM', '07:30 PM'];
const SLOT_DURATION_MINUTES = 60;

/**
 * GET ?date=YYYY-MM-DD
 * Returns already-booked time slots on that date from Google Calendar.
 */
function doGet(e) {
  try {
    const dateStr = (e && e.parameter && e.parameter.date) || '';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
      return jsonResponse({ ok: false, error: 'Missing or invalid date (YYYY-MM-DD)' });
    }

    const bookedSlots = getBookedSlotsForDate_(dateStr);
    return jsonResponse({
      ok: true,
      date: dateStr,
      timezone: TIMEZONE,
      bookedSlots: bookedSlots,
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

/**
 * POST (sent as text/plain JSON to avoid CORS preflight)
 * Validates calendar availability with LockService, logs to Google Sheet,
 * uploads optional Custom Stitch image to Google Drive, creates Google Calendar event,
 * and sends an email notification.
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(12000);

    const raw = (e && e.postData && e.postData.contents) || '{}';
    const data = JSON.parse(raw);

    const mode = data.mode || 'booking';
    const fullName = String(data.fullName || '').trim();
    const phone = String(data.phone || '').trim();
    if (!fullName || !phone) {
      return jsonResponse({ ok: false, error: 'Full name and phone/WhatsApp are required.' });
    }

    const refId = data.refId || 'MMT-' + Math.floor(1000 + Math.random() * 9000);
    let calendarStatus = 'N/A';
    let slotSummary = '';

    // 1. Clash-free Google Calendar Booking for fittings (and optional calls)
    if (mode === 'booking') {
      const dateStr = String(data.date || '');
      const timeLabel = String(data.time || '');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr) || !timeLabel) {
        return jsonResponse({ ok: false, error: 'Please choose a valid date and time slot.' });
      }

      const bookedNow = getBookedSlotsForDate_(dateStr);
      if (bookedNow.indexOf(timeLabel) !== -1) {
        return jsonResponse({
          ok: false,
          code: 'SLOT_TAKEN',
          bookedSlots: bookedNow,
          error: 'This slot was just booked by another client. Please choose an available slot.',
        });
      }

      const range = buildSlotRange_(dateStr, timeLabel);
      const visitLabel = data.visitTypeLabel || 'In-Atelier Fitting';
      const title = 'Mark Man Fitting: ' + fullName + ' (' + visitLabel + ')';
      const description = [
        'Reference ID: ' + refId,
        'Client: ' + fullName + ' (' + (data.clientStatus || 'New client') + ')',
        'Phone / WhatsApp: ' + phone,
        data.email ? 'Email: ' + data.email : '',
        'Visit Type: ' + visitLabel,
        data.notes ? 'Notes: ' + data.notes : '',
      ]
        .filter(Boolean)
        .join('\n');

      const cal = CalendarApp.getDefaultCalendar();
      const event = cal.createEvent(title, range.start, range.end, {
        description: description,
        location: 'Mark Man Tailors, 119/195, Gumti No. 5, Shop No. 7, Darshan Purwa, Kanpur',
      });
      event.addPopupReminder(60);
      event.addEmailReminder(180);

      calendarStatus = 'Booked on Google Calendar';
      slotSummary = dateStr + ' @ ' + timeLabel + ' (' + visitLabel + ')';
    } else if (mode === 'call') {
      slotSummary = 'Callback: ' + (data.callWindow || '') + ' · ' + (data.occasion || '');
    } else {
      slotSummary = (data.occasion || '') + ' · ' + (data.clothPref || '');
    }

    // 2. Save optional reference image to Google Drive
    let driveFileUrl = '';
    if (data.referenceImageBase64 && data.referenceImageName) {
      driveFileUrl = saveReferenceImage_(
        refId + '_' + data.referenceImageName,
        data.referenceImageBase64
      );
    }

    // 3. Log request into Google Sheet
    const sheet = getOrCreateSheet_();
    const timestamp = Utilities.formatDate(new Date(), TIMEZONE, 'yyyy-MM-dd HH:mm:ss');
    sheet.appendRow([
      timestamp,
      refId,
      modeLabel_(mode),
      fullName,
      phone,
      data.email || '',
      data.clientStatus || 'New client',
      slotSummary,
      data.occasion || '',
      data.clothPref || '',
      data.notes || '',
      driveFileUrl,
      calendarStatus,
    ]);

    // 4. Send instant email notification to the Sheet/Calendar owner
    sendOwnerNotification_({
      timestamp: timestamp,
      refId: refId,
      mode: modeLabel_(mode),
      fullName: fullName,
      phone: phone,
      email: data.email || '',
      clientStatus: data.clientStatus || 'New client',
      slotSummary: slotSummary,
      occasion: data.occasion || '',
      clothPref: data.clothPref || '',
      notes: data.notes || '',
      driveFileUrl: driveFileUrl,
      calendarStatus: calendarStatus,
    });

    return jsonResponse({
      ok: true,
      refId: refId,
      calendarStatus: calendarStatus,
      driveFileUrl: driveFileUrl,
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  } finally {
    try {
      lock.releaseLock();
    } catch (_) {}
  }
}

/* ---------- Helper Functions ---------- */

function getBookedSlotsForDate_(dateStr) {
  const cal = CalendarApp.getDefaultCalendar();
  const dayStart = parseIstDateTime_(dateStr, '00:00');
  const dayEnd = new Date(dayStart.getTime() + 24 * 60 * 60 * 1000);
  const events = cal.getEvents(dayStart, dayEnd);

  const booked = [];
  for (var i = 0; i < SLOT_LABELS.length; i++) {
    var label = SLOT_LABELS[i];
    var range = buildSlotRange_(dateStr, label);
    for (var j = 0; j < events.length; j++) {
      var ev = events[j];
      if (ev.isAllDayEvent()) continue;
      var evStart = ev.getStartTime().getTime();
      var evEnd = ev.getEndTime().getTime();
      // Overlap check: [slotStart, slotEnd) intersects [evStart, evEnd)
      if (evStart < range.end.getTime() && evEnd > range.start.getTime()) {
        booked.push(label);
        break;
      }
    }
  }
  return booked;
}

function buildSlotRange_(dateStr, timeLabel) {
  const parts = timeLabel.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!parts) throw new Error('Invalid time slot: ' + timeLabel);
  let hour = parseInt(parts[1], 10);
  const minute = parseInt(parts[2], 10);
  const ampm = parts[3].toUpperCase();
  if (ampm === 'PM' && hour !== 12) hour += 12;
  if (ampm === 'AM' && hour === 12) hour = 0;

  const hh = (hour < 10 ? '0' : '') + hour;
  const mm = (minute < 10 ? '0' : '') + minute;
  const start = parseIstDateTime_(dateStr, hh + ':' + mm);
  const end = new Date(start.getTime() + SLOT_DURATION_MINUTES * 60 * 1000);
  return { start: start, end: end };
}

function parseIstDateTime_(dateStr, hhmm) {
  return new Date(dateStr + 'T' + hhmm + ':00+05:30');
}

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    const headers = [
      'Timestamp (IST)',
      'Ref ID',
      'Request Type',
      'Client Name',
      'Phone / WhatsApp',
      'Email',
      'Client Status',
      'Schedule / Summary',
      'Occasion',
      'Cloth Preference',
      'Design Notes',
      'Reference Image (Drive)',
      'Calendar Status',
    ];
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold').setBackground('#F3EFE6');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function saveReferenceImage_(fileName, dataUrl) {
  const match = String(dataUrl).match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (!match) return '';
  const mimeType = match[1];
  const bytes = Utilities.base64Decode(match[2]);
  const blob = Utilities.newBlob(bytes, mimeType, fileName);

  const folders = DriveApp.getFoldersByName(FOLDER_NAME);
  const folder = folders.hasNext() ? folders.next() : DriveApp.createFolder(FOLDER_NAME);
  const file = folder.createFile(blob);
  return file.getUrl();
}

function sendOwnerNotification_(info) {
  const ownerEmail = Session.getEffectiveUser().getEmail();
  if (!ownerEmail) return;

  const subject = '[Mark Man Tailors] ' + info.mode + ' — ' + info.fullName + ' (' + info.refId + ')';
  const body = [
    'New request received from Mark Man Tailors website:',
    '',
    'Reference ID: ' + info.refId,
    'Received At: ' + info.timestamp + ' IST',
    'Request Type: ' + info.mode,
    'Client Name: ' + info.fullName + ' (' + info.clientStatus + ')',
    'Phone / WhatsApp: ' + info.phone,
    info.email ? 'Email: ' + info.email : '',
    info.slotSummary ? 'Schedule / Details: ' + info.slotSummary : '',
    info.occasion ? 'Occasion: ' + info.occasion : '',
    info.clothPref ? 'Cloth Preference: ' + info.clothPref : '',
    info.notes ? 'Design Notes: ' + info.notes : '',
    info.driveFileUrl ? 'Uploaded Reference Image: ' + info.driveFileUrl : '',
    'Calendar Status: ' + info.calendarStatus,
  ]
    .filter(Boolean)
    .join('\n');

  MailApp.sendEmail(ownerEmail, subject, body);
}

function modeLabel_(mode) {
  if (mode === 'booking') return 'Fitting Appointment';
  if (mode === 'call') return 'Callback Request';
  if (mode === 'custom') return 'Custom Stitch Brief';
  if (mode === 'swatches') return 'Swatch Advisory';
  return mode;
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
