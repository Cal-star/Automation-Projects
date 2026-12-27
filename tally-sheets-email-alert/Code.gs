// This script runs on a schedule (e.g., every 1 or 5 minutes) inside Google Sheets.
// It scans every row starting from Row 2, looks for rows that have a Name (Column A)
// but do NOT have "Yes" in the Notified column (Column D), emails you the details
// of each new row, and writes "Yes" in Column D so you are never emailed twice.
function checkNewRows() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Sheet1');
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return;

  const rows = sheet.getRange(2, 1, lastRow - 1, 4).getValues();

  rows.forEach((row, i) => {
    const [name, email, message, notified] = row;
    if (name && !notified) {
      MailApp.sendEmail({
        to: 'YOUR_EMAIL@gmail.com',
        subject: 'New Tally Form Submission: ' + name,
        body: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
      });
      sheet.getRange(i + 2, 4).setValue('Yes');
    }
  });
}
