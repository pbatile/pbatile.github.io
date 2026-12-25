(function () {
  function play(facade) {
    if (!facade || facade.getAttribute("data-playing") === "true") return;
    var id = facade.getAttribute("data-yt");
    var title = facade.getAttribute("data-title") || "PBA Tile & Marble video";
    if (!id) return;
    facade.setAttribute("data-playing", "true");
    var iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0";
    iframe.title = title;
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    iframe.loading = "lazy";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    var button = facade.querySelector(".yt-facade-btn");
    if (button) button.replaceWith(iframe);
    else facade.appendChild(iframe);
  }

  document.addEventListener("click", function (event) {
    var button = event.target.closest(".yt-facade-btn");
    if (!button) return;
    play(button.closest(".yt-facade"));
  });
})();
