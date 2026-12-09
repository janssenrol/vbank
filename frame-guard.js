/* Clickjacking defence for hosts that cannot send X-Frame-Options / frame-ancestors headers
   (for example GitHub Pages). If the page is loaded inside another site's frame, break out;
   if that is blocked, hide the page so it cannot be used for UI redress attacks. */
(function () {
  "use strict";
  if (window.top === window.self) return;
  try {
    window.top.location = window.self.location;
  } catch (e) {
    /* cross-origin top window refused navigation */
  }
  document.documentElement.style.display = "none";
})();
