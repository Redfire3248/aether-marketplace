---
name: web-scraper
description: Get data from websites responsibly - an official API first, otherwise requests + BeautifulSoup, or Playwright for pages that need JavaScript - and save it to CSV/JSON. Use when the user wants to collect prices, listings, articles, tables or any data from a website, or a scraper stopped working.
---

# Scrape a website (responsibly)

## Before writing code

1. **Is there an official API or download?** (Many sites have one; also RSS
   feeds, CSV exports.) Use it: more reliable and allowed.
2. **Is it allowed?** Check the site's terms and `robots.txt`. Don't scrape
   behind logins you don't own, paywalls, or personal data about people.
   Don't get around blocks or CAPTCHAs.

## Choose the tool

- Page HTML already contains the data (View Source shows it): `requests` +
  `BeautifulSoup`.
- Data loads with JavaScript: open DevTools → Network → Fetch/XHR; often
  there is a JSON request you can call directly. Otherwise `playwright`.

## Code habits

```python
import time, requests
from bs4 import BeautifulSoup

session = requests.Session()
session.headers["User-Agent"] = "MyResearchScript/1.0 (contact: me@example.com)"

def get(url):
    r = session.get(url, timeout=20)
    r.raise_for_status()
    time.sleep(1.5)            # be polite: slow down between requests
    return BeautifulSoup(r.text, "html.parser")
```

- Use stable selectors (ids, `data-*` attributes) over long class chains.
- Handle missing elements (`el.get_text(strip=True) if el else None`).
- Save as you go (CSV/JSON) so a crash doesn't lose everything; cache pages
  while developing so you don't re-download.
- Limit pages and speed; stop on errors like 429 (too many requests).

## When it breaks

Sites change their HTML. Re-inspect the page, update selectors, and add a
check that warns when zero items are found.
