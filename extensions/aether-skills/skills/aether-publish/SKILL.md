---
name: aether-publish
description: Share games and apps made with Aether - export for the web (HTML5), Windows (.exe) and Android (.apk), publish to GitHub Pages so anyone can play from a link, upload to itch.io, and host multiplayer games. Use when the person wants to share, publish, release, deploy or upload an Aether game or app, or put it on GitHub, the web, itch.io, a phone or another PC.
---

# Sharing what Aether makes

## The ways out

| what | where in Aether | what you get |
|---|---|---|
| Web game | Scene ribbon > **Web** (or Export > Web game) | `export/web/` in the game folder: `index.html` and its files; plays in any browser and on phones |
| Published web game | Scene ribbon > **Publish** | the web game on GitHub Pages: `https://<user>.github.io/<repo>/` |
| Windows app | Scene ribbon > **Windows** | `export/windows/<Name>/<Name>.exe`, runs without Aether |
| Android app | Scene ribbon > **Android** | `export/android/<Name>.apk` (signed; install by opening it on the phone) |
| All three | Scene ribbon > **PC + phone apps** | the web, Windows and Android builds at once |
| An app (App Maker `.aeapp`, Aether Script `.aes`, a web page `index.html`) | the **APPS** tab > Make it an app: **Windows app**, **Android app**, **Web**, **Publish** | `Apps/` next to the file (`<Name> (web)/` for the web) |
| An Aether Script program without Aether | `aes page program.aes` | a folder with `index.html` |

Export is done in Aether (it packs the scenes, scripts, sprites and sounds and the engine). If you can't press the
buttons, tell the person exactly which one to press, then continue with the files it makes.

## GitHub Pages (Publish)

Publish makes the web build fresh, then uploads it through GitHub's API and turns Pages on:

- **Repository**: a new name makes a new **public** repository in the person's account (GitHub Pages needs a public
  repository on a free account). One of theirs keeps its files: the build goes on its own **gh-pages** branch, so
  the source on `main` is untouched. A tick puts it on `main` instead, for a repository that is only the game.
- **Sign-in**: the GitHub CLI's (`gh auth login`), or a token the person pastes once (classic, with the `repo`
  permission: github.com/settings/tokens). Aether keeps it encrypted with the system keychain, never in settings.
- **Publishing again** replaces the site with the new build (a new commit on the same branch). The first time, the
  page can take a minute to appear.
- Never ask the person for their token in chat, and never write a token into a file. If they want you to publish
  from a terminal instead, use their own `gh` sign-in:

```
gh repo create my-game --public --source . --push       # the game's source, if they want it on GitHub
cd export/web && git init -b gh-pages && git add . && git commit -m "Publish" && git push -f https://github.com/<user>/my-game.git gh-pages
gh api -X POST repos/<user>/my-game/pages -f "source[branch]=gh-pages" -f "source[path]=/"
```

## itch.io

Zip the **contents** of `export/web/` (so `index.html` is at the top of the zip), make a new project on itch.io,
"Kind of project: HTML", upload the zip, tick "This file will be played in the browser", and set the viewport to the
scene's size (often 960 x 540 or 1280 x 720). Tick "Mobile friendly" when the game has phone controls.

## Before sharing: a checklist

1. `check_game` finds nothing, and `test_game` plays the main scene through.
2. The project file's name, platforms (pc, phone) and orientation are right; phone games have on-screen controls
   (Game settings > Phone and tablet).
3. There is a start screen, and win and lose screens with a way to play again.
4. Every sound and sprite the scenes use is in the game folder (`check_game` lists missing ones).
5. Multiplayer: Same Wi-Fi games are hosted from Aether (Host); online games need the Firebase setup in Game settings.

After publishing, give the person the link and say what to try on a phone.
