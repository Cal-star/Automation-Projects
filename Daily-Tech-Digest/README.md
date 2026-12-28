# Daily Tech Digest Bot

An automated morning news digest built in Make.com that fetches the top 5 front-page stories from Hacker News, bundles them into a single message, and delivers it to Telegram on a daily schedule.

## Stack
- **Automation:** Make.com (Free plan)
- **Source:** RSS (`Retrieve RSS feed items`) — `https://hnrss.org/frontpage`
- **Formatter:** Tools (`Text aggregator`)
- **Delivery:** Telegram Bot (`Send a Text Message or a Reply`)

## How It Works
1. **RSS (`Retrieve RSS feed items`):** Pulls the latest 5 articles from the Hacker News RSS feed on demand (1 credit).
2. **Text Aggregator:** Loops through all 5 bundles and combines `title` and `url` into one formatted text block separated by new rows (1 credit).
3. **Telegram Bot:** Sends the bundled digest as a single daily morning message to a personal Telegram chat.

## Schedule & Usage
- **Schedule:** Daily at 07:00 GMT
- **Cost:** ~2 credits per run (~60 credits/month)

## Setup
1. Import `blueprint.json` into a new Make.com scenario.
2. Create a Telegram bot via `@BotFather` and paste the HTTP API token into the Telegram module connection.
3. Send `/start` to your new bot, then enter your numeric Chat ID (from `@userinfobot`) in the **Chat ID** field with no trailing spaces.
4. Set the schedule to **Every day** and toggle the scenario **ON**.
