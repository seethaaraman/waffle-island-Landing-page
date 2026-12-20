/**
 * Waffle Island — Google Sheets Lead Receiver (Google Apps Script)
 *
 * One-time setup (~2 minutes):
 * 1. Open https://sheets.google.com and create a new spreadsheet (e.g. "Waffle Island Leads").
 * 2. Go to Extensions -> Apps Script, delete any starter code, and paste this entire file.
 * 3. Optional: Set NOTIFY_EMAIL below if you also want email notifications (free Gmail quota: 100/day).
 * 4. Click Deploy -> New deployment -> Select type: Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Click Deploy, authorize permissions, and copy the Web App URL (https://script.google.com/macros/s/.../exec).
 * 6. For real server-side IP rate limiting (max 2 fills per IP/24h), add to Vercel / server env:
 *    LEAD_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_ID/exec
 *    LEAD_WEBHOOK_SECRET=any-long-random-string
 */

const NOTIFY_EMAIL = ''; // Optional: e.g. 'waffleislandpdy@gmail.com'
const WEBHOOK_SECRET = ''; // Optional: match LEAD_WEBHOOK_SECRET in server env to block direct calls
const MAX_SUBMISSIONS_PER_IP = 2;
const IP_WINDOW_MS = 24 * 60 * 60 * 1000;
const TIMEZONE = 'Asia/Kolkata';

const SHEET_CONFIG = {
  events: {
    sheetName: 'Events',
    headers: [
      'Timestamp (IST)',
      'Full Name',
      'Contact Number',
      'Event Date',
      'Location / City',
      'Event Type',
      'Comments & Guest Count',
      'Source URL',
    ],
    mapRow: function (data, timestamp) {
      return [
        timestamp,
        data.name || '',
        data.phone || '',
        data.eventDate || '',
        data.location || '',
        data.eventType || '',
        data.comments || '',
        data.sourceUrl || '',
      ];
    },
  },
  franchise: {
    sheetName: 'Franchise',
    headers: [
      'Timestamp (IST)',
      'Full Name',
      'Email',
      'Phone',
      'Current City',
      'Operator Role',
      'Involvement / Duties',
      'Social / Website',
      'Education',
      'Food / Hospitality Exp',
      'Prior Business / Franchise',
      'Career Summary',
      'Annual Income Bracket',
      'Preferred Territory / City',
      'Preferred Store Format',
      'Space Availability',
      'Available Space (sq ft)',
      'Launch Timeline',
      'Additional Notes',
      'Source URL',
    ],
    mapRow: function (data, timestamp) {
      return [
        timestamp,
        data.fullName || '',
        data.email || '',
        data.phone || '',
        data.currentCity || '',
        data.operatorRole || '',
        data.involvement || '',
        data.socialUrl || '',
        data.education || '',
        data.hospitalityExp || '',
        data.priorFranchise || '',
        data.businessCareer || '',
        data.annualIncome || '',
        data.targetCity || '',
        data.storeFormat || '',
        data.propertyStatus || '',
        data.spaceArea || '',
        data.timeline || '',
        data.notes || '',
        data.sourceUrl || '',
      ];
    },
  },
};

function hashIp_(ip) {
  var bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(ip));
  return bytes
    .map(function (b) {
      var hex = (b < 0 ? b + 256 : b).toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    })
    .join('')
    .slice(0, 24);
}

function checkAndRecordIpLimit_(clientIp) {
  if (!clientIp || clientIp === 'unknown') {
    return { allowed: true, remaining: MAX_SUBMISSIONS_PER_IP };
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    var props = PropertiesService.getScriptProperties();
    var key = 'ip_' + hashIp_(clientIp);
    var now = Date.now();
    var existing = [];
    var raw = props.getProperty(key);
    if (raw) {
      try {
        existing = JSON.parse(raw);
      } catch (_parseErr) {
        existing = [];
      }
    }

    var recent = existing.filter(function (ts) {
      return typeof ts === 'number' && now - ts < IP_WINDOW_MS;
    });

    if (recent.length >= MAX_SUBMISSIONS_PER_IP) {
      props.setProperty(key, JSON.stringify(recent));
      return { allowed: false, remaining: 0 };
    }

    recent.push(now);
    props.setProperty(key, JSON.stringify(recent));

    // Prune stale IP keys opportunistically so ScriptProperties stays compact.
    var allProps = props.getProperties();
    Object.keys(allProps).forEach(function (propKey) {
      if (propKey.indexOf('ip_') !== 0) return;
      try {
        var list = JSON.parse(allProps[propKey]);
        if (!Array.isArray(list) || list.every(function (ts) { return now - ts >= IP_WINDOW_MS; })) {
          props.deleteProperty(propKey);
        }
      } catch (_err) {
        props.deleteProperty(propKey);
      }
    });

    return { allowed: true, remaining: MAX_SUBMISSIONS_PER_IP - recent.length };
  } finally {
    lock.releaseLock();
  }
}

function safeCellForSheet_(value) {
  var str = value === null || value === undefined ? '' : String(value);
  // Prefix leading +, =, -, or @ with an apostrophe so Google Sheets stores phone numbers as plain text instead of #ERROR! formulas.
  if (/^[=+\-@]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function doPost(e) {
  try {
    var rawBody = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var data = JSON.parse(rawBody);

    // Optional shared secret check: prevents attackers from calling the Apps Script URL directly.
    if (WEBHOOK_SECRET && data.webhookSecret !== WEBHOOK_SECRET) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: 'Unauthorized webhook request.' })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    // Honeypot spam filter: silently ignore automated bot submissions.
    if (data.botField && String(data.botField).trim()) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: true, skipped: true })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    // Enforce persistent max 2 submissions per IP per 24 hours across Events + Franchise.
    var limitCheck = checkAndRecordIpLimit_(data.clientIp);
    if (!limitCheck.allowed) {
      return ContentService.createTextOutput(
        JSON.stringify({
          ok: false,
          rateLimited: true,
          remaining: 0,
          error:
            'Limit reached: only 2 enquiries are allowed per IP address every 24 hours. Please call +91 96008 31634 or message us on WhatsApp.',
        })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    var formType = data.formType === 'franchise' ? 'franchise' : 'events';
    var cfg = SHEET_CONFIG[formType];

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(cfg.sheetName);

    if (!sheet) {
      sheet = ss.insertSheet(cfg.sheetName);
      sheet.appendRow(cfg.headers);
      sheet.getRange(1, 1, 1, cfg.headers.length).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    var timestamp = Utilities.formatDate(new Date(), TIMEZONE, 'dd-MMM-yyyy hh:mm:ss a');
    var row = cfg.mapRow(data, timestamp);
    sheet.appendRow(row.map(safeCellForSheet_));

    if (NOTIFY_EMAIL) {
      try {
        var subject =
          formType === 'franchise'
            ? 'New Franchise Application: ' + (data.fullName || 'Applicant')
            : 'New Event Enquiry: ' + (data.name || 'Guest') + ' (' + (data.eventType || 'Event') + ')';
        var lines = cfg.headers.map(function (label, idx) {
          return label + ': ' + row[idx];
        });
        var mailOpts = {
          to: NOTIFY_EMAIL,
          subject: subject,
          body: lines.join('\n'),
        };
        if (data.email && String(data.email).indexOf('@') > -1) {
          mailOpts.replyTo = String(data.email).trim();
        }
        MailApp.sendEmail(mailOpts);
      } catch (_mailErr) {
        // Sheet row is already saved; never fail the request if email quota is hit.
      }
    }

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, sheet: cfg.sheetName, remaining: limitCheck.remaining })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ status: 'Waffle Island Lead Webhook active' })
  ).setMimeType(ContentService.MimeType.JSON);
}
