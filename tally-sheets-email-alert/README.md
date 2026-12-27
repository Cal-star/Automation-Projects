# Tally to Google Sheets Email Alert

Automatically sends an email notification whenever a new Tally form submission is logged into Google Sheets—using a time-driven Google Apps Script to poll for new rows and mark them as notified so you never get duplicate emails.

## How It Works

```text
Tally Form  ──►  Make.com  ──►  Google Sheets  ──►  Google Apps Script  ──►  Email Alert
 (Frontend)     (Integration)    (Database)          (Every 5 mins)        (Gmail)
