(function () {
  "use strict";

  var doc = document.documentElement;
  var mq = window.matchMedia ? window.matchMedia.bind(window) : function () { return { matches: false }; };
  var reduce = mq("(prefers-reduced-motion: reduce)").matches;
  var finePointer = mq("(hover: hover) and (pointer: fine)").matches;
  function each(sel, fn, root) { Array.prototype.forEach.call((root || document).querySelectorAll(sel), fn); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* ---------- Scroll-driven bits: progress bar, header, back-to-top, timeline, parallax ---------- */
  var header = document.querySelector(".header");
  var toTop = document.querySelector(".to-top");
  var bar = document.createElement("div");
  bar.className = "scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  var timelines = document.querySelectorAll(".timeline");
  var parallax = reduce ? [] : document.querySelectorAll("[data-parallax]");
  var ticking = false;

  function update() {
    ticking = false;
    var y = window.scrollY, vh = window.innerHeight;
    var max = doc.scrollHeight - vh;
    bar.style.transform = "scaleX(" + (max > 0 ? clamp(y / max, 0, 1) : 0) + ")";
    if (header) header.classList.toggle("scrolled", y > 10);
    if (toTop) toTop.classList.toggle("show", y > 600);

    // Process timeline: the line fills and steps light up as you scroll past them
    var mark = vh * 0.62;
    Array.prototype.forEach.call(timelines, function (tl) {
      var r = tl.getBoundingClientRect();
      tl.style.setProperty("--p", clamp((mark - r.top) / r.height, 0, 1).toFixed(3));
      each(".step-card", function (s) {
        var sr = s.getBoundingClientRect();
        s.classList.toggle("active", sr.top + sr.height / 2 <= mark + 1);
      }, tl);
    });

    Array.prototype.forEach.call(parallax, function (el) {
      var r = el.getBoundingClientRect();
      if (r.bottom < -120 || r.top > vh + 120) return;
      var speed = parseFloat(el.getAttribute("data-parallax")) || 0.08;
      el.style.transform = "translate3d(0," + ((r.top + r.height / 2 - vh / 2) * -speed).toFixed(1) + "px,0)";
    });
  }
  function requestUpdate() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  update();
  if (toTop) toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });

  /* ---------- Mobile nav ---------- */
  var burger = document.querySelector(".burger");
  var nav = document.querySelector(".nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      if (header) nav.style.top = Math.max(0, header.getBoundingClientRect().bottom) + "px";
      var open = nav.classList.toggle("open");
      burger.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", open);
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.style.overflow = open ? "hidden" : "";
    });
  }

  /* ---------- Services dropdown (click for touch / mobile) ---------- */
  each(".dd > button", function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var open = btn.parentElement.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  });
  document.addEventListener("click", function (e) {
    each(".dd.open", function (dd) {
      if (!dd.contains(e.target) && window.innerWidth > 960) {
        dd.classList.remove("open");
        dd.querySelector("button").setAttribute("aria-expanded", "false");
      }
    });
  });

  /* ---------- Reveal on scroll, staggered across each row ---------- */
  var REVEAL_CLASSES = ["reveal", "in", "reveal-left", "reveal-right", "reveal-zoom"];
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  function settle(el) {
    REVEAL_CLASSES.forEach(function (c) { el.classList.remove(c); });
    el.style.removeProperty("--d");
  }
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("seen"); settle(el); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        io.unobserve(el);
        el.classList.add("in", "seen");
        var delay = parseFloat(el.style.getPropertyValue("--d")) || 0;
        // Hand the element back to its own hover transitions once it has arrived
        setTimeout(function () { settle(el); }, delay + 1000);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) {
      var before = 0, top = el.offsetTop, sib = el.previousElementSibling;
      while (sib) {
        if (sib.classList.contains("reveal") && sib.offsetTop === top) before++;
        sib = sib.previousElementSibling;
      }
      if (before) el.style.setProperty("--d", Math.min(before, 5) * 90 + "ms");
      io.observe(el);
    });
  }

  /* ---------- Animated counters ---------- */
  function runCounter(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var suffix = el.getAttribute("data-suffix") || "";
    var start = null, dur = 1800;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 4))) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if (!reduce && "IntersectionObserver" in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { runCounter(en.target); co.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    each("[data-count]", function (c) { co.observe(c); });
  }

  /* ---------- Hero: rotating word ---------- */
  var rot = document.querySelector(".rotator");
  if (rot && !reduce) {
    var words = (rot.getAttribute("data-words") || "").split(",");
    var word = rot.querySelector(".w");
    var wi = 0;
    if (word && words.length > 1) {
      setInterval(function () {
        if (document.hidden) return;
        word.classList.remove("in");
        word.classList.add("out");
        setTimeout(function () {
          wi = (wi + 1) % words.length;
          word.textContent = words[wi];
          word.classList.remove("out");
          void word.offsetWidth;
          word.classList.add("in");
        }, 320);
      }, 2600);
    }
  }

  if (finePointer && !reduce) {
    /* ---------- Hero: glow follows the cursor, orbit drifts against it ---------- */
    var hero = document.querySelector(".hero");
    if (hero) {
      var hraf = 0, hx = 0, hy = 0;
      hero.addEventListener("pointermove", function (e) {
        hx = e.clientX; hy = e.clientY;
        if (hraf) return;
        hraf = requestAnimationFrame(function () {
          hraf = 0;
          var r = hero.getBoundingClientRect();
          hero.classList.add("has-pointer");
          hero.style.setProperty("--gx", (hx - r.left).toFixed(0) + "px");
          hero.style.setProperty("--gy", (hy - r.top).toFixed(0) + "px");
          hero.style.setProperty("--px", ((hx - r.left) / r.width - 0.5).toFixed(3));
          hero.style.setProperty("--py", ((hy - r.top) / r.height - 0.5).toFixed(3));
        });
      });
      hero.addEventListener("pointerleave", function () {
        hero.classList.remove("has-pointer");
        hero.style.setProperty("--px", 0);
        hero.style.setProperty("--py", 0);
      });
    }

    /* ---------- Cards: spotlight under the cursor ---------- */
    var SPOT = ".card,.showcase,.press-card,.feature,.post,.stat,.office,.step-card";
    document.addEventListener("pointermove", function (e) {
      var t = e.target.closest ? e.target.closest(SPOT) : null;
      if (!t) return;
      var r = t.getBoundingClientRect();
      t.style.setProperty("--mx", (e.clientX - r.left).toFixed(0) + "px");
      t.style.setProperty("--my", (e.clientY - r.top).toFixed(0) + "px");
    }, { passive: true });

    /* ---------- Product cards: 3D tilt ---------- */
    each("[data-tilt]", function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        el.classList.add("tilt-on");
        el.style.setProperty("--ry", (x * 7).toFixed(2) + "deg");
        el.style.setProperty("--rx", (-y * 7).toFixed(2) + "deg");
      });
      el.addEventListener("pointerleave", function () {
        el.classList.remove("tilt-on");
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      });
    });

    /* ---------- Magnetic buttons ---------- */
    each("[data-magnetic]", function (b) {
      b.addEventListener("pointermove", function (e) {
        var r = b.getBoundingClientRect();
        var x = e.clientX - (r.left + r.width / 2);
        var y = e.clientY - (r.top + r.height / 2);
        b.style.transform = "translate(" + (x * 0.22).toFixed(1) + "px," + (y * 0.32).toFixed(1) + "px)";
      });
      b.addEventListener("pointerleave", function () { b.style.transform = ""; });
    });
  }

  /* ---------- Gallery filter ---------- */
  var filterBtns = document.querySelectorAll("[data-filter]");
  Array.prototype.forEach.call(filterBtns, function (btn) {
    btn.addEventListener("click", function () {
      Array.prototype.forEach.call(filterBtns, function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.getAttribute("data-filter");
      each(".g-item", function (it) {
        var hide = f !== "all" && it.getAttribute("data-cat") !== f;
        it.classList.toggle("hide", hide);
        it.classList.remove("pop");
        if (!hide) { void it.offsetWidth; it.classList.add("pop"); }
      });
    });
  });

  /* ---------- Lightbox ---------- */
  var lb = document.querySelector(".lightbox");
  if (lb) {
    var lbImg = lb.querySelector("img"), lbCap = lb.querySelector("p");
    each(".g-item", function (it) {
      it.addEventListener("click", function () {
        var img = it.querySelector("img");
        lbImg.src = img.src; lbImg.alt = img.alt; lbCap.textContent = img.alt;
        lb.classList.add("open");
      });
    });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.tagName === "BUTTON") lb.classList.remove("open"); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") lb.classList.remove("open"); });
  }

  /* ---------- Contact form: opens the visitor's mail client (the site has no backend) ---------- */
  var form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var d = new FormData(form);
      var body = "Name: " + d.get("name") + "\nEmail: " + d.get("email") + "\nPhone: " + (d.get("phone") || "-") +
        "\nService: " + (d.get("service") || "-") + "\n\n" + d.get("message");
      window.location.href = "mailto:info@yaacreations.com?subject=" + encodeURIComponent(d.get("subject")) +
        "&body=" + encodeURIComponent(body);
      var s = form.querySelector(".form-status");
      if (s) s.textContent = "Thanks! Your email app should open now — just hit send.";
    });
  }

  /* ---------- Footer year ---------- */
  each("[data-year]", function (el) { el.textContent = new Date().getFullYear(); });
})();
