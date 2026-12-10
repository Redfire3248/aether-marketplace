# Aether Studio

Aether Studio is the Aether app for **videos, pictures, sound and motion**. It sits beside Aether Code (code), Aether Game Maker (games) and Aether Lab (plans and agents), with the same look, themes and keys. It is a native Windows app: it opens fast, works without the internet, and needs no account.

> Aether Studio is being made now. This guide says what works today. Parts marked **Coming** are planned or being built, and are not in the app you can get yet. Each comes in an update, so an installed Aether Studio gets it by itself.

## What works today, and what is coming

| Part | State |
|---|---|
| The start screen and your projects | Works |
| Projects (`.astudio`), saving by itself, undo and History | Works |
| The project page: stage, timeline, tracks, layers, inspector | Works |
| The PDF editor | Works |
| Remove a background (Instant and with AI) | Works |
| AI Image Studio (pictures from words) | Works |
| Video Studio: media, clips, titles, playing, MP4 export | Works |
| Video Studio: transitions, effects, colour, keyframes, GIF | Coming |
| Picture Studio (a photo editor with layers) | Coming |
| Audio Studio (record, clean up, mix) | Coming |
| Motion Studio (animated titles and shapes) | Coming |
| The AI creative assistant | Coming |

## Get it

The download is not out yet. When it is, it comes from the [Download page](https://redfire3248.github.io/aether/download.html).

- It installs **for you only**, with no admin rights.
- It runs on **Windows 10 and 11**.
- It **updates itself**: it looks for a new version when it opens and every 4 hours, installs it quietly while you work, then offers **Restart now**. **Settings > About > Install updates by itself** turns this off, and then a card asks first.
- Your projects and settings stay when you update or reinstall.

## The start screen

Aether Studio opens on a **stage**: a big moving preview of what you can make, with the kinds of project beside it, under **What to make**.

| Kind | What you make |
|---|---|
| **Video** | Cut clips together with music, titles and colour. |
| **Picture** | Edit photos and make pictures in layers. |
| **Audio** | Record, clean up and mix voice and music. |
| **Motion** | Animate titles, shapes and pictures. |
| **PDF** | Open a PDF and edit it (opens the PDF editor). |

### Make a project

1. Click a kind. Its moving picture shows on the stage.
2. Type a name in the name box (or keep the one it starts with, like "My video").
3. Press **Start**. The project is made and opens in its own tab.

Double-clicking a kind starts it at once. Under the name box, **Saved in** says where new projects go; **Change** picks another folder.

### Your projects

Under the stage is **Your projects**, your library of everything you made:

- **Filter** by kind: All, Video, Picture, Audio or Motion (each with how many there are).
- **Search** by name.
- Show them as **posters** (cards with a picture) or **rows**.
- Click a project to open it. Right-click it for **Show in File Explorer** or **Take off the list** (the files stay).
- **Open** opens a project's `.astudio` file from anywhere.

The project chip in the title bar brings the start screen back, and **Esc** goes back to the project you came from.

> Aether Studio opens the way you closed it: if a project was open, it opens again; if you were on the start screen, you start there.

## Projects

Each project is a **folder** in `Documents\Aether Studio`. Inside it:

- the project file, named after the project and ending in **`.astudio`**: the settings, the tracks, the layers and the list of media;
- a **`media`** folder with the videos, pictures and sounds the project uses.

A project file is plain JSON. A newer Aether Studio can add to it: an older one keeps what it does not know and writes it back, so nothing is lost. A project made by a newer version opens with a note saying so.

To open a project, click it in the library, use **Open** or **Open File**, drag its `.astudio` file onto the window, or open the file with Aether Studio from Windows.

### Saving

Aether Studio **saves by itself**:

- 30 seconds after a change,
- when you go back to the start screen,
- and when you close it.

The page shows **Saved**, **Saving** or **Not saved yet**. **Ctrl+S** saves at once. Saving happens on its own thread, so the window never stops.

### Undo and History

Every change can be undone: **Ctrl+Z** undoes and **Ctrl+Y** redoes (up to 200 steps). The **Undo** and **Redo** buttons say which change they take back ("Undo: Add a track"). A drag or a word typed is one step, not many.

The **History** in the inspector lists every change. Click one to **go back to here**, or forward again. The first row goes back to how the project was when you opened it.

## The project page

An open project is a studio workspace in its own tab:

- **The stage** in the middle shows the picture at the project's size and shape.
- **The timeline** under it has a ruler and a lane for each track. For sound, it fills the page.
- **The Layers panel** on the left shows a picture's layers.
- **The inspector** on the right shows what you selected, the project's settings, and the History.

The box you click in gets the accent outline, as in the other Aether apps.

### The project's settings

| Setting | Choices |
|---|---|
| Name | The project's name. |
| Size | 1080p (16:9), 720p (16:9), 4K (16:9), Vertical (9:16), Square, or your own width and height. |
| Frames a second | 24, 25, 29.97, 30, 50 or 60. |
| Sound | 44.1 kHz or 48 kHz. |
| Background | The colour behind everything. |

A new project starts at 1920 x 1080, 30 frames a second and 48 kHz, on black.

### Tracks and layers

Videos, sound and motion have **tracks**: video tracks, audio tracks and text tracks. A new video project has one video and one audio track; a new audio project has two audio tracks. Pictures have **layers**: a new picture starts with a Background layer.

For each track or layer you can:

- **add** one (**Track** or **+**) and **rename** it;
- **mute** it (sound), **hide** it (pictures), or **lock** it so it cannot be changed;
- set a track's **volume**, or a layer's **opacity** and **blend** (Normal, Multiply, Screen, Overlay, Darken, Lighten);
- **move it up** or **down**, and **remove** it (**Delete** removes the selected one).

The settings are sliding switches: click the switch or the words beside it.

## Video Studio

A Video project opens in Video Studio. The editing, titles, playing and export work today; transitions, effects, colour and keyframes are coming.

### Bring in media

1. Press **Import**, or drop videos, pictures and sound on the window.
2. The files are copied into the project's `media` folder, and show in the **media bin** with thumbnails (video and pictures) or a waveform (sound).
3. Drag a row onto a track, or double-click it to put it at the playhead.

**Remove from the project** takes a file out of the bin, with its clips. Video is read with Windows' own Media Foundation, so the kinds Windows' own player plays (like MP4 and WMV) work without anything to install.

### Clips on the timeline

| To | Do this |
|---|---|
| Move a clip | Drag it, along its track or to another track of its kind. |
| Trim a clip | Drag either end (it cannot go past its media). |
| Split | **S** cuts the selected clip at the playhead (or every clip there). |
| Remove | **Delete**. |
| Ripple delete | **Shift+Delete** removes the clip and closes the gap. |
| Snap | Clips snap to clip edges and the playhead. Hold **Alt** to move freely. |
| Cancel a drag | **Esc** puts it back. |

Clips never overlap on a track, and every time lands on a frame. A drag is one undo step when you let go.

In the inspector, a clip has **Starts at**, **Length**, **From** (where in its file it starts: trim its front to change it), **Fade in** and **Fade out**. Fades work on every clip: video, pictures, sound and titles.

### Play and move around

| Keys | What it does |
|---|---|
| Space | Play and pause |
| J, K, L | Play backward, pause, play forward (L again: faster) |
| Left, Right | One frame back or on |
| Home, End | To the start, to the end |
| Ctrl+wheel | Zoom the timeline |
| Shift+wheel | Scroll the timeline |
| Click or drag on the ruler | Scrub |

The preview shows the frame under the playhead, with titles always over pictures. Sound plays at each track's volume, the video's own sound too.

> The preview is drawn smaller than the project (at most 960 pixels on its long side) so it stays smooth. The export is always full size.

### Titles

1. Press **Title** on the timeline. A title is added at the playhead, on a text track.
2. Type its words in the inspector, or double-click it on the stage.
3. Pick a look: **Title**, **Lower third**, **Subtitle**, **Big and bold**, **Caption box** or **Credits**. **Use this look** keeps your words.
4. Drag it on the stage: it snaps to the middle lines. **Put it in the middle** centres it.

A title's settings:

| Setting | Choices |
|---|---|
| Font | Sans, Sans Bold, Serif, Serif Bold, Impact, Handwriting, Mono |
| Size, Colour | Any |
| Lines | Left, Middle or Right |
| Outline, Shadow | On or off |
| Box behind it | A box behind the words |

Set when it starts and ends by moving and trimming it on the timeline, and fade it in and out like any clip. Titles have their own fonts, so they look the same in every theme and in the export.

### Export an MP4

1. Press **Export**.
2. Pick a size: **The project's size**, **1080p (1920 x 1080)**, **720p (1280 x 720)**, **Vertical (1080 x 1920)** or **Square (1080 x 1080)**.
3. Pick where to save it.
4. Watch the progress ("Exporting 42%"). **Cancel the export** stops it.

The video is an **MP4 with H.264 video and AAC sound**, made by Windows' own Media Foundation, so it plays in the Windows player, in browsers and on phones. The export runs on its own thread: you can keep working.

### Coming to Video Studio

- **Transitions** between clips: cross-fade, dip to black, slide and wipe. **Coming**
- **Effects** per clip: brightness, contrast, saturation, blur and speed. **Coming**
- **Colour**: exposure, contrast, temperature, tint, saturation, lift, gamma and gain wheels, and LUT (`.cube`) files. **Coming**
- **Keyframes**: any setting of a clip (position, scale, rotation, opacity, any effect) changing over time, with eased curves and a curve editor. **Coming**
- **GIF export** and more export presets. **Coming**

## Picture Studio (Coming)

A Picture project will open in a photo editor: the tools down the left, the canvas in the middle (with a checkerboard where it is see-through), and on the right the tool's settings, the selected layer's settings, the AI tools and the History, over the layers panel. It is being built now; this is what it has so far.

### Tools

| Tool | Key | What it does |
|---|---|---|
| Move | V | Drag to move the layer. The arrow keys move it a pixel (Shift: 10). |
| Rectangle select | M | Drag to select. Shift adds, Alt takes away. |
| Ellipse select | O | The same, as an ellipse. |
| Lasso | L | Draw round what to select. |
| Magic wand | W | Click a colour to select the area of it, with a tolerance. |
| Crop | C | Drag the part to keep, then press Enter. |
| Brush | B | Paints, only inside the selection when there is one. [ and ] change the size. |
| Eraser | E | Takes paint away. |
| Clone stamp | S | Alt+click where to copy from, then paint. |
| Fill | K | Fills the area of like colour you click. |
| Gradient | G | Drag from the first colour to the second. |
| Shapes | U | Rectangle, ellipse or line. Shift makes a square, a circle or a straight line. |
| Text | T | Click to add text: Sans, Serif, Mono or Pixel, bold or italic. |
| Eyedropper | I | Takes a colour from the picture. |

**X** swaps the two colours.

### Layers

- **Kinds**: picture layers, text layers, colour fill layers, and **adjustment layers** that change every layer under them.
- **Blend modes**: Normal, Multiply, Screen, Overlay, Darken, Lighten, Add and Difference, with opacity.
- **Adjustments**: Levels, Hue and saturation, Brightness and contrast.
- **Filters** that stay changeable: Blur, Sharpen, Noise and Vignette.
- Add, duplicate, rename, hide, lock, drag to reorder, flip, resize, trim, and **Canvas to layer**.

### AI and files

- **Remove background** on a layer: with AI when rembg is installed, else by the colour at the edges.
- **A layer from a prompt**, made by the image model on your PC (see [AI Image Studio](#ai-image-studio)).
- Open **PNG**, **JPG** and **WebP**, add pictures as layers (or drop them in), and export **PNG** (keeps see-through parts) or **JPG**.

### Keys

| Keys | What it does |
|---|---|
| Ctrl+0, Ctrl+1 | Fit, at its size |
| Ctrl+=, Ctrl+- | Zoom in, out |
| Space and drag | Move around |
| Ctrl+A, Ctrl+D | Select all, deselect |
| Ctrl+Shift+I | Invert the selection |
| Ctrl+J | Copy the selection to a new layer |
| Delete | Delete the selected pixels |

Masks, layer groups, curves, healing and taking an object out of a photo are planned for later. **Coming**

## Audio Studio (Coming)

An Audio project will open in Audio Studio: the tracks on a timeline you can zoom and scroll, each clip with its waveform, its fades and its gain. It is being built now.

### Add sound

- **Import** sound files (WAV, MP3, M4A, FLAC, WMA), or drop them on the window.
- **Add a sound effect** from Sound Studio, or **a song** from Music Studio.
- **Record** (**R**) from the microphone onto a new track, from the playhead.

### Edit

Drag a clip to move it, its edges to trim it, and the dots at its top corners to fade it in and out. **S** splits at the playhead, and snapping lines clips up with edges and the playhead (it can be turned off).

### Clip settings

- **Gain** and **fades**.
- **Speed** that keeps the pitch.
- **Noise removal**: learns the hiss or hum from the quietest parts and takes it away.
- **Voice clean-up**: de-ess, EQ and level, in one switch.

### Track settings

- **Volume**, **pan**, **mute** and **solo**.
- **EQ**, a **compressor** (evens out loud and quiet parts), **echo** and **reverb**.
- **Ducking**: a music track goes quieter while another track (a voice) plays.

### Export

**Export the mix** as **WAV** (full quality, 16-bit stereo), **MP3** (small, plays everywhere) or **M4A** (AAC, small, good for phones and video).

| Keys | What it does |
|---|---|
| Space | Play and pause |
| S | Split at the playhead |
| R | Record, stop recording |
| Home, End | To the start, to the end |
| + and -, Ctrl+wheel | Zoom |
| Shift+wheel | Scroll along |

## Motion Studio (Coming)

A Motion project will open in Motion Studio: 2D animation on a timeline with keyframes. It is being built now.

### Draw

| Tool | Key |
|---|---|
| Select and move | V |
| Rectangle (with round corners) | R |
| Ellipse | E |
| Pen: click points, Enter to finish | P |
| Text | T |

You can also add pictures, and **group** layers (**Ctrl+G**; **Ctrl+Shift+G** ungroups). Handles on the stage move, scale and turn the selected layer.

### Keyframes

Each layer has properties that can change over time: **Position**, **Scale**, **Rotation**, **Opacity**, **Fill**, **Stroke**, **Stroke width**, **Trim path**, and for text its **reveal**.

1. Move the playhead to a time.
2. Change the layer, or press **K** to keyframe its position, scale, rotation and opacity there.
3. Move the playhead on and change it again.

Each keyframe has an **ease** on its way to the next: **Linear**, **Ease in**, **Ease out**, **Ease in and out**, **Back**, **Bounce**, **Hold**, or a **Custom curve** you shape in the small curve editor. Drag keyframes along the timeline to change their time.

### Text animation

Text can come in **by letter, word or line**, with **Fade**, **Rise**, **Type on**, **Bounce** or **Pop**, and an overlap you set.

### Presets and effects

- **Presets**: **Animated title**, **Lower third**, **Counter** (a number that counts, with commas and decimals) and **Wipe**. Each is made at the playhead, ready to change.
- **Effects**: **Glow**, **Blur**, **Shake** and **Particles**.

### Export

- **PNG pictures**: one see-through picture a frame, in a folder, for Video Studio or any video editor.
- **GIF**: one moving picture for the web and chats.

Each at full or half size, with progress and Stop. Putting an animation straight into a Video Studio timeline, and MP4 export, are planned. **Coming**

## The PDF editor

Aether Studio has Aether's PDF editor. Open it from the **PDF** row under What to make, from its button in the dock, or by opening a PDF file. (PDF files still open in Aether Code too.)

The pages are drawn by Windows' own PDF reader, with thumbnails down the side.

| Tool | Key | What it does |
|---|---|---|
| Select and move | V | Pick and move what you added. |
| Add text | T | Type on the page. |
| Highlight | H | Mark text in a colour. |
| Draw | D | Draw freely. |
| White-out | W | Cover what is there. |
| Box | R | Draw a box. |
| Put in a picture | I | Place a picture on the page. |
| Signature | S | Draw your signature with the mouse or a pen, then place it. |

**Size** sets the size of new text and how thick drawing is.

### Pages

- **Turn left** and **Turn right**, **Delete this page**, and drag thumbnails to reorder.
- **Add pages...** puts the pages of another PDF at the end (to join PDFs).
- Tick pages (the box under each thumbnail), then **Save ticked pages...** to save them as a new PDF (to split a PDF).
- Fill in the PDF's **Form fields**.

### Save

**Save PDF** (**Ctrl+S**) asks: **Save a copy** (a new file next to it) or **Overwrite original**. **Ctrl+Z** and **Ctrl+Y** undo and redo.

> A PDF locked with encryption can be shown but not changed, and one that needs a password to open cannot be opened.

## Remove a background

Cut the subject out of a picture, leaving a see-through background. Open it with the command **Remove Image Background...** (**Ctrl+Shift+P**), or **Remove background** in a picture's toolbar.

### Instant

Works at once, best for sprites, icons, logos and screenshots on a plain background.

1. Open the picture.
2. The background colour is found by itself; click **Click the picture...** to pick it yourself.
3. Set the **Tolerance** (how close a colour must be) and the **Edge softness**.
4. **Only remove background touching the edges** keeps the same colour inside the subject.
5. **Save PNG**.

**Clean edges (no light rim)** is on by default: edge pixels that still hold the old background take the colour just inside them, so there is no light rim in games.

### With AI

**Remove with AI** handles hard pictures: hair, fur and busy scenes. It uses the U2-Net model through the free **rembg** Python package, on your own PC.

1. Install [Python](https://www.python.org/downloads/) for Windows (tick **Add python.exe to PATH**).
2. Press **Install rembg**. It runs `python -m pip install "rembg[cpu]"` in the terminal, where you can watch it.
3. Press **Remove with AI**. The first run downloads the model (about 170 MB); after that it works offline.

The result can go to **Open in Pixel Studio** or **Pixel Import** (to turn it into pixel art).

## AI Image Studio

Describe a picture and get it. AI Image Studio runs a light Stable Diffusion model **on your own graphics card**, so it is private and free. Open it with **Open AI Image Studio** in the command palette.

### What it needs

- **Python** with **PyTorch** and **diffusers**.
- A graphics card with enough memory for the model (an NVIDIA card with 4 GB or more works well).
- Room for the model (1.4 GB to 3.9 GB).

To set up Python for it, for example on an NVIDIA card:

```powershell
python -m pip install torch --index-url https://download.pytorch.org/whl/cu124
python -m pip install diffusers transformers accelerate
```

The [PyTorch site](https://pytorch.org/get-started/locally/) picks the right first line for your PC.

### The models

| Model | What it is | Size |
|---|---|---|
| Vega Turbo | Best quality, sharp up to 1024 px, 4 steps | about 3.9 GB |
| SD-Turbo | Fastest, 1 to 4 steps | about 2.5 GB |
| Stable Diffusion 1.5 | Classic, about 20 steps, built-in safety filter | about 2.5 GB |
| Small SD | Tiny and quick | about 1.4 GB |

They are official releases, downloaded straight from Hugging Face the first time, and run offline after.

### Make a picture

1. Pick a model and press **Start** (**Download and start** the first time). Watch the **Server log** for progress.
2. Type a **Prompt**, like "A sunset over the sea, soft light".
3. Press **Generate** (**Ctrl+Enter**).

- **Enhance** turns a short idea into a detailed prompt with your local AI (or built-in rules when none is running). **Auto-enhance short prompts** does it every time.
- **Surprise me** gives you a random idea.
- **Avoid (negative prompt)**: what should not be in it.
- **Size**, **Steps** and **Seed**. **Reuse seed** makes the next one with the same seed, to change a picture a little.
- **Safe mode** (family-friendly prompts only) is on by default.
- **Prompts you used before** are kept in **Recent**.
- **Save as PNG**, **Remove BG**, or open it in Pixel Studio.

## Themes and look

Aether Studio starts in its own theme, **Studio Night**: dark graphite-green with an **emerald green accent** and **teal**, the colours of its logo, in a **liquid glass** style: see-through frosted boxes with a bright top rim, soft deep shadows, round corners, and soft green and teal lights drifting slowly behind. **Studio Day** is its light version.

Every Aether theme works in Aether Studio too: pick one with **Ctrl+Alt+T** or in Settings. See [Themes and settings](themes.md).

## Keys

| Keys | What it does |
|---|---|
| Ctrl+S | Save the project now |
| Ctrl+Z | Undo |
| Ctrl+Y | Redo |
| Delete | Remove the selected track, layer or clip |
| Esc | Back to the project from the start screen |
| Ctrl+Shift+P | Every command, by name |
| Ctrl+Alt+T | Pick a theme |

Each studio has its own keys too (see each studio above). The keys can be changed in **Settings > Keyboard Shortcuts**, the same as in Aether Code and Game Maker.

## The AI creative assistant (Coming)

A panel in every studio, with the same look as Aether's AI panel. Say what you want, and it changes the project with steps you can see, check before they are applied, and undo like your own:

- "Cut the silences" in a talk.
- "Make this warmer": the same colour grade on every clip.
- "Add a title saying..."
- "Remove the background from this layer."
- "Add calm music under it."

It will also make assets (pictures, sounds, music, titles) and do repeated work, like exporting every size. It will work with any AI: one on your PC, or a cloud model with your own key.

## Questions

**Where are my projects?** In `Documents\Aether Studio`, unless you changed the folder with **Change** on the start screen. Each project is its own folder.

**Can I move a project?** Yes: move its whole folder (the `.astudio` file and its `media` folder together), then open the `.astudio` file.

**A video will not import.** Aether Studio reads video with Windows' Media Foundation. If Windows' own player cannot play the file, Aether Studio cannot read it either: convert it to MP4 first.

**Remove with AI says it needs rembg.** Press **Install rembg**, or run `python -m pip install "rembg[cpu]"` yourself, then try again.

**AI Image Studio does not start.** Open the **Server log**. It most often means Python, PyTorch or diffusers is missing, or the graphics card has too little memory: try **Small SD** or **SD-Turbo**.
