# NEBULA

A browser-based development inspector for pages and HTML5 games you own or are authorized to test.

## Files

- `nebula.js` — main NEBULA bundle.
- `loader.js` — universal remote loader. It always fetches the latest `nebula.js` from this repository.
- `README.md` — setup and usage notes.

## Install / run

### iPhone or iPad (Safari)
1. Open the target page in Safari.
2. Create an Apple Shortcut that receives the current Safari webpage.
3. Add **Run JavaScript on Webpage**.
4. Paste the complete contents of `loader.js` into that action.
5. Run the shortcut while the target page is open.

### Desktop (Chrome / Edge / Firefox)
1. Open the page you own or are authorized to test.
2. Open the browser developer console.
3. Paste the contents of `loader.js` and run it.

### Android
Use a browser that provides a JavaScript console or a trusted bookmarklet/JavaScript runner. Open the target page and run the complete contents of `loader.js`.

## Updating

Only update `nebula.js` in this repository. The loader fetches the raw file with cache disabled, so the next run downloads the latest committed version. The loader itself normally does not need to change.

Raw source URL:
`https://raw.githubusercontent.com/lennardgille1-cmyk/star-rush/main/nebula.js`

## Notes

- This is a page-context JavaScript tool. It cannot inspect native app memory or bypass platform/game security.
- Some sites block dynamic code execution or cross-origin requests. In those cases the loader may fail because of browser security policy.
- Use only on pages, games, and test environments you own or have permission to inspect.
- The Game tab includes timing, value search/watch, and source-patching features. Changes are local to the current page/session and may break the page.
