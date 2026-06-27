/* =================================================================
   BLACKOAK FORGE — interactions
   ================================================================= */
(function () {
  "use strict";
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- current year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- header scrolled state ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 24);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- mobile nav ---------- */
  var navToggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");
  function closeNav() {
    if (!nav) return;
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("nav-open");
  }
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.classList.toggle("nav-open", open);
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeNav);
    });
  }

  /* ---------- reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); ro.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { ro.observe(el); });
  }

  /* ---------- active nav link ---------- */
  var sections = ["hero", "tools", "gallery", "process", "about"]
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);
  var navLinks = nav ? Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]')) : [];
  if (sections.length && "IntersectionObserver" in window) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id;
        navLinks.forEach(function (l) {
          l.classList.toggle("active", l.getAttribute("href") === "#" + id);
        });
      });
    }, { threshold: 0.5, rootMargin: "-30% 0px -55% 0px" });
    sections.forEach(function (s) { so.observe(s); });
  }

  /* ---------- embers ---------- */
  var embers = document.getElementById("embers");
  if (embers && !prefersReduced) {
    var COUNT = window.innerWidth < 640 ? 10 : 18;
    for (var i = 0; i < COUNT; i++) {
      var s = document.createElement("span");
      s.className = "ember";
      var size = 2 + Math.random() * 4;
      s.style.left = Math.random() * 100 + "%";
      s.style.width = s.style.height = size + "px";
      s.style.animationDuration = 6 + Math.random() * 8 + "s";
      s.style.animationDelay = -Math.random() * 12 + "s";
      s.style.setProperty("--drift", (Math.random() * 80 - 40) + "px");
      s.style.opacity = String(0.4 + Math.random() * 0.5);
      embers.appendChild(s);
    }
  }

  /* ---------- gallery ---------- */
  var PLATES = [
    { title: "Box-jaw Tongs", meta: "5/8\" stock · 2026", cat: "tongs", icon: "t-tongs", badge: "" },
    { title: "Cross-peen Hammer", meta: "2.5 lb head · 2026", cat: "hammers", icon: "t-hammer", badge: "" },
    { title: "Round Punch Set", meta: "H13 tool steel · 2026", cat: "punches", icon: "t-punch", badge: "Set of 4" },
    { title: "Hot-cut Hardy", meta: "1\" shank · 2025", cat: "hardy", icon: "t-hardy", badge: "" },
    { title: "V-bit Tongs", meta: "round bar · 2025", cat: "tongs", icon: "t-tongs", badge: "" },
    { title: "Rounding Hammer", meta: "3 lb · 2025", cat: "hammers", icon: "t-hammer", badge: "Commission" },
    { title: "Slot Punch", meta: "3/8\" · 2026", cat: "punches", icon: "t-punch", badge: "" },
    { title: "Bending Fork", meta: "1\" hardy hole · 2026", cat: "hardy", icon: "t-hardy", badge: "" },
    { title: "Flat-bit Tongs", meta: "1/4\" stock · 2024", cat: "tongs", icon: "t-tongs", badge: "" },
    { title: "Straight-peen Hammer", meta: "2 lb · 2026", cat: "hammers", icon: "t-hammer", badge: "" },
    { title: "Bottom Swage", meta: "1/2\" radius · 2025", cat: "hardy", icon: "t-hardy", badge: "" },
    { title: "Octagon Drifts", meta: "matched set · 2026", cat: "punches", icon: "t-punch", badge: "" }
  ];

  var grid = document.getElementById("plateGrid");
  if (grid) {
    PLATES.forEach(function (p, idx) {
      var btn = document.createElement("button");
      btn.className = "plate reveal";
      btn.type = "button";
      btn.dataset.cat = p.cat;
      btn.dataset.index = String(idx);
      btn.setAttribute("aria-label", "View " + p.title);
      btn.innerHTML =
        (p.badge ? '<span class="plate-badge">' + p.badge + "</span>" : "") +
        '<div class="plate-art"><svg aria-hidden="true"><use href="#' + p.icon + '"></use></svg></div>' +
        '<div class="plate-cap"><h3>' + p.title + "</h3><p>" + p.meta + "</p></div>";
      grid.appendChild(btn);
    });

    // reveal newly-added plates
    grid.querySelectorAll(".reveal").forEach(function (el) {
      if (prefersReduced || !("IntersectionObserver" in window)) { el.classList.add("in"); return; }
      var o = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); o.unobserve(e.target); } });
      }, { threshold: 0.1 });
      o.observe(el);
    });

    /* filters */
    var filters = document.querySelectorAll(".filter");
    filters.forEach(function (f) {
      f.addEventListener("click", function () {
        filters.forEach(function (x) { x.classList.remove("is-active"); x.setAttribute("aria-pressed", "false"); });
        f.classList.add("is-active");
        f.setAttribute("aria-pressed", "true");
        var want = f.dataset.filter;
        grid.querySelectorAll(".plate").forEach(function (pl) {
          var show = want === "all" || pl.dataset.cat === want;
          pl.classList.toggle("is-hidden", !show);
        });
      });
    });

    /* lightbox */
    var lb = document.getElementById("lightbox");
    var lbArt = document.getElementById("lbArt");
    var lbCap = document.getElementById("lbCaption");
    var lbClose = document.getElementById("lbClose");
    var lbPrev = document.getElementById("lbPrev");
    var lbNext = document.getElementById("lbNext");
    var current = 0;

    function visiblePlates() {
      return Array.prototype.slice.call(grid.querySelectorAll(".plate:not(.is-hidden)"));
    }
    function showLB(idx) {
      var p = PLATES[idx];
      if (!p) return;
      current = idx;
      lbArt.innerHTML = '<svg aria-hidden="true" viewBox="0 0 200 200"><use href="#' + p.icon + '"></use></svg>';
      lbCap.innerHTML = "<strong>" + p.title + "</strong><span>" + p.meta + "</span>";
      lb.hidden = false;
      document.body.classList.add("nav-open");
      lbClose.focus();
    }
    function hideLB() { lb.hidden = true; document.body.classList.remove("nav-open"); }
    function step(dir) {
      var vis = visiblePlates();
      if (!vis.length) return;
      var order = vis.map(function (el) { return parseInt(el.dataset.index, 10); });
      var pos = order.indexOf(current);
      pos = (pos + dir + order.length) % order.length;
      showLB(order[pos]);
    }

    grid.addEventListener("click", function (e) {
      var plate = e.target.closest(".plate");
      if (plate) showLB(parseInt(plate.dataset.index, 10));
    });
    lbClose.addEventListener("click", hideLB);
    lbPrev.addEventListener("click", function () { step(-1); });
    lbNext.addEventListener("click", function () { step(1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) hideLB(); });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") hideLB();
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "ArrowRight") step(1);
    });
  }

  /* ---------- commission: prefill tool from catalogue ---------- */
  var toolSelect = document.getElementById("tool");
  document.querySelectorAll(".tool-enquire[data-tool]").forEach(function (link) {
    link.addEventListener("click", function () {
      var val = link.dataset.tool;
      if (!toolSelect) return;
      Array.prototype.slice.call(toolSelect.options).forEach(function (o) {
        if (o.text.replace(/&amp;/g, "&") === val) toolSelect.value = o.value || o.text;
      });
      toolSelect.classList.add("flash");
    });
  });

  /* ---------- commission form validation ---------- */
  var form = document.getElementById("commissionForm");
  if (form) {
    var success = document.getElementById("formSuccess");
    function setError(field, msg) {
      var wrap = field.closest(".field");
      var err = wrap ? wrap.querySelector(".error") : null;
      wrap && wrap.classList.toggle("invalid", !!msg);
      if (err) err.textContent = msg || "";
      return !msg;
    }
    function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.name, email = form.email, tool = form.tool, details = form.details;
      var ok = true;
      ok = setError(name, name.value.trim() ? "" : "Please tell me your name.") && ok;
      ok = setError(email, validEmail(email.value.trim()) ? "" : "A valid email, please.") && ok;
      ok = setError(tool, tool.value ? "" : "Pick a tool to start.") && ok;
      ok = setError(details, details.value.trim().length >= 10 ? "" : "A little more detail helps (10+ characters).") && ok;
      if (!ok) {
        var firstBad = form.querySelector(".field.invalid input, .field.invalid select, .field.invalid textarea");
        if (firstBad) firstBad.focus();
        return;
      }

      // Demo behaviour: show success + build a mailto fallback so the request isn't lost.
      // To go live, point this at a form backend (e.g. Formspree) instead.
      var subject = "Commission request — " + tool.value;
      var body =
        "Name: " + name.value + "\n" +
        "Email: " + email.value + "\n" +
        "Tool: " + tool.value + "\n" +
        "Quantity: " + form.qty.value + "\n" +
        "Timeline: " + form.timeline.value + "\n" +
        "Budget: " + form.budget.value + "\n\n" +
        "Details:\n" + form.details.value;

      if (success) {
        form.querySelectorAll(".field, .btn-block, .form-note").forEach(function (el) { el.style.display = "none"; });
        success.hidden = false;
        success.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "center" });
      }
      // open the user's mail client as a safety net
      window.setTimeout(function () {
        window.location.href = "mailto:forge@blackoakforge.example?subject=" +
          encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      }, 400);
    });
  }
})();
