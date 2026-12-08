(function () {
  "use strict";

  function setUp(root) {
    var track = root.querySelector(".carousel-track");
    var slides = Array.prototype.slice.call(track.children);
    var dots = Array.prototype.slice.call(root.querySelectorAll(".carousel-dot"));
    var prev = root.querySelector("[data-carousel-prev]");
    var next = root.querySelector("[data-carousel-next]");
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    var current = -1;
    var target = null;
    var pending = false;

    function inset() {
      return parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;
    }

    function go(index) {
      target = Math.max(0, Math.min(slides.length - 1, index));
      track.scrollTo({
        left: slides[target].offsetLeft - inset(),
        behavior: reduceMotion.matches ? "auto" : "smooth"
      });
    }

    function nearest() {
      var left = track.scrollLeft + inset();
      var best = 0;
      for (var i = 1; i < slides.length; i++) {
        if (Math.abs(slides[i].offsetLeft - left) < Math.abs(slides[best].offsetLeft - left)) best = i;
      }
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 2) best = slides.length - 1;
      return best;
    }

    function update() {
      pending = false;
      var index = nearest();
      if (index === target) target = null;
      if (index === current) return;
      current = index;
      dots.forEach(function (dot, i) {
        if (i === index) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
      prev.disabled = index === 0;
      next.disabled = index === slides.length - 1;
    }

    track.addEventListener("scroll", function () {
      if (pending) return;
      pending = true;
      window.requestAnimationFrame(update);
    }, { passive: true });

    function base() { return target === null ? current : target; }

    prev.addEventListener("click", function () { go(base() - 1); });
    next.addEventListener("click", function () { go(base() + 1); });
    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () { go(i); });
    });

    track.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") { event.preventDefault(); go(base() + 1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); go(base() - 1); }
    });

    track.addEventListener("scrollend", function () { target = null; });
    window.addEventListener("resize", function () { current = -1; update(); });
    update();
  }

  function start() {
    document.querySelectorAll("[data-carousel]").forEach(setUp);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
