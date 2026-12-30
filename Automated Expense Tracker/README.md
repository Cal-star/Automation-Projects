# Telegram Expense & Budget Logger

## The Problem
New Year comes around, and you decide to get serious about saving money. You set up a neat Google Sheet to track every expense—**date, amount, category, note**—and promise yourself you'll keep it updated. 

By day three, opening a spreadsheet on your phone just to log `45 food waakye` feels tedious, so you start forgetting to log purchases, and the budget quietly falls apart.

## The Solution
An automated **Make.com** workflow that lets you log expenses in seconds straight from Telegram. Just text your bot in plain English:

> `45 food waakye`

The workflow parses the message, categorizes it, logs it cleanly into Google Sheets with a formatted timestamp, and replies back to confirm—all without opening the spreadsheet.

## How It Works

| Step / Branch | Condition | What Happens |
| :--- | :--- | :--- |
| **Trigger** | Any incoming message | Telegram Bot receives text (e.g., `45 food waakye`). |
| **Parse** | Runs every time | Splits the text into `Amount`, `category`, and `note`. |
| **Branch 1: High Spend** | `Amount > 200` | Logs row to Google Sheets + replies with a warning. |
| **Branch 2: Normal Spend** | `Amount ≤ 200` | Logs row to Google Sheets + replies with confirmation. |
| **Branch 3: Fallback** | Invalid format | Skips Google Sheets + replies with the expected format. |
