# NEBULA v8 — Advanced Game Inspector

A compact, mobile-friendly browser inspector for pages and HTML5 games you own or are authorized to test.

## Repository files

- `nebula.js` — complete NEBULA v8 bundle.
- `loader.js` — universal remote loader that fetches the latest bundle from this repository.
- `README.md` — setup and update notes.

## Game tab modules

- **Overview:** context summary and shortcuts.
- **Scanner:** search primitive values and narrow results by changes.
- **Variables:** inspect global variables and add them to Watch.
- **Watch:** monitor selected expressions.
- **Scripts:** run/manage saved userscripts.
- **Profiler:** approximate FPS/frame time and browser memory where available.
- **Scene:** inspect DOM, Canvas, scripts, images, frames and stylesheets.
- **Speed:** timing controls for local testing.
- **Patch:** source-text replacement/reload workflow for local development.

The Game navigation is horizontally scrollable and designed for narrow screens. The rest of the NEBULA interface remains in its existing compact dock.

## Run

### iPhone / iPad (Safari)
1. Open the target page in Safari.
2. Create an Apple Shortcut that receives the current Safari webpage.
3. Add **Run JavaScript on Webpage**.
4. Paste the complete contents of `loader.js` into the action.
5. Run the shortcut while the target page is open.

### Desktop
Open the target page in Chrome, Edge, Firefox or another browser with developer tools. Run the complete contents of `loader.js` in the developer console.

### Android
Use a browser that provides a JavaScript console or a trusted bookmarklet/JavaScript runner, then run `loader.js` on the target page.

## Updating

Only replace `nebula.js` in this repository. `loader.js` downloads the current raw file on each launch with cache disabled, so the loader normally does not need to be updated.

Raw source: https://raw.githubusercontent.com/lennardgille1-cmyk/star-rush/main/nebula.js

## Compatibility and safety

This runs in the browser page context. It cannot inspect native app memory or bypass platform/game security. Browser security policies, cross-origin isolation, CSP, or unavailable APIs may limit features. Profiler readings are estimates and memory reporting is browser-dependent. Test on your own projects or environments where you have permission. Some changes can disrupt a page; reload to restore its original state.