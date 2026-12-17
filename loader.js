/* NEBULA Universal Loader
 * iPhone/iPad: Apple Shortcuts -> Run JavaScript on Webpage.
 * Desktop: run in the developer console on a page you own or may test.
 * Android: use a browser with a JavaScript console or bookmarklet runner.
 */
(async function NEBULA_LOADER() {
  "use strict";
  const SOURCE_URL = "https://raw.githubusercontent.com/lennardgille1-cmyk/star-rush/main/nebula.js";
  const finish = (message) => {
    if (typeof completion === "function") completion(message || null);
    else if (message) console.error("[NEBULA]", message);
    else console.info("[NEBULA] Loader finished.");
  };
  try {
    const response = await fetch(SOURCE_URL, {
      cache: "no-store",
      headers: { "Accept": "text/plain" }
    });
    if (!response.ok) throw new Error("GitHub returned HTTP " + response.status);
    const text = await response.text();
    if (!text.trim().startsWith("javascript:")) {
      throw new Error("Downloaded file is not a NEBULA bundle.");
    }
    const code = text.trim().replace(/^javascript:\s*/, "");
    (0, eval)(code);
    finish(null);
  } catch (error) {
    const message = "Could not load NEBULA: " + (error && error.message || error);
    console.error("[NEBULA Loader]", error);
    finish(message);
  }
})();