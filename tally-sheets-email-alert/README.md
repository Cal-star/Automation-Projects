# Tally to Google Sheets Email Alert

Automatically sends an email notification whenever a new Tally form submission is logged into Google Sheets—using a time-driven Google Apps Script to poll for new rows and mark them as notified so you never get duplicate emails.

## How It Works

**Tally Form** (Frontend) → **Make.com** (Integration) → **Google Sheets** (Database) → **Google Apps Script** (Every 5 mins) → **Email Alert** (Gmail)

1. A user submits the **Tally** form (Name, Email, Message).
2. **Make.com** watches for new responses and appends a row to **Google Sheets** (`Sheet1`, Columns A–C).
3. A time-driven **Google Apps Script** (`checkNewRows`) runs every 5 minutes, checks for rows where Column D (`Notified`) is empty, emails the submission details, and writes `Yes` in Column D to prevent duplicates.

## Google Sheet Structure (`Sheet1`)

| Column A | Column B | Column C | Column D |
| :--- | :--- | :--- | :--- |
| Name | Email | Message | Notified |

## Setup

1. **Tally & Make.com:** Connect your Tally form to a Google Sheet using Make's *Watch New Responses* → *Add a Row* scenario, and switch the scenario toggle to **Active**.
2. **Sheet Header:** Add `Notified` in cell `D1` of `Sheet1`.
3. **Apps Script:** In Google Sheets, go to **Extensions → Apps Script**, paste the contents of [`Code.gs`](./Code.gs) into the editor, and replace `YOUR_EMAIL@gmail.com` with your own email address.
4. **Authorize:** Click **Run** once to grant Google Sheets and Gmail permissions (if prompted with *"Google hasn't verified this app"*, click **Go to [Project Name] (unsafe)** → **Allow**).
5. **Schedule Trigger:** Open **Triggers** (alarm clock icon) → **+ Add Trigger**:
   - **Function:** `checkNewRows`
   - **Deployment:** `Head`
   - **Event source:** `Time-driven`
   - **Type:** `Minutes timer`
   - **Interval:** `Every 5 minutes`

## Why This Approach?

- **Clean UI:** Tally provides a modern, Notion-style form experience compared to default forms.
- **No Duplicate Emails:** Marking processed rows in Column D ensures each submission triggers exactly one email.
- **Expandable:** Because Make.com sits in the middle, it's easy to branch out later (e.g., Slack, Notion, WhatsApp) without changing the script.

## Pictures Of WorkFlow Below
<img width="1680" height="960" alt="image" src="https://github.com/user-attachments/assets/d615938c-9ed3-4abf-b01e-71d2c215c3f7" />

## Results from test in the google sheet
<img width="1680" height="960" alt="image" src="https://github.com/user-attachments/assets/70f1a25e-f567-4666-8bac-bb95f6ef2a4c" />


