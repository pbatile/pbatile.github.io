(function () {
  var loaded = Object.create(null);
  var swiperStarted = false;
  var galleryStarted = false;

  function loadCss(href) {
    if (document.querySelector('link[href="' + href + '"]')) return;
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    document.head.appendChild(link);
  }

  function loadScript(src) {
    if (loaded[src]) return loaded[src];
    loaded[src] = new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = src;
      script.onload = resolve;
      script.onerror = reject;
      document.body.appendChild(script);
    });
    return loaded[src];
  }

  function near(el, margin) {
    if (!el) return false;
    var rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight + margin && rect.bottom > -margin;
  }

  function initSwiper() {
    if (!window.Swiper || !document.querySelector(".reviewsSwiper")) return;
    new Swiper(".reviewsSwiper", {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: false,
      autoHeight: true,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      navigation: {
        nextEl: ".custom-next",
        prevEl: ".custom-prev",
      },
      breakpoints: {
        768: {
          slidesPerView: 2,
          spaceBetween: 24,
        },
        992: {
          slidesPerView: 2,
          spaceBetween: 30,
        },
      },
    });
  }

  function initLightbox() {
    if (!window.lightbox) return;
    lightbox.option({
      resizeDuration: 200,
      wrapAround: true,
      disableScrolling: false,
      positionFromTop: 0,
    });
  }

  function startSwiper() {
    if (swiperStarted) return swiperLoad || Promise.resolve();
    swiperStarted = true;
    loadCss("/assets/vendor/swiper-bundle.min.css");
    swiperLoad = loadScript("/assets/vendor/swiper-bundle.min.js").then(function () {
      initSwiper();
    });
    return swiperLoad;
  }

  function startGallery() {
    if (galleryStarted) return galleryStartedPromise();
    galleryStarted = true;
    loadCss("/assets/vendor/lightbox/css/lightbox.min.css");
    galleryLoad = loadScript("/assets/vendor/jquery-3.7.1.min.js")
      .then(function () {
        return loadScript("/assets/vendor/lightbox/lightbox.min.js");
      })
      .then(initLightbox);
    return galleryLoad;
  }

  var swiperLoad = null;

  var galleryLoad = null;
  function galleryStartedPromise() {
    return galleryLoad || Promise.resolve();
  }

  function maybeLoad() {
    if (!swiperStarted && near(document.getElementById("reviews"), 900)) startSwiper();
    if (!galleryStarted && near(document.getElementById("gallery"), 900)) startGallery();
  }

  document.addEventListener(
    "click",
    function (event) {
      var link = event.target.closest && event.target.closest("a[data-lightbox]");
      if (!link || window.lightbox) return;
      event.preventDefault();
      startGallery().then(function () {
        link.click();
      });
    },
    true
  );

  window.addEventListener("scroll", maybeLoad, { passive: true });
  window.addEventListener("resize", maybeLoad);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", maybeLoad);
  } else {
    maybeLoad();
  }

  window.pbaEnsureHomeWidgets = function () {
    return Promise.all([startSwiper(), startGallery()]);
  };
})();
