---
name: deploy-app
description: Put a website, web app, API or bot online so others can use it - choosing a host (GitHub Pages, Netlify, Vercel, Cloudflare, Render, Railway, Fly.io, a VPS), setting environment variables, domains and HTTPS. Use when the user asks to "put it online", "host", "deploy", "share my website/app", or "run my bot 24/7".
---

# Deploy an app

## Pick the host (free tiers exist for all of these)

| What | Easiest host |
|---|---|
| Static site (HTML/CSS/JS, React build) | GitHub Pages, Netlify, Cloudflare Pages, Vercel |
| Next.js / front-end with small server functions | Vercel, Netlify |
| Python/Node web server or API | Render, Railway, Fly.io |
| Discord/Telegram bot running 24/7 | Railway, Fly.io, Render (background worker), or a small VPS |
| Full control | A VPS (Hetzner, DigitalOcean) with Docker |

Free tiers change; check the host's current pricing page before
recommending, and warn if it sleeps when idle.

## Steps

1. **Make it production-ready:**
   - Settings and keys come from **environment variables**, not code.
   - The server listens on `0.0.0.0` and the port from `$PORT`.
   - Dependencies pinned (`requirements.txt` with versions / lockfile).
   - A start command (`gunicorn app:app`, `npm start`, `python bot.py`).
   - Debug mode off.
2. **Push the code to GitHub** (no `.env`, no secrets).
3. **Connect the repo** on the host, set build/start commands, and add the
   environment variables in the host's dashboard.
4. **Deploy and check:** open the URL, test the main features, read the
   host's logs for errors.
5. **Custom domain (optional):** add it in the host, set the DNS records it
   shows; HTTPS is automatic on these hosts.

## Tell the user

The live URL, how updates work (usually: push to GitHub → auto deploy),
where to see logs, and any costs or limits.
