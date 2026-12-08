(function () {
  "use strict";

  // The track holds three copies of the cards: inert clones on each side of
  // the real ones. Scrolling settles on the middle copy, then jumps back to it
  // without animation, so there is always a card to glimpse on both sides.
  function setUp(root) {
    var track = root.querySelector(".carousel-track");
    var originals = Array.prototype.slice.call(track.children);
    var count = originals.length;
    var dots = Array.prototype.slice.call(root.querySelectorAll(".carousel-dot"));
    var prev = root.querySelector("[data-carousel-prev]");
    var next = root.querySelector("[data-carousel-next]");
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function clone(card) {
      var copy = card.cloneNode(true);
      copy.setAttribute("aria-hidden", "true");
      copy.inert = true;
      return copy;
    }

    originals.slice().reverse().forEach(function (card) { track.insertBefore(clone(card), track.firstChild); });
    originals.forEach(function (card) { track.appendChild(clone(card)); });

    var slides = Array.prototype.slice.call(track.children);
    var current = count;
    var target = null;
    var settleTimer = 0;
    var pending = false;

    function inset() {
      return parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;
    }

    function positionOf(index) {
      return slides[index].offsetLeft - inset();
    }

    function nearest() {
      var left = track.scrollLeft;
      var best = 0;
      for (var i = 1; i < slides.length; i++) {
        if (Math.abs(positionOf(i) - left) < Math.abs(positionOf(best) - left)) best = i;
      }
      return best;
    }

    function jump(index) {
      track.scrollTo({ left: positionOf(index), behavior: "instant" });
    }

    function go(index) {
      target = Math.max(0, Math.min(slides.length - 1, index));
      track.scrollTo({ left: positionOf(target), behavior: reduceMotion.matches ? "instant" : "smooth" });
    }

    function paint() {
      var logical = current % count;
      dots.forEach(function (dot, i) {
        if (i === logical) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
    }

    function update() {
      pending = false;
      var index = nearest();
      if (index === target) target = null;
      if (index === current) return;
      current = index;
      paint();
    }

    function settle() {
      target = null;
      current = nearest();
      if (current < count || current >= 2 * count) {
        current = count + (current % count);
        jump(current);
      }
      paint();
    }

    track.addEventListener("scroll", function () {
      if (!pending) {
        pending = true;
        window.requestAnimationFrame(update);
      }
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(settle, 140);
    }, { passive: true });

    function base() { return target === null ? current : target; }

    prev.addEventListener("click", function () { go(base() - 1); });
    next.addEventListener("click", function () { go(base() + 1); });
    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () { go(base() - (base() % count) + i); });
    });

    track.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") { event.preventDefault(); go(base() + 1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); go(base() - 1); }
    });

    window.addEventListener("resize", function () { jump(current); });

    jump(current);
    paint();
  }

  function start() {
    document.querySelectorAll("[data-carousel]").forEach(setUp);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
