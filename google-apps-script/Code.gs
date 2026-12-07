/**
 * Mark Man Tailors — Booking, Custom Stitch & Two-Way Calendar Sync
 * Deploy inside a Google Sheet (Extensions -> Apps Script -> Deploy -> Web app).
 *
 * - Execute as: Me
 * - Who has access: Anyone
 *
 * Optional: In Apps Script left sidebar, click "Services +" -> "Google Calendar API" -> Add
 * to automatically attach a real Google Meet link to Video Consultation bookings.
 */

const TIMEZONE = 'Asia/Kolkata';
const FOLDER_NAME = 'Mark Man Tailors — Design References';
const SHEET_NAME = 'All Requests';
const SLOT_LABELS = ['11:00 AM', '12:30 PM', '02:30 PM', '04:30 PM', '06:30 PM', '07:30 PM'];
const SLOT_DURATION_MINUTES = 60;
const ATELIER_LOCATION =
  'Mark Man Tailors, 119/195, Gumti No. 5, Shop No. 7, Darshan Purwa, Kanpur - 208012';
const ATELIER_MAP_URL = 'https://maps.app.goo.gl/Pei7Nrmv9ooZg5pW7';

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
 * uploads optional Custom Stitch image to Google Drive, creates Google Calendar event
 * on BOTH owner and client calendars (when email provided), and emails both parties.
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
    const clientEmail = String(data.email || '').trim();

    if (!fullName || !phone) {
      return jsonResponse({ ok: false, error: 'Full name and phone/WhatsApp are required.' });
    }

    const refId = data.refId || 'MMT-' + Math.floor(1000 + Math.random() * 9000);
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

      // Try creating with Google Meet link for Video Consultation if Advanced Calendar service is enabled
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

    // 3. Log request into Google Sheet
    const sheet = getOrCreateSheet_();
    const timestamp = Utilities.formatDate(new Date(), TIMEZONE, 'yyyy-MM-dd HH:mm:ss');
    sheet.appendRow([
      timestamp,
      refId,
      modeLabel_(mode),
      fullName,
      phone,
      clientEmail,
      data.clientStatus || 'New client',
      slotSummary,
      data.occasion || '',
      data.clothPref || '',
      data.notes || '',
      driveFileUrl,
      calendarStatus,
    ]);

    // 4. Send email alerts to owner and (if provided) confirmation email to client
    const info = {
      timestamp: timestamp,
      refId: refId,
      mode: modeLabel_(mode),
      rawMode: mode,
      fullName: fullName,
      phone: phone,
      email: clientEmail,
      clientStatus: data.clientStatus || 'New client',
      slotSummary: slotSummary,
      occasion: data.occasion || '',
      clothPref: data.clothPref || '',
      notes: data.notes || '',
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

/* ---------- Helper Functions ---------- */

function isValidEmail_(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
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
