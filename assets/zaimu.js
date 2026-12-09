(function () {
  "use strict";

  document.getElementById("year").textContent = new Date().getFullYear();

  var nav = document.querySelector("[data-nav]");
  var hero = document.querySelector(".hero");

  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle("is-stuck", y > 8);
    nav.classList.toggle("on-hero", y < hero.offsetHeight - nav.offsetHeight);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-in"); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      observer.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });

  items.forEach(function (el) { observer.observe(el); });
})();
