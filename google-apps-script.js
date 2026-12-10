/**
 * Ash Studios — Google Apps Script Email Handler
 * Deploy as Web App:
 *   1. Open https://script.google.com (signed in as researchtoinvest@gmail.com)
 *   2. Create a New Project, paste this code, and save.
 *   3. Click Deploy -> New deployment -> Select type: Web app.
 *   4. Execute as: Me (researchtoinvest@gmail.com)
 *   5. Who has access: Anyone
 *   6. Click Deploy, authorize permissions, and copy the Web App URL.
 *   7. Paste that URL into APPS_SCRIPT_URL in app.js.
 */

const RECIPIENT_EMAIL = 'researchtoinvest@gmail.com';

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    const subject = data._subject || 'New Ash Studios Inquiry';
    const lines = Object.keys(data)
      .filter((key) => !key.startsWith('_'))
      .map((key) => `${key}: ${data[key]}`);

    lines.push('');
    lines.push(`Submitted at: ${new Date().toISOString()}`);

    const emailOptions = {
      name: 'Ash Studios Website'
    };
    if (data.Email) {
      emailOptions.replyTo = data.Email;
    }

    MailApp.sendEmail(RECIPIENT_EMAIL, subject, lines.join('\n'), emailOptions);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput('Ash Studios mail endpoint is active.')
    .setMimeType(ContentService.MimeType.TEXT);
}
