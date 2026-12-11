---
name: translate
description: Translate text, messages, documents, app text or code comments between languages naturally (not word for word), keeping meaning, tone and formatting. Use when the user asks to translate, says "in Hindi/Spanish/French/...", or needs an app or website in another language.
---

# Translate

## Steps

1. **Find the languages** (and the variety if it matters: British vs US
   English, Brazilian vs European Portuguese, formal vs casual Hindi).
2. **Translate the meaning,** not each word. Idioms become the natural idiom
   in the target language, or plain words if none exists.
3. **Keep the tone and level:** formal stays formal (e.g. tu/vous, du/Sie,
   tum/aap), jokes stay friendly.
4. **Keep formatting:** line breaks, lists, Markdown, HTML tags, and
   placeholders like `{name}`, `%s`, `{{count}}` unchanged.
5. **Don't translate** names, brands, code, file names, URLs (unless asked).
6. **Flag doubts:** if a word has two meanings or a sentence is unclear, give
   the most likely translation and a short note.

## Output

- The translation first, ready to copy.
- For learners: offer a pronunciation guide (in Latin letters for non-Latin
  scripts) and a word-by-word note for tricky parts.

## App and website text

- Use the project's translation files (`.json`, `.po`, `strings.xml`);
  keep keys unchanged and translate only values.
- Watch text length (some languages are ~30% longer) and right-to-left
  languages (Arabic, Hebrew).
- Important legal or medical text should be checked by a native speaker;
  say so.
