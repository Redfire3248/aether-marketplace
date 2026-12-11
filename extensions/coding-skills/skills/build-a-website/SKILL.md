---
name: build-a-website
description: Build a good-looking, working website, landing page, portfolio, dashboard or web app UI that looks good on phones and computers. Use when the user asks for a website, web page, landing page, HTML page, front-end, or to make a page "look better".
---

# Build a website

## 1. Understand the page

- Who is it for, and what should a visitor do (read, buy, sign up, play)?
- What sections are needed? Default landing page: header, hero (big title +
  one button), features, proof (examples/reviews), call to action, footer.
- Use real content from the user. Clearly mark placeholders.

## 2. Pick the simplest tech

- One page or a few pages: plain `index.html` + `style.css` + `script.js`.
- A real app with lots of state: the framework the project already uses
  (React/Vue/Svelte); otherwise ask before adding one.

## 3. Design rules that make it look professional

- **Mobile first.** Works at 360px wide with no sideways scrolling; use
  flexbox/grid and `max-width` containers (~1100px).
- **Spacing:** generous and consistent (a scale like 4/8/16/24/32/48px).
- **Type:** one or two fonts, body 16–18px, clear size steps for headings,
  line-height ~1.5, lines not wider than ~70 characters.
- **Colour:** one main colour, one accent, neutrals. Put colours in CSS
  variables on `:root`. Text must have strong contrast. Support dark mode with
  `prefers-color-scheme` if it's cheap.
- **Buttons:** big enough to tap (44px), clear hover/focus states.
- **Images:** right size, `alt` text, `loading="lazy"`.

## 4. Do it right

- Semantic HTML (`header`, `main`, `nav`, `section`, `button`, `label`).
- Keyboard works; focus is visible.
- No secret keys in front-end code: anything in the browser is public.
- Forms validate input and show friendly errors.

## 5. Check

Open it (or screenshot it with a headless browser) at phone and desktop
widths, click every button and link, and check the browser console for errors.
