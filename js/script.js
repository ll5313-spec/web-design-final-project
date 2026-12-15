/* =========================================================
   身韵 Shenyun: site scripts (vanilla JavaScript, no libraries)
   1. Footer year
   2. Mobile navigation toggle
   3. Shenyun tabs (Home)
   4. Repertoire filter (Repertoire)
   5. Gallery lightbox (My Journey)
   6. Scroll reveal animations (all pages)
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

  /* ---------- 1. Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });


  /* ---------- 2. Mobile navigation toggle ---------- */
  var toggle = document.querySelector(".nav__toggle");
  var links = document.getElementById("nav-links");

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open);
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    // Close the menu after choosing a link (useful for same-page anchors)
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }


  /* ---------- 3. Shenyun tabs: 提 沉 冲 靠 ---------- */
  document.querySelectorAll("[data-tabs]").forEach(function (tabsEl) {
    var tabs = Array.prototype.slice.call(tabsEl.querySelectorAll('[role="tab"]'));

    function selectTab(tab, setFocus) {
      tabs.forEach(function (t) {
        var selected = t === tab;
        t.setAttribute("aria-selected", selected);
        t.tabIndex = selected ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !selected;
      });
      if (setFocus) tab.focus();
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () {
        selectTab(tab, false);
      });

      // Arrow keys move between tabs (accessible tab pattern)
      tab.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
        if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === "Home") next = tabs[0];
        if (e.key === "End") next = tabs[tabs.length - 1];
        if (next) {
          e.preventDefault();
          selectTab(next, true);
        }
      });
    });
  });


  /* ---------- 4. Repertoire filter ---------- */
  var filterBtns = document.querySelectorAll(".filter__btn");
  var works = document.querySelectorAll(".work");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var type = btn.getAttribute("data-filter");

      filterBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active);
      });

      works.forEach(function (work) {
        var show = type === "all" || work.getAttribute("data-type") === type;
        work.classList.toggle("is-hidden", !show);
        if (show) work.classList.add("is-visible"); // make sure revealed items appear
      });
    });
  });


  /* ---------- 5. Gallery lightbox ---------- */
  var lightbox = document.getElementById("lightbox");
  var items = Array.prototype.slice.call(document.querySelectorAll(".gallery__item"));

  if (lightbox && items.length) {
    var lbImg = lightbox.querySelector(".lightbox__img");
    var lbCaption = lightbox.querySelector(".lightbox__caption");
    var current = 0;
    var lastFocus = null;

    function show(index) {
      current = (index + items.length) % items.length;
      var item = items[current];
      lbImg.src = item.getAttribute("data-full");
      lbImg.alt = item.querySelector("img").alt;
      lbCaption.textContent = item.getAttribute("data-caption") + "  (" + (current + 1) + " / " + items.length + ")";
    }

    function open(index) {
      lastFocus = document.activeElement;
      show(index);
      lightbox.hidden = false;
      lightbox.classList.add("is-open");
      document.body.style.overflow = "hidden";
      lightbox.querySelector(".lightbox__close").focus();
    }

    function close() {
      lightbox.classList.remove("is-open");
      lightbox.hidden = true;
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus();
    }

    items.forEach(function (item, i) {
      item.addEventListener("click", function () {
        open(i);
      });
    });

    lightbox.querySelector(".lightbox__close").addEventListener("click", close);
    lightbox.querySelector(".lightbox__prev").addEventListener("click", function () { show(current - 1); });
    lightbox.querySelector(".lightbox__next").addEventListener("click", function () { show(current + 1); });

    // Click on the dark background closes the viewer
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) close();
    });

    // Keyboard: Esc closes, arrows browse
    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });
  }


  /* ---------- 6. Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Older browsers: just show everything
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

});
