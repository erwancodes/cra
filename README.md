<p align="center">
  <img src="windows/assets/icon.png" alt="Estran logo" width="128" height="128">
</p>

<h1 align="center">Estran</h1>

<p align="center">
  A Windows browser with a sidebar instead of a tab strip, for people coming from Arc.<br>
  Free and open source. <b>An unofficial Windows port of <a href="https://github.com/crabrowser/cra">Cra</a>.</b>
</p>

<p align="center">
  <a href="https://github.com/erwancodes/cra/releases/tag/windows-latest"><b>Download for Windows</b></a> ·
  <a href="https://github.com/erwancodes/cra/issues">Report a problem</a> ·
  <a href="windows/README.md">Build it yourself</a>
</p>

> [!WARNING]
> **Estran is a stopgap.** The Cra project plans its own Windows version, with no date yet. Once it
> is out, Estran will be obsolete, and you should move to [Cra](https://github.com/crabrowser/cra).

> [!IMPORTANT]
> Estran isn't made, reviewed or supported by the Cra project. Please report its problems
> [here](https://github.com/erwancodes/cra/issues), not to Cra. On a Mac or an iPhone, use
> [Cra itself](https://crabrowser.app). Estran was called "Cra for Windows" up to version 0.2.2.

## Install

From the [download page](https://github.com/erwancodes/cra/releases/tag/windows-latest), take:

- **`Estran-…-Setup.exe`**: installs Estran and keeps it up to date.
- **`Estran-…-portable.exe`**: runs without installing, but doesn't update itself.

Estran isn't signed yet, so Windows SmartScreen shows a warning first: **More info ▸ Run anyway**.
It is made for 64-bit Windows and tested on Windows 11.

If you had "Cra for Windows", your spaces, tabs, extensions and sign-ins come along at the first launch.

## What it does

- **Spaces**, each with its theme and emoji, with pinned tabs, folders and favorites
- **Today tabs** that archive themselves
- **A command bar** (Ctrl+T) that searches your tabs, history and the web
- **Split view, Little Windows, Peek** and private windows
- **Boosts** (your own colours, fonts, CSS and JavaScript on any site) and **Easels** (boards of captures and notes)
- **Ad and tracker blocking**, on by default, decided on your PC
- **Chrome Web Store extensions**, with their buttons in the sidebar
- **Arc's shortcuts**, with Ctrl instead of ⌘, on AZERTY and QWERTZ too
- **Your Arc sidebar**, imported from Arc for Windows or from a Mac's file

All the keys are in [windows/README.md](windows/README.md#keys).

## Not there yet

- Google's Safe Browsing warnings about dangerous sites
- Extensions that need Chrome features Electron doesn't have, such as uBlock Origin Lite
- Live folders, Air Traffic Control, one profile per space, password import
- A signed installer

## This repository

Estran is the [`windows/`](windows) folder: an Electron app in plain JavaScript. The rest is the
source of the Mac and iPhone apps, as it comes from [crabrowser/cra](https://github.com/crabrowser/cra).
Only its block lists (`resources/blocklist`) are used here.

Pull requests for `windows/` are welcome, on the `windows-port` branch. Changes to the Mac or
iPhone app belong [in Cra's own repository](https://github.com/crabrowser/cra).

## Credits

- [Cra](https://github.com/crabrowser/cra) by Victor Kildahl and its contributors, whose design and decisions Estran follows
- [Wyze3306](https://github.com/Wyze3306): ad blocking, the installer, AZERTY keys and many fixes
- [Ghostery's adblocker](https://github.com/ghostery/adblocker), electron-chrome-extensions and electron-chrome-web-store

[MIT licence](LICENSE), like Cra. Estran isn't affiliated with The Browser Company, who made Arc.
