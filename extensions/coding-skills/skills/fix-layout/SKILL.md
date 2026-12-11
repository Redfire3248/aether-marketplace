---
name: fix-layout
description: Fix CSS and page layout problems - things not centred, overlapping, overflowing, wrong on phones, sideways scrolling, flexbox/grid confusion, z-index, broken in dark mode. Use when a web page "looks wrong", "is broken on mobile", or the user can't get something to line up.
---

# Fix CSS / layout problems

## Steps

1. **See it.** Open the page (or take headless browser screenshots) at
   phone width (~375px) and desktop width. Use DevTools → Elements to see
   the box of the broken element (margin, border, padding, size).
2. **Find which rule wins:** DevTools → Styles shows crossed-out rules
   that lost. Fix the cause instead of adding `!important`.
3. **Fix with the simplest modern CSS**, then check both widths again.

## Quick fixes

| Problem | Fix |
|---|---|
| Center something | parent: `display:flex; justify-content:center; align-items:center;` or `display:grid; place-items:center;` |
| Sideways scroll on phone | find the too-wide element (`* { outline: 1px solid red }` helps); use `max-width:100%` on images, `flex-wrap:wrap`, avoid fixed `width:` in px; `overflow-wrap:anywhere` for long words/links |
| Items in a row, wrap on small screens | `display:flex; flex-wrap:wrap; gap:16px;` |
| Card grid | `display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:16px;` |
| Sizes add up wrong | `*, *::before, *::after { box-sizing: border-box; }` |
| Element on top/behind | `z-index` only works on positioned/flex/grid items; check parents creating a new stacking context (`transform`, `opacity`) |
| Footer not at bottom | `body{min-height:100vh; display:flex; flex-direction:column} main{flex:1}` |
| Text too wide | `max-width: 70ch` |
| Phone layout ignored | `<meta name="viewport" content="width=device-width, initial-scale=1">` |
| Image squashed | `object-fit: cover;` with a set height or `aspect-ratio` |

Explain in one line why it broke, so the user learns the pattern.
