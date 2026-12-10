# Pets

Now and then a little pixel animal comes to visit your window. It walks in along the status bar, has a look around, sits, naps, watches your mouse, and after a while it heads off again. Pets are just for fun: they never get in the way of your work, and you can turn them off in one click.

Pets live in Aether Code, Aether Game Maker and Aether Studio. Aether Lab has them too (see [Aether Lab](lab.md#pets)).

## The pets

| Pet | What it is like | What it says |
|---|---|---|
| **Cat** | Walks, sits, and loves a nap. | "Meow.", "*purr*", "Mrrp?" |
| **Dog** | Bouncy and friendly. | "Woof!", "Ball?", "*wag wag*" |
| **Fox** | Quick, with a big tail. | "Yip!", "Hehe.", "*sniff*" |
| **Slime** | Wobbles as it moves, and stretches into a drop when you pick it up. | "Blub.", "Bloop!", "*wobble*" |
| **Ghost** | Floats above the floor instead of walking. | "Boo!", "Ooooo.", "Hi there." |
| **Chick** | Small and quick. | "Peep!", "Cheep?", "Peep peep!" |

Each pet gets a name when it arrives, like **Mochi**, **Biscuit**, **Nori**, **Waffles**, **Luna**, **Tofu** or **Pebble**. Now and then a pet cheers you on too: "Keep going!", "Did you save?", "Stretch a bit.", "Drink some water.", "Ship it!"

### Skins

Every pet comes in several colours (skins):

| Pet | Skins |
|---|---|
| Cat | Orange tabby, Black, White, Grey tabby, Cream, Lilac |
| Dog | Brown, Golden, Black, Husky, Chocolate |
| Fox | Red, Arctic, Silver, Fennec |
| Slime | Green, Blue, Pink, Purple, Gold |
| Ghost | White, Mint, Lavender, Shadow |
| Chick | Yellow, Duckling, Sparrow, Bluebird |

Pick one skin for each pet, or **Any** for a different one each visit (see [Settings](#settings)).

## What pets do

A visit goes like this:

1. A pet walks in from one side, along the top of the status bar.
2. It wanders to a spot, then **sits**, **idles**, **naps** (with little Z's) or looks around.
3. When it is awake and your mouse comes near, it **turns to look at it**: its eyes follow the pointer.
4. After about 30 seconds, it walks off the other side.

Sometimes a pet **peeks in** instead: just its face over an edge of the window (left, right, top or bottom), curious, shy, or waving. After a moment it hops in, says hello, and stays for a visit.

A pet waits to arrive while a dialog box or the command palette is open, so it never pops up in the middle of something.

## Playing with them

| Do this | What happens |
|---|---|
| **Click** a pet | You pet it. A heart floats up and it says something. A sleeping pet wakes up with a "!". |
| **Drag** a pet | You carry it. It dangles by the scruff and swings as you move. The slime stretches into a drop and wobbles. |
| **Let go gently** | It drops to the floor and goes on with its visit. |
| **Fling** it and let go | You throw it. It tumbles through the air, bounces off the walls, the ceiling and the floor, and lands. After a wild ride it is dizzy for a moment (little stars). |
| **Click it in mid-air** | You catch it: "Caught!", "Phew!", "Nice catch!" |
| **Throw the same pet twice** within 25 seconds | It faints: belly up, with X eyes, then it is gone in a puff. It is fine: the next visit is a new pet. |
| **Right-click** a pet | The pet menu (below). |

### The pet menu

Right-click a pet:

| Item | What it does |
|---|---|
| **Pet** (its name) | Pets it, like a click. |
| **Take a nap** / **Let it sleep longer** | It lies down and sleeps for a while. |
| **Shoo** | It leaves now. |
| **Call another pet** | Another pet comes now. |
| **Keep pets on screen** | Pets stay instead of leaving after a visit (the same as **Pets stay** in Settings). |
| **No more pets** | Turns pets off. Turn them back on in Settings or with **Turn Pets On or Off**. |

## Calling them

These are commands (**Ctrl+Shift+P**, then type them):

| Command | What it does |
|---|---|
| **Call a Pet Now** | A pet comes at once. |
| **A Pet Peeks In** | A pet peeks in over an edge of the window. |
| **Send the Pets Away** | Every pet leaves now. |
| **Turn Pets On or Off** | Pets visit, or not. |

Give any of them a key of your own in [Keyboard shortcuts](shortcuts.md#change-a-shortcut).

## Settings

**Settings > Look > Pets**:

| Setting | What it does |
|---|---|
| **Pets** | Little animals visit now and then. On to start with. |
| **How often** | **Rare**: every 15 to 30 minutes. **Sometimes**: every 5 to 12 (the start). **Often**: every 1 to 4. The first visit comes a little sooner. |
| **Pets stay** | Up to four pets stay on screen instead of leaving after a visit. They are remembered, and come back one by one the next time you open the app. |
| **Pets talk** | Little speech bubbles when you pet them and when they arrive. |
| **Which pets** | A card for each pet. Click a card to let it visit or stop it visiting (none ticked means all of them). **Call** on a card brings that pet now. |
| **Pet skins** | Each pet's colours: pick a skin, or **Any** for a different one each visit. |

> **Settings > General > Motion > Off** makes the pets sit still: they come and go, but do not walk, swing or tumble.

## More pets and skins

The [Aether Marketplace](extensions.md) has pets and skins:

| Extension | What it adds | Works in |
|---|---|---|
| **Cat Skins** | Siamese, Cinnamon and Russian blue | Aether Code, Game Maker, Aether Lab |
| **Dog Skins** | Dalmatian, Corgi and Silver grey | Aether Code, Game Maker, Aether Lab |
| **Fox Skins** | Cross fox, Shadow and Spirit | Aether Code, Game Maker, Aether Lab |
| **Pet Pack** | Three new pets: a frog, a penguin and a bunny | Aether Code (it runs a script) |
| **Pet Pack Skins** | A poison blue and a golden frog, an emperor and a pink penguin, a brown and a grey bunny | Aether Code |

1. Open Extensions (**Ctrl+Shift+X**) > **Aether Marketplace**, and pick the **Pets** category.
2. Press **Install**.
3. The new skins are in **Settings > Look > Pets > Pet skins** at once, with the pet's own ones.

Removing the extension takes its skins away again.

> **Pet Pack** runs a script to draw its pets. Extensions that run scripts are waiting for an update of the new apps, so for now its pets do not visit. Skin packs are only colours, so they work everywhere today.

### Make your own pet

A pet of your own can be drawn in code (on a 40 x 30 pixel canvas) or come from a sprite sheet, and a skin pack is just a list of colours. See [Making extensions: pets of your own](API.md#aether-pets-pets-of-your-own).

## Questions

**Do pets slow the app down?** No. A pet is a tiny 40 x 30 pixel picture, drawn three times bigger. When no pet is on screen, nothing is drawn at all.

**A pet is in the way.** Drag it somewhere else, **Shoo** it (right-click), or run **Send the Pets Away**.

**I never see pets.** Check that **Settings > Look > Pets** is on, and that at least one pet may visit. With **How often: Rare**, a visit can take half an hour: run **Call a Pet Now** to see one at once.

**Can pets visit in Zen mode?** Yes: they walk along the bottom of the window instead of the status bar.
