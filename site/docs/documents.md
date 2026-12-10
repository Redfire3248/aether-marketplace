# PDFs and other files

Aether Code opens almost any file. Code and text open in the editor; PDFs, pictures, sounds, videos, fonts and programs open in viewers of their own, each in a tab. This guide goes through each kind.

## What opens how

| Kind of file | Extensions | Opens in |
|---|---|---|
| Code and text | `.py`, `.js`, `.txt`, `.json` and hundreds more | The code editor |
| PDF | `.pdf` | The PDF editor |
| Pictures | `.png`, `.jpg`, `.jpeg`, `.gif`, `.webp`, `.bmp`, `.ico` | The image viewer |
| Sound | `.mp3`, `.wav`, `.ogg`, `.flac`, `.m4a`, `.aac`, `.opus`, `.wma`, `.mid` and more | The sound player |
| Video | `.mp4`, `.webm`, `.mov`, `.mkv`, `.avi`, `.wmv`, `.m4v` | The player (sound here, picture in your video player) |
| Fonts | `.ttf`, `.otf`, `.ttc` | The font viewer |
| Markdown, SVG, CSV | `.md`, `.svg`, `.csv`, `.tsv` | The editor, with a live preview beside it |
| Programs and other binary files | `.exe`, `.dll`, `.zip`, `.docx`... | The hex view |

Open them the usual ways: click them in the file list, **Ctrl+O**, or drag them onto Aether.

## The PDF editor

Open a `.pdf` file, or run **Edit a PDF...** from the command palette and pick one. The PDF opens in its own tab: the pages in the middle, their thumbnails on the left, the tools at the top and the form fields on the right.

> In **Aether Studio**, the **PDF** row on the start screen opens the same editor. See [Aether Studio](studio.md).

### Look at it

- Scroll through the pages. **Ctrl+wheel** zooms in and out; pages are drawn sharper as you zoom in.
- Pages are drawn by Windows' own PDF reader. On another system the pages show blank with a note, but you can still turn, order, mark and save them.

### The tools

| Tool | Key | What it does |
|---|---|---|
| Select and move | **V** | Pick a mark you added, to move it, resize it from its corner, or delete it. |
| Add text | **T** | Click on the page and type. Double-click text you added to change it. |
| Highlight | **H** | Drag over words: a see-through colour that lets them show through. |
| Draw | **D** | Draw freely with the mouse or a pen. |
| White-out | **W** | Cover what is there with white (to hide words before you write new ones). |
| Box | **R** | A rectangle outline. |
| Put in a picture | **I** | Pick an image and place it; its see-through parts stay see-through. |
| Signature | **S** | Sign with the mouse or a pen, then place it (**Use signature**). |

Over the page: the **Colour** (with **Any colour** for your own), and the **Size** of new text and how thick drawing is.

- **Ctrl+Z** undoes, **Ctrl+Y** (or **Ctrl+Shift+Z**) redoes.
- **Delete** removes the picked mark.

### Pages

The thumbnails on the left:

| Do | How |
|---|---|
| Turn a page | **Turn left** / **Turn right** |
| Delete a page | **Delete this page** (a PDF keeps at least one) |
| Put pages in a new order | Drag the thumbnails |
| Add another PDF's pages | **Add pages...** puts them at the end (merging two PDFs) |
| Save only some pages | Tick them, then **Save ticked pages...** |

### Forms

A PDF with form fields lists them on the right under **Form fields**. Type in a text field, tick a box, pick a choice. The page shows what you filled in.

### Save

Press **Save** (**Ctrl+S**). The first time, Aether asks how:

- **Save a copy**: a new file next to the original.
- **Overwrite original**: write over the PDF you opened.

Your marks are drawn into the pages, so they show in every PDF reader.

> A locked PDF (one that needs a password) shows, but it can't be changed.

### Coming to Aether's PDF editor

The earlier Aether could also change the PDF's own words (in its own font), move its own pictures, and read scanned pages (OCR). These are coming. Until then, use **White-out** over the old words and **Add text** on top.

## Pictures

A picture opens on a checkerboard, so see-through parts show.

- The bar shows its size in pixels and the file's size.
- **Fit**, smaller, bigger and **1:1** (actual size), or **Ctrl+wheel** to zoom. Drag to move a zoomed picture.
- From 300% up, pixels stay crisp, which is right for pixel art.
- **Remove background** opens it in Remove a background (instant, by colour, or with AI; see [Art Studio](art.md)).
- **Open externally** opens it in your usual picture app.

**Pixel Import** (a command) turns a picture, GIF or sprite sheet into pixel art, and **Pin Image as Floating Reference** keeps a picture floating over every tab while you work (drag it, resize it, make it see-through, or click through it to trace).

To paint and edit pictures, use the studios in **Aether Game Maker** (Art Studio and Pixel Studio) or **Aether Studio**.

## Sound and video

A sound file opens in Aether's player:

- A big play button; **Space** plays and pauses.
- The **waveform** (for WAV files): click or drag in it to jump. The part played is in the accent colour. Other kinds show a line.
- The time, the **volume**, and **Loop**.

A **video** plays its sound here and has **Watch in your video player** for the picture. A file Windows can't play says so, with **Open in your player**.

> To cut, join and export videos, use Video Studio in [Aether Studio](studio.md). To make sound effects and music for games, see [Sound Studio](sound.md).

## Fonts

A `.ttf`, `.otf` or `.ttc` font opens in the font viewer:

- The font's own name, how many letters (glyphs) it has, and the file's size.
- A line of text shown at 72, 48, 32, 22, 16 and 12 pixels. Click it and type your own words to try them.
- Every glyph in the font.

A broken font file says so instead of failing.

## Markdown, SVG and CSV

These open as text in the editor. Press **Ctrl+Shift+V** (**Toggle Live Preview**), or **Live preview** at the right of the tab bar, to see them drawn beside the code, updating as you type:

| File | The preview |
|---|---|
| Markdown | Headings, lists, tables, code blocks, links, quotes |
| SVG | The picture |
| CSV, TSV, PSV | A table (the first 500 rows; quoted cells with commas or new lines are kept whole) |

For an HTML page, use **Go Live** to see it in your browser (see [Running code](run.md#web-pages)).

## The hex view

A file that is not text (one Aether knows by its extension, or one with zero bytes in it) opens as its bytes:

- The offset, 16 bytes in hex, and the characters they are (a dot for ones that can't be shown).
- The first 256 KB. You can select rows and copy them.
- What kind of file it is ("Windows executable", "7-Zip archive", "SQLite database", "Photoshop document"...) and its size.
- **Open as text anyway**, if it is really text.
- **Open externally**, in the app Windows uses for it.

### Programs

A program (`.exe`, `.msi`, `.com`) shows a card first:

| Button | What it does |
|---|---|
| Run it | Starts the program (Aether asks first). |
| Run in the terminal | Runs it in the terminal, to see what it prints. |
| Open as text | Shows it in the editor. |
| Show its bytes | The hex view. |
| Show in folder | Shows it in File Explorer. |

> Only run programs you trust. A program you downloaded can do anything your account can.

## Word, Excel, ZIP and SQLite

The earlier Aether had viewers for Word documents, Excel spreadsheets, ZIP archives and SQLite databases. In Aether Code they are coming; until then these open in the hex view, and **Open externally** opens them in their own app. Ways to work with them now:

| File | For now |
|---|---|
| `.docx` | Open externally in Word or LibreOffice. |
| `.xlsx` | Open externally, or save it as `.csv` and open that in Aether for the table preview. |
| `.zip` | In the terminal: `Expand-Archive file.zip -DestinationPath folder` |
| `.sqlite`, `.db` | In the terminal, with Python: `python -c "import sqlite3; print(sqlite3.connect('data.db').execute('select name from sqlite_master').fetchall())"` |

## Tips

> Right-click a file in the file list and pick **Reveal in File Explorer** to find it on disk, or **Copy Path** to paste its path somewhere.

> If a text file opens in the hex view, it has a byte Aether reads as binary. **Open as text anyway** shows it in the editor.
