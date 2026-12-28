/* Existing Cloudflare Web Analytics, with a browser-local QA opt-out.
   No identifier, event, form data, or new provider is collected here. */
(function () {
  "use strict";
  if (location.hostname !== "donalddlawrence.com" &&
      location.hostname !== "www.donalddlawrence.com") return;
  try {
    if (localStorage.getItem("dl_portfolio_qa") === "1") return;
  } catch (e) { /* Preserve normal site analytics when storage is unavailable. */ }
  if (document.querySelector('script[src*="static.cloudflareinsights.com/beacon.min.js"]')) return;
  var s = document.createElement("script");
  s.type = "module";
  s.src = "https://static.cloudflareinsights.com/beacon.min.js";
  s.setAttribute("data-cf-beacon", '{"token": "a42c2b35fed74b96b82178d8495a2344"}');
  document.head.appendChild(s);
}());
