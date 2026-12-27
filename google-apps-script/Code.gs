/**
 * Mark Man Tailors — Booking, Custom Stitch, Seasonal Dispatch & Two-Way Calendar Sync
 * Deploy inside a Google Sheet (Extensions -> Apps Script -> Deploy -> Web app).
 *
 * - Execute as: Me
 * - Who has access: Anyone
 *
 * Tabs managed automatically inside your Google Spreadsheet:
 *   1) "All Requests"            -> Fittings, Callbacks, Custom Stitch Briefs, Swatch Advisories
 *   2) "Seasonal Cloth Dispatch" -> Footer invitation email subscribers
 *
 * Tip: Run "beautifyExistingSheets" once from the Apps Script toolbar to restyle any older rows.
 */

const TIMEZONE = 'Asia/Kolkata';
const FOLDER_NAME = 'Mark Man Tailors — Design References';
const SHEET_NAME = 'All Requests';
const DISPATCH_SHEET_NAME = 'Seasonal Cloth Dispatch';
const SLOT_LABELS = ['11:00 AM', '12:30 PM', '02:30 PM', '04:30 PM', '06:30 PM', '07:30 PM'];
const SLOT_DURATION_MINUTES = 60;
const ATELIER_LOCATION =
  'Mark Man Tailors, 119/195, Gumti No. 5, Shop No. 7, Darshan Purwa, Kanpur - 208012';
const ATELIER_MAP_URL = 'https://maps.app.goo.gl/Pei7Nrmv9ooZg5pW7';

const REQUESTS_HEADERS = [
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

const REQUESTS_WIDTHS = [155, 95, 160, 165, 145, 195, 130, 225, 160, 180, 290, 210, 220];

const DISPATCH_HEADERS = [
  'Subscribed At (IST)',
  'Subscriber Email',
  'Invitation Scope',
  'Source',
  'Status',
];

const DISPATCH_WIDTHS = [170, 270, 240, 220, 120];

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
 * Handles both:
 *  - mode === 'dispatch' -> stores email in separate "Seasonal Cloth Dispatch" tab
 *  - mode === 'booking' | 'call' | 'custom' | 'swatches' -> stores in "All Requests" + Calendar
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(12000);

    const raw = (e && e.postData && e.postData.contents) || '{}';
    if (raw.length > 6500000) {
      return jsonResponse({ ok: false, error: 'Request payload is too large.' });
    }
    const data = JSON.parse(raw);
    const mode = String(data.mode || 'booking').trim();
    const ALLOWED_MODES = ['booking', 'call', 'custom', 'swatches', 'dispatch'];
    if (ALLOWED_MODES.indexOf(mode) === -1) {
      return jsonResponse({ ok: false, error: 'Unsupported request mode.' });
    }

    /* ---------- Branch A: Seasonal Cloth Dispatch Subscription ---------- */
    if (mode === 'dispatch') {
      const subEmail = truncate_(String(data.email || '').trim().toLowerCase(), 160);
      if (!subEmail || !isValidEmail_(subEmail)) {
        return jsonResponse({ ok: false, error: 'Please enter a valid email address.' });
      }

      const dispatchSheet = getOrCreateDispatchSheet_();
      const existingValues =
        dispatchSheet.getLastRow() > 1
          ? dispatchSheet.getRange(2, 2, dispatchSheet.getLastRow() - 1, 1).getValues()
          : [];
      const alreadyExists = existingValues.some(function (row) {
        return String(row[0] || '').trim().toLowerCase() === subEmail;
      });

      const timestamp = Utilities.formatDate(new Date(), TIMEZONE, 'yyyy-MM-dd HH:mm:ss');
      if (!alreadyExists) {
        const newRow = [
          timestamp,
          sanitizeCell_(subEmail),
          'Seasonal Mill Arrivals & Trunk Shows',
          'Website Footer',
          'Active',
        ];
        dispatchSheet.appendRow(newRow);
        styleDataRow_(dispatchSheet, dispatchSheet.getLastRow(), DISPATCH_HEADERS.length, 'dispatch');
        sendDispatchEmails_(subEmail, timestamp);
      }

      return jsonResponse({
        ok: true,
        alreadySubscribed: alreadyExists,
        sheet: DISPATCH_SHEET_NAME,
      });
    }

    /* ---------- Branch B: Booking / Callback / Custom Stitch / Swatches ---------- */
    const fullName = truncate_(String(data.fullName || '').trim(), 120);
    const phone = truncate_(String(data.phone || '').trim(), 30);
    const clientEmail = truncate_(String(data.email || '').trim(), 160);

    if (!fullName || !phone || phone.replace(/\D/g, '').length < 7) {
      return jsonResponse({ ok: false, error: 'Valid full name and phone/WhatsApp are required.' });
    }

    const rawRefId = String(data.refId || '').trim();
    const refId = /^MMT-[A-Z0-9]{4,12}$/i.test(rawRefId)
      ? rawRefId.toUpperCase()
      : 'MMT-' + Math.floor(1000 + Math.random() * 9000);
    const safeClientStatus = truncate_(String(data.clientStatus || 'New client'), 40);
    const safeOccasion = truncate_(String(data.occasion || ''), 120);
    const safeClothPref = truncate_(String(data.clothPref || ''), 120);
    const safeNotes = truncate_(String(data.notes || ''), 1500);
    let calendarStatus = 'N/A';
    let slotSummary = '';
    let meetLink = '';

    // 1. Clash-free Google Calendar Booking (Two-Way Invite when clientEmail is provided)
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
      const isVideo = data.visitType === 'video';
      const title = 'Mark Man Tailors — ' + visitLabel + ' (' + fullName + ')';
      const locationText = isVideo
        ? 'Video Consultation (Mark Man Tailors, Kanpur)'
        : ATELIER_LOCATION;
      const description = [
        'Reference ID: ' + refId,
        'Master Cutter: Mahesh Gupta · Mark Man Tailors',
        'Client: ' + fullName + ' (' + (data.clientStatus || 'New client') + ')',
        'Phone / WhatsApp: ' + phone,
        clientEmail ? 'Email: ' + clientEmail : '',
        'Appointment Type: ' + visitLabel,
        !isVideo ? 'Directions: ' + ATELIER_MAP_URL : '',
        data.notes ? 'Notes: ' + data.notes : '',
      ]
        .filter(Boolean)
        .join('\n');

      let createdWithAdvancedApi = false;
      if (isVideo && typeof Calendar !== 'undefined' && Calendar.Events) {
        try {
          const resource = {
            summary: title,
            location: locationText,
            description: description,
            start: { dateTime: range.start.toISOString(), timeZone: TIMEZONE },
            end: { dateTime: range.end.toISOString(), timeZone: TIMEZONE },
            attendees: clientEmail ? [{ email: clientEmail }] : [],
            conferenceData: {
              createRequest: {
                requestId: refId + '-' + Date.now(),
                conferenceSolutionKey: { type: 'hangoutsMeet' },
              },
            },
          };
          const created = Calendar.Events.insert(resource, 'primary', {
            conferenceDataVersion: 1,
            sendUpdates: clientEmail ? 'all' : 'none',
          });
          meetLink = created.hangoutLink || '';
          createdWithAdvancedApi = true;
        } catch (_) {
          createdWithAdvancedApi = false;
        }
      }

      if (!createdWithAdvancedApi) {
        const cal = CalendarApp.getDefaultCalendar();
        const options = {
          description: description,
          location: locationText,
        };
        if (clientEmail && isValidEmail_(clientEmail)) {
          options.guests = clientEmail;
          options.sendInvites = true;
        }
        const event = cal.createEvent(title, range.start, range.end, options);
        event.addPopupReminder(60);
        event.addEmailReminder(180);
      }

      calendarStatus =
        clientEmail && isValidEmail_(clientEmail)
          ? 'Booked & Calendar Invite Sent to Client'
          : 'Booked on Atelier Calendar';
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

    // 3. Log request into beautified "All Requests" sheet (formula-injection protected)
    const sheet = getOrCreateSheet_();
    const timestamp = Utilities.formatDate(new Date(), TIMEZONE, 'yyyy-MM-dd HH:mm:ss');
    sheet.appendRow([
      timestamp,
      sanitizeCell_(refId),
      sanitizeCell_(modeLabel_(mode)),
      sanitizeCell_(fullName),
      sanitizeCell_(phone),
      sanitizeCell_(clientEmail),
      sanitizeCell_(safeClientStatus),
      sanitizeCell_(slotSummary),
      sanitizeCell_(safeOccasion),
      sanitizeCell_(safeClothPref),
      sanitizeCell_(safeNotes),
      driveFileUrl,
      calendarStatus,
    ]);
    styleDataRow_(sheet, sheet.getLastRow(), REQUESTS_HEADERS.length, 'requests');

    // 4. Send email alerts to owner and (if provided) confirmation email to client
    const info = {
      timestamp: timestamp,
      refId: refId,
      mode: modeLabel_(mode),
      rawMode: mode,
      fullName: fullName,
      phone: phone,
      email: clientEmail,
      clientStatus: safeClientStatus,
      slotSummary: slotSummary,
      occasion: safeOccasion,
      clothPref: safeClothPref,
      notes: safeNotes,
      driveFileUrl: driveFileUrl,
      calendarStatus: calendarStatus,
      meetLink: meetLink,
    };

    sendOwnerNotification_(info);
    if (clientEmail && isValidEmail_(clientEmail)) {
      sendClientConfirmation_(info);
    }

    return jsonResponse({
      ok: true,
      refId: refId,
      calendarStatus: calendarStatus,
      driveFileUrl: driveFileUrl,
      meetLink: meetLink,
      clientInvited: Boolean(clientEmail && isValidEmail_(clientEmail)),
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  } finally {
    try {
      lock.releaseLock();
    } catch (_) {}
  }
}

/**
 * Manual helper: run once from Apps Script toolbar to beautify existing
 * "All Requests" rows and ensure "Seasonal Cloth Dispatch" tab exists & is styled.
 */
function beautifyExistingSheets() {
  const reqSheet = getOrCreateSheet_();
  styleHeaderAndColumns_(reqSheet, REQUESTS_HEADERS, REQUESTS_WIDTHS);
  const reqRows = reqSheet.getLastRow();
  for (var r = 2; r <= reqRows; r++) {
    styleDataRow_(reqSheet, r, REQUESTS_HEADERS.length, 'requests');
  }
  if (reqRows > 1) {
    reqSheet.autoResizeRows(2, reqRows - 1);
  }

  const dispSheet = getOrCreateDispatchSheet_();
  styleHeaderAndColumns_(dispSheet, DISPATCH_HEADERS, DISPATCH_WIDTHS);
  const dispRows = dispSheet.getLastRow();
  for (var d = 2; d <= dispRows; d++) {
    styleDataRow_(dispSheet, d, DISPATCH_HEADERS.length, 'dispatch');
  }
  if (dispRows > 1) {
    dispSheet.autoResizeRows(2, dispRows - 1);
  }
}

/* ---------- Sheet Formatting Helpers ---------- */

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(REQUESTS_HEADERS);
    styleHeaderAndColumns_(sheet, REQUESTS_HEADERS, REQUESTS_WIDTHS);
  } else if (sheet.getLastRow() === 0) {
    sheet.appendRow(REQUESTS_HEADERS);
    styleHeaderAndColumns_(sheet, REQUESTS_HEADERS, REQUESTS_WIDTHS);
  }
  return sheet;
}

function getOrCreateDispatchSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(DISPATCH_SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(DISPATCH_SHEET_NAME);
    sheet.appendRow(DISPATCH_HEADERS);
    styleHeaderAndColumns_(sheet, DISPATCH_HEADERS, DISPATCH_WIDTHS);
  } else if (sheet.getLastRow() === 0) {
    sheet.appendRow(DISPATCH_HEADERS);
    styleHeaderAndColumns_(sheet, DISPATCH_HEADERS, DISPATCH_WIDTHS);
  }
  return sheet;
}

function styleHeaderAndColumns_(sheet, headers, widths) {
  const cols = headers.length;
  const headerRange = sheet.getRange(1, 1, 1, cols);
  headerRange
    .setBackground('#1A1714')
    .setFontColor('#FAF8F3')
    .setFontFamily('Plus Jakarta Sans')
    .setFontSize(10)
    .setFontWeight('bold')
    .setVerticalAlignment('middle')
    .setHorizontalAlignment('left')
    .setBorder(false, false, true, false, false, false, '#9B7843', SpreadsheetApp.BorderStyle.SOLID_MEDIUM);

  sheet.setRowHeight(1, 36);
  sheet.setFrozenRows(1);

  for (var c = 0; c < widths.length; c++) {
    sheet.setColumnWidth(c + 1, widths[c]);
  }

  if (!sheet.getFilter()) {
    sheet.getRange(1, 1, Math.max(sheet.getLastRow(), 1), cols).createFilter();
  }
}

function styleDataRow_(sheet, rowIdx, colCount, kind) {
  const rowRange = sheet.getRange(rowIdx, 1, 1, colCount);
  const bg = rowIdx % 2 === 0 ? '#FAF8F3' : '#F3EFE6';
  rowRange
    .setBackground(bg)
    .setFontColor('#1A1714')
    .setFontFamily('Plus Jakarta Sans')
    .setFontSize(10)
    .setVerticalAlignment('middle')
    .setWrap(true)
    .setBorder(true, true, true, true, true, true, '#E2DACB', SpreadsheetApp.BorderStyle.SOLID);

  sheet.autoResizeRows(rowIdx, 1);
  if (sheet.getRowHeight(rowIdx) < 32) {
    sheet.setRowHeight(rowIdx, 32);
  }

  if (kind === 'requests') {
    // Highlight Ref ID in antique gold
    sheet.getRange(rowIdx, 2).setFontWeight('bold').setFontColor('#9B7843');

    // Subtle badge tint for Request Type (col 3)
    const reqType = String(sheet.getRange(rowIdx, 3).getValue() || '');
    const typeCell = sheet.getRange(rowIdx, 3).setFontWeight('bold');
    if (reqType.indexOf('Fitting') !== -1) {
      typeCell.setBackground('#EFE4CE');
    } else if (reqType.indexOf('Custom Stitch') !== -1) {
      typeCell.setBackground('#EAE0D2');
    } else if (reqType.indexOf('Callback') !== -1) {
      typeCell.setBackground('#E8ECE6');
    }

    // Subtle status tint for Calendar Status (col 13)
    const calStatus = String(sheet.getRange(rowIdx, 13).getValue() || '');
    if (calStatus.indexOf('Booked') !== -1) {
      sheet.getRange(rowIdx, 13).setBackground('#E6EFE7').setFontColor('#22543D').setFontWeight('bold');
    }
  } else if (kind === 'dispatch') {
    sheet.getRange(rowIdx, 2).setFontWeight('bold');
    sheet.getRange(rowIdx, 5).setBackground('#E6EFE7').setFontColor('#22543D').setFontWeight('bold');
  }
}

/* ---------- Calendar & Utility Helpers ---------- */

function isValidEmail_(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function truncate_(val, maxLen) {
  return val.length > maxLen ? val.slice(0, maxLen) : val;
}

function sanitizeCell_(val) {
  const s = String(val || '');
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function stripNewlines_(val) {
  return String(val || '').replace(/[\r\n]+/g, ' ').trim();
}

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

function saveReferenceImage_(fileName, dataUrl) {
  const match = String(dataUrl).match(/^data:(image\/(?:jpeg|png|webp));base64,(.+)$/i);
  if (!match) return '';
  const mimeType = match[1].toLowerCase();
  const bytes = Utilities.base64Decode(match[2]);
  if (bytes.length > 4.5 * 1024 * 1024) return '';
  const cleanName = String(fileName || 'reference.jpg')
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .slice(0, 80);
  const blob = Utilities.newBlob(bytes, mimeType, cleanName);

  const folders = DriveApp.getFoldersByName(FOLDER_NAME);
  const folder = folders.hasNext() ? folders.next() : DriveApp.createFolder(FOLDER_NAME);
  const file = folder.createFile(blob);
  return file.getUrl();
}

function sendOwnerNotification_(info) {
  const ownerEmail = Session.getEffectiveUser().getEmail();
  if (!ownerEmail) return;

  const subject = stripNewlines_(
    '[Mark Man Tailors] ' + info.mode + ' — ' + info.fullName + ' (' + info.refId + ')'
  );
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
    info.meetLink ? 'Google Meet Link: ' + info.meetLink : '',
    'Calendar Status: ' + info.calendarStatus,
  ]
    .filter(Boolean)
    .join('\n');

  MailApp.sendEmail(ownerEmail, subject, body);
}

function sendClientConfirmation_(info) {
  const subject = 'Mark Man Tailors — Your ' + info.mode + ' (' + info.refId + ')';
  const body = [
    'Namaste ' + info.fullName + ',',
    '',
    'Thank you for reaching out to Mark Man Tailors (Master Cutter Mahesh Gupta).',
    'Your request has been received with the details below:',
    '',
    'Reference ID: ' + info.refId,
    'Type: ' + info.mode,
    info.slotSummary ? 'Schedule / Summary: ' + info.slotSummary : '',
    info.meetLink ? 'Video Consultation Meet Link: ' + info.meetLink : '',
    info.notes ? 'Notes: ' + info.notes : '',
    '',
    info.rawMode === 'booking'
      ? 'A Google Calendar invitation has also been sent to your email so it stays saved on your calendar.'
      : 'Master Cutter Mahesh Gupta will review your request and connect with you shortly.',
    '',
    'Atelier Address:',
    ATELIER_LOCATION,
    'Directions: ' + ATELIER_MAP_URL,
    '',
    'Warm regards,',
    'Mark Man Tailors · Kanpur',
  ]
    .filter(Boolean)
    .join('\n');

  MailApp.sendEmail(info.email, subject, body);
}

function sendDispatchEmails_(subscriberEmail, timestamp) {
  const ownerEmail = Session.getEffectiveUser().getEmail();
  if (ownerEmail) {
    MailApp.sendEmail(
      ownerEmail,
      '[Mark Man Tailors] New Seasonal Cloth Dispatch Subscriber',
      [
        'A visitor joined your Seasonal Mill Arrivals & Trunk Shows invitation list:',
        '',
        'Email: ' + subscriberEmail,
        'Subscribed At: ' + timestamp + ' IST',
        'Saved in Google Sheet tab: ' + DISPATCH_SHEET_NAME,
      ].join('\n')
    );
  }

  MailApp.sendEmail(
    subscriberEmail,
    'Welcome to Mark Man Tailors — Seasonal Cloth Dispatch',
    [
      'Namaste,',
      '',
      'Thank you for joining the Mark Man Tailors seasonal cloth & trunk show list.',
      'You will receive private invitations when new imported European, British, Irish, and Japanese fabric bolts arrive at our Kanpur atelier.',
      '',
      'Visit Us:',
      ATELIER_LOCATION,
      'Directions: ' + ATELIER_MAP_URL,
      '',
      'Warm regards,',
      'Mahesh Gupta · Mark Man Tailors, Kanpur',
    ].join('\n')
  );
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
