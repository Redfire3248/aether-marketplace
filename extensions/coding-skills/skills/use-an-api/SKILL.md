---
name: use-an-api
description: Connect code to a web API or service (weather, OpenAI/Anthropic, Discord, Telegram, Spotify, Google, payment, any REST/JSON API) safely - keys in .env, error handling, timeouts, rate limits. Use when the user wants their code to talk to an online service, use an API key, or a request fails with 401/403/429/500.
---

# Use an API safely

## Steps

1. **Read the official docs** (search the web if needed) for: base URL, how
   to authenticate, the exact endpoint, required fields, rate limits, and
   whether there is an official SDK. Prefer the official SDK.
2. **Keep the key secret:**
   - Put it in `.env` (`MY_API_KEY=...`), load with `python-dotenv` /
     `dotenv` or real environment variables.
   - Add `.env` to `.gitignore`; add `.env.example` with a fake value.
   - Never put keys in front-end/browser code or in a phone app; call the
     API from a small backend instead.
   - Never print the key in logs or errors.
3. **Make requests robust:**
   - Always set a **timeout** (e.g. `requests.get(url, timeout=15)`).
   - Check the status code; show a clear message per error:
     401 = bad/missing key, 403 = no permission, 404 = wrong URL/id,
     429 = too many requests (wait and retry with backoff), 5xx = their
     server; retry a few times.
   - Validate the JSON you get back; fields can be missing.
4. **Be kind to limits and money:** cache results that don't change often,
   don't call the API in a tight loop, and tell the user if calls cost money.
5. **Test** with one real call, show the trimmed response, then build the
   feature on top.
