# Cra for Windows (preview)

Cra's sidebar on Windows: spaces, pinned tabs that remember where they started, favorites,
Today tabs that archive themselves, the command bar, split view, Little Windows, private
windows and Arc's keyboard shortcuts, with your Arc sidebar imported in one go.

The Mac app is Swift on Chrome's own framework and can't run on Windows. This preview is a
separate app in this folder: Electron (Chromium) for the engine, plain HTML and JavaScript
for the sidebar, and the same decisions as the Mac app where it made sense to port them:
the Arc import reads `StorableSidebar.json` the way `ArcImporter.plan` does, and the space
themes are the Mac presets.

## Try it

Download `Cra-<version>-portable.exe` (runs without installing) or `Cra-<version>-Setup.exe`
from the release. It isn't signed yet, so SmartScreen asks first: More info ▸ Run anyway.

## Build

```sh
cd windows
npm install
npm start          # run it on the machine you're on
npm test           # the sidebar model and the Arc import, under plain Node
npm run dist       # Cra-…-portable.exe and Cra-…-Setup.exe in dist/
```

From Linux or a Mac, build the Windows files with electron-builder's Wine image:

```sh
docker run --rm -v "$PWD":/project -w /project electronuserland/builder:wine \
  npx electron-builder --win portable nsis --x64 --publish never
```

## Layout

| File | What it does |
|---|---|
| `src/store.js` | The sidebar model, no Electron: spaces, pinning, moving, archiving, history, what the command bar suggests |
| `src/arc-import.js` | Arc's sidebar (Arc for Windows' own, or a copy from a Mac) as Cra spaces |
| `src/main.js` | The window, one `WebContentsView` per open tab, the command bar overlay, Little and private windows, permissions and downloads |
| `src/shortcuts.js` | Arc's keys, matched before a page sees them |
| `ui/` | The sidebar, the command bar and the Little Window bar |

Your data is `%APPDATA%\Cra\sidebar.json`.

## Keys

| Keys | Action |
|---|---|
| Ctrl T | Command bar (new tab) |
| Ctrl L | Edit the address |
| Ctrl W | Close tab (a pinned tab unloads and goes back to its pinned address) |
| Ctrl Shift T | Reopen the last closed tab |
| Ctrl S | Show or hide the sidebar |
| Ctrl D | Pin or unpin |
| Ctrl Shift C | Copy the address |
| Ctrl Shift = | Split view |
| Ctrl 1–9 | Spaces |
| Alt 1–9 | Favorites |
| Ctrl Alt ← → | Previous or next space |
| Ctrl Alt ↑ ↓, Ctrl Tab | Previous or next tab |
| Ctrl Alt N | Little Window |
| Ctrl Shift N | Private window |
| Ctrl F | Find on page |
| Ctrl , | Settings |
| Ctrl Shift L | Library (archive) |

## Not there yet

- Chrome Web Store installs (unpacked extensions load from Settings), and extension buttons.
- Boosts, Easels, Peek, Live folders, Air Traffic Control, profiles per space, password import.
- Auto-update and a signed installer.
