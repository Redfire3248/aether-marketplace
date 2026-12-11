---
name: make-a-bot
description: Build a chat bot for Discord, Telegram, Slack or WhatsApp (official APIs) - commands, buttons, messages, AI replies - and keep it running. Use when the user wants to make, fix or add features to a bot.
---

# Make a chat bot

## Libraries

| Platform | Python | Node |
|---|---|---|
| Discord | `discord.py` | `discord.js` |
| Telegram | `python-telegram-bot` or `aiogram` | `telegraf`, `grammy` |
| Slack | `slack_bolt` | `@slack/bolt` |
| WhatsApp | Official WhatsApp Business Cloud API only | same |

Check the library's current docs; bot APIs change (for example Discord's
slash commands and message-content intent).

## Steps

1. **Create the bot** in the platform's developer page (Discord Developer
   Portal, Telegram @BotFather, Slack API apps). Copy the token into `.env`
   as `BOT_TOKEN=...`. Never commit or share it.
2. **Smallest bot first:** one command (`/ping` → "pong"). Run it and test
   it in a private server/chat.
3. **Add features one at a time:** commands with arguments, buttons/menus,
   scheduled messages, saving data (SQLite or JSON), AI replies through an
   API.
4. **Handle errors:** catch exceptions in each command, reply with a
   friendly message, log the details (see `add-logging`).
5. **Respect limits:** don't spam; handle rate limits; only ask for the
   permissions/intents you need.
6. **Keep it running 24/7:** a host (see `deploy-app`) or a PC that stays on
   with auto-restart.

## Rules

- Follow the platform's rules: no self-bots on Discord user accounts, no
  unofficial WhatsApp automation for spam, no collecting users' data without
  telling them.
- Check admin permissions before admin commands (kick, ban, delete).
