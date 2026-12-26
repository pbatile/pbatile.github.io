(function () {
  var seen = Object.create(null);

  function prefetch(url) {
    if (!url || seen[url]) return;
    seen[url] = true;
    var link = document.createElement("link");
    link.rel = "prefetch";
    link.href = url;
    document.head.appendChild(link);
  }

  function consider(event) {
    var anchor = event.target && event.target.closest && event.target.closest("a[href]");
    if (!anchor) return;
    var raw = anchor.getAttribute("href");
    if (!raw || raw.charAt(0) === "#") return;
    if (/^(tel:|sms:|mailto:|javascript:)/i.test(raw)) return;
    try {
      var url = new URL(anchor.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname && url.search === location.search) return;
      prefetch(url.pathname + url.search);
    } catch (err) {}
  }

  document.addEventListener("touchstart", consider, { capture: true, passive: true });
  document.addEventListener("pointerdown", consider, { capture: true, passive: true });
  document.addEventListener("mouseover", consider, { capture: true, passive: true });
})();
