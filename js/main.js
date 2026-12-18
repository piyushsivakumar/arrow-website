/* Arrow website behaviour. Content comes from js/content.js — edit that file, not this one. */
(function () {
  "use strict";
  var C = window.ARROW || {};
  var B = C.business || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var initials = function (n) { return String(n || "?").split(/\s+/).map(function (w) { return w[0]; }).join("").slice(0, 2).toUpperCase(); };

  /* ---------- Contact details: show only what's filled in ---------- */
  if (B.phone) {
    var tel = "tel:" + B.phone.replace(/[^\d+]/g, "");
    $$("[data-phone]").forEach(function (el) { el.textContent = B.phone; });
    $$("[data-phone-link]").forEach(function (el) { el.href = tel; el.hidden = false; });
    $$("[data-phone-row]").forEach(function (el) { el.hidden = false; });
  }
  /* Named direct lines: replace the single phone entry in the contact section and footer */
  var phones = (B.phones || []).filter(function (p) { return p && p.number; });
  if (phones.length) {
    var tel2 = function (n) { return "tel:" + String(n).replace(/[^\d+]/g, ""); };
    var qRow = $("[data-phone-row]");
    if (qRow) {
      phones.forEach(function (p) { qRow.insertAdjacentHTML("beforebegin", '<li>📞 ' + esc(p.label) + ': <a href="' + tel2(p.number) + '">' + esc(p.number) + "</a></li>"); });
      qRow.remove();
    }
    var fLink = $(".site-footer [data-phone-link]");
    if (fLink) {
      phones.forEach(function (p) { fLink.insertAdjacentHTML("beforebegin", '<a href="' + tel2(p.number) + '">' + esc(p.label) + ": " + esc(p.number) + "</a>"); });
      fLink.remove();
    }
  }
  if (B.email) {
    $$("[data-email]").forEach(function (el) { el.textContent = B.email; });
    $$("[data-email-link]").forEach(function (el) { el.href = "mailto:" + B.email; el.hidden = false; });
    $$("[data-email-row]").forEach(function (el) { el.hidden = false; });
  }
  if (B.hours) { $$("[data-hours]").forEach(function (el) { el.textContent = B.hours; }); $$("[data-hours-row]").forEach(function (el) { el.hidden = false; }); }
  if (B.address) $$("[data-address]").forEach(function (el) { el.textContent = B.address; });
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  var socials = $("[data-socials]");
  if (socials) {
    [["instagram", "Instagram"], ["facebook", "Facebook"], ["linkedin", "LinkedIn"]].forEach(function (s) {
      if (B[s[0]]) socials.insertAdjacentHTML("beforeend", '<a href="' + esc(B[s[0]]) + '" target="_blank" rel="noopener">' + s[1] + "</a>");
    });
  }

  /* ---------- Header, mobile menu, mobile bar ---------- */
  var header = $(".site-header"), nav = $("#mainNav"), toggle = $(".nav-toggle"), bar = $(".mobile-bar");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", false); }); });
  var quoteSec = $("#quote");
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle("scrolled", y > 10);
    var qTop = quoteSec ? quoteSec.getBoundingClientRect().top : 9999;
    bar.classList.toggle("show", y > 500 && qTop > window.innerHeight * 0.6);
  }
  var ticking = false;
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; onScroll(); }); } }, { passive: true }); onScroll();

  /* Highlight the current page in the menu */
  var page = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "") || "index";
  $$(".main-nav a").forEach(function (l) { if ((l.getAttribute("href") || "").replace(/\.html.*$/, "") === page) l.classList.add("active"); });

  /* ---------- Home hero slideshow ---------- */
  var hs = $$(".hero-slide"), hc = $("[data-hero-count]"), hi = 0, ht;
  function heroGo(n) {
    if (!hs.length) return;
    hs[hi].classList.remove("on"); hi = (n + hs.length) % hs.length; hs[hi].classList.add("on");
    if (hc) hc.textContent = ("0" + (hi + 1)).slice(-2) + " / " + ("0" + hs.length).slice(-2);
    var cap = $("[data-hero-cap]"); if (cap) cap.textContent = hs[hi].getAttribute("data-cap") || "";
  }
  function heroAuto() { clearInterval(ht); if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) ht = setInterval(function () { heroGo(hi + 1); }, 6000); }
  if (hs.length) {
    heroGo(0); heroAuto();
    var hp = $(".hero-prev"), hn = $(".hero-next");
    if (hp) hp.addEventListener("click", function () { heroGo(hi - 1); heroAuto(); });
    if (hn) hn.addEventListener("click", function () { heroGo(hi + 1); heroAuto(); });
  }

  /* ---------- Stats strip ---------- */
  var stats = (C.stats || []).filter(function (s) { return s.value; });
  if (stats.length && $("[data-stats]")) {
    $("[data-stats]").innerHTML = stats.map(function (s) { return '<div class="stat"><b>' + esc(s.value) + "</b><span>" + esc(s.label) + "</span></div>"; }).join("");
    $("#stats").hidden = false;
  }

  /* ---------- Trust badges (only true ones) ---------- */
  var trust = [];
  if (B.insured) trust.push("Fully insured");
  if (B.bonded) trust.push("Bonded");
  if (B.wsib) trust.push("WSIB covered");
  if (trust.length && $("[data-trust]")) $("[data-trust]").innerHTML = trust.map(function (t) { return "<span>✓ " + t + "</span>"; }).join("");

  /* ---------- Testimonials ---------- */
  var tWrap = $("[data-testimonials]");
  var tList = (C.testimonials || []).slice();
  var tSample = false;
  if (!tList.length && C.showSamples && (C.sampleTestimonials || []).length) {
    tSample = true;
    tList = C.sampleTestimonials.slice();
  }
  if (!tWrap) {
  } else if (tList.length) {
    tWrap.innerHTML = tList.map(function (t) {
      var stars = "★★★★★".slice(0, Math.max(0, Math.min(5, t.rating || 5)));
      return '<figure class="t-card reveal">' +
        
        '<div class="t-stars" aria-label="' + (t.rating || 5) + ' out of 5 stars">' + stars + "</div>" +
        '<blockquote class="t-quote">“' + esc(t.quote) + "”</blockquote>" +
        '<figcaption class="t-who"><span class="t-avatar">' + esc(initials(t.name)) + "</span><div><b>" + esc(t.name) + "</b><span>" + esc([t.role, t.location].filter(Boolean).join(" · ")) + "</span></div></figcaption></figure>";
    }).join("");
  } else {
    var revSec = $("#reviews"); if (revSec) revSec.hidden = true;
    $$('a[href$="#reviews"]').forEach(function (l) { l.remove(); });
  }
  if (B.googleReviewsUrl && $("[data-google-reviews]")) { var g = $("[data-google-reviews]"); g.hidden = false; $("a", g).href = B.googleReviewsUrl; }

  /* ---------- Before / after proof ---------- */
  var baWrap = $("[data-before-after]");
  var ba = (C.beforeAfter || []).slice();
  var baSample = false;
  if (ba.length && baWrap) {
    baWrap.innerHTML = ba.map(function (p) {
      var before = p.before ? '<img src="' + esc(p.before) + '" alt="Before: ' + esc(p.title) + '" loading="lazy">' : '<div class="ba-img ba-sample-before"><div class="ba-sample-text">Before photo</div></div>';
      var after = p.after ? '<img class="ba-after" src="' + esc(p.after) + '" alt="After: ' + esc(p.title) + '" loading="lazy">' : '<div class="ba-img ba-after ba-sample-after"><div class="ba-sample-text">After photo</div></div>';
      return '<div class="ba reveal"><div class="ba-frame">' + before + after +
        '<span class="ba-label l">Before</span><span class="ba-label r">After</span><span class="ba-handle"></span>' +
        '<input class="ba-range" type="range" min="0" max="100" value="50" aria-label="Compare before and after"></div>' +
        '<div class="ba-meta"><div><b>' + esc(p.title) + "</b><br><span>" + esc(p.location || "") + "</span></div>" +
        (baSample ? '<span class="sample-flag">Sample</span>' : (p.time ? "<span>⏱ " + esc(p.time) + "</span>" : "")) + "</div></div>";
    }).join("");
    $$(".ba-frame").forEach(function (f) {
      var r = $(".ba-range", f);
      var set = function (v) { f.style.setProperty("--pos", v + "%"); };
      r.addEventListener("input", function () { set(r.value); });
      // gentle hint animation the first time it scrolls into view
      f._hint = function () { var v = 50, d = 1, n = 0; var t = setInterval(function () { v += d * 2; if (v > 68 || v < 32) { d = -d; n++; } set(v); if (n > 2 && Math.abs(v - 50) < 2) { clearInterval(t); set(50); } }, 16); };
    });
  } else {

  }
  var gal = $("[data-gallery]");
  if (gal) (C.gallery || []).forEach(function (g) {
    gal.insertAdjacentHTML("beforeend", '<figure><img src="' + esc(g.src) + '" alt="' + esc(g.caption || "Our work") + '" loading="lazy">' + (g.caption ? "<figcaption>" + esc(g.caption) + "</figcaption>" : "") + "</figure>");
  });

  /* ---------- Portfolio slideshow ---------- */
  var PF = C.portfolio || [], pfTabs = $("[data-pf-tabs]"), pfTrack = $("[data-pf-track]"), pfDots = $("[data-pf-dots]");
  if (pfTrack && PF.length) {
    pfTabs.innerHTML = PF.map(function (c, i) { return '<button type="button" role="tab" aria-selected="' + (i === 0) + '" data-i="' + i + '">' + esc(c.tab) + "</button>"; }).join("");
    var slideHTML = function (sl) {
      var media;
      if (sl.before && sl.after) {
        media = '<div class="ba-frame"><img src="' + esc(sl.before) + '" alt="Before: ' + esc(sl.room) + '" loading="lazy"><img class="ba-after" src="' + esc(sl.after) + '" alt="After: ' + esc(sl.room) + '" loading="lazy">' +
          '<span class="ba-label l">Before</span><span class="ba-label r">After</span><span class="ba-handle"></span><input class="ba-range" type="range" min="0" max="100" value="50" aria-label="Compare before and after: ' + esc(sl.room) + '"></div>';
      } else {
        media = '<div class="pf-photo"><img src="' + esc(sl.img || sl.after || "") + '" alt="' + esc(sl.room) + '" loading="lazy"></div>';
      }
      return '<figure class="pf-slide">' + media + '<figcaption><b>' + (sl.group ? '<small>' + esc(sl.group) + '</small>' : "") + esc(sl.room) + "</b>" + (sl.note ? "<span>⏱ " + esc(sl.note) + "</span>" : "") + "</figcaption></figure>";
    };
    var pfShow = function (i) {
      $$("button", pfTabs).forEach(function (b, j) { b.setAttribute("aria-selected", i === j); });
      var slides = PF[i].slides || [];
      pfTrack.innerHTML = slides.map(slideHTML).join("");
      pfTrack.scrollLeft = 0;
      pfDots.innerHTML = slides.map(function (_, j) { return '<button type="button" aria-label="Photo ' + (j + 1) + '"' + (j ? "" : ' class="on"') + "></button>"; }).join("");
      $$(".ba-frame", pfTrack).forEach(function (f) { var r = $(".ba-range", f); r.addEventListener("input", function () { f.style.setProperty("--pos", r.value + "%"); }); });
      $$("button", pfDots).forEach(function (d, j) { d.addEventListener("click", function () { pfGo(j); }); });
    };
    var pfIndex = function () { var w = pfTrack.firstElementChild ? pfTrack.firstElementChild.getBoundingClientRect().width + 20 : 1; return Math.round(pfTrack.scrollLeft / w); };
    var pfGo = function (j) { var s = pfTrack.children[Math.max(0, Math.min(j, pfTrack.children.length - 1))]; if (s) pfTrack.scrollTo({ left: s.offsetLeft - pfTrack.offsetLeft, behavior: "smooth" }); };
    pfTrack.addEventListener("scroll", function () { var k = pfIndex(); $$("button", pfDots).forEach(function (d, j) { d.classList.toggle("on", j === k); }); }, { passive: true });
    $(".pf-nav.prev").addEventListener("click", function () { pfGo(pfIndex() - 1); });
    $(".pf-nav.next").addEventListener("click", function () { pfGo(pfIndex() + 1); });
    pfTrack.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") { e.preventDefault(); pfGo(pfIndex() + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); pfGo(pfIndex() - 1); } });
    $$("button", pfTabs).forEach(function (b) { b.addEventListener("click", function () { pfShow(+b.getAttribute("data-i")); }); });
    pfShow(0);
  }

  /* ---------- Team ---------- */
  var team = $("[data-team]");
  if (team) (C.team || []).forEach(function (m) {
    var face = m.photo ? '<img src="' + esc(m.photo) + '" alt="' + esc(m.name) + '">' : esc(initials(m.name));
    team.insertAdjacentHTML("beforeend", '<div class="member"><div class="face">' + face + "</div><b>" + esc(m.name) + "</b><span>" + esc(m.role) + "</span>" +
      (m.bio ? "<p>" + esc(m.bio) + "</p>" : "") + (m.linkedin ? '<p><a href="' + esc(m.linkedin) + '" target="_blank" rel="noopener">LinkedIn</a></p>' : "") + "</div>");
  });

  /* ---------- Service areas (numbered by priority) ---------- */
  var A = C.serviceAreas || {};
  var areaWrap = $("[data-areas]");
  if (areaWrap) {
    areaWrap.innerHTML = (A.regions || []).map(function (r, i) {
      return '<article class="area-card reveal' + (i ? " delay-" + Math.min(i, 3) : "") + (i === 0 ? " primary" : "") + '">' +
        '<div class="area-img">' + (r.image ? '<img src="' + esc(r.image) + '" alt="" loading="lazy">' : "") +
        '<span class="area-rank">' + (i + 1) + "</span>" + (r.tag ? '<span class="area-tag">' + esc(r.tag) + "</span>" : "") + "</div>" +
        '<div class="area-body"><h3>' + esc(r.title) + "</h3>" + (r.blurb ? "<p>" + esc(r.blurb) + "</p>" : "") +
        '<ul class="pill-list">' + (r.places || []).map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></div></article>";
    }).join("");
  }
  var areaNote = $("[data-area-note]"); if (areaNote) areaNote.textContent = A.note || "";

  /* ---------- Service tabs ---------- */
  var tabs = $$(".svc-tabs [role=tab]");
  function selectTab(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
      var p = document.getElementById(t.getAttribute("aria-controls"));
      p.hidden = !on;
    });
  }
  var hashTab = tabs.filter(function (t) { return "#" + t.getAttribute("aria-controls") === location.hash; })[0];
  if (hashTab) { selectTab(hashTab); setTimeout(function () { var st = $(".svc-tabs"); if (st) st.scrollIntoView(); }, 50); }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { selectTab(t); });
    t.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        var n = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
        n.focus(); selectTab(n);
      }
    });
  });

  /* ---------- Pre-fill the quote form from "Get a quote" buttons ---------- */
  function prefill(sel, val) { var s = document.getElementById(sel); if (s && val) $$("option", s).forEach(function (o) { if (o.textContent === val) s.value = val; }); }
  /* Links like contact.html?service=...&role=... pre-select the form */
  try {
    var qp = new URLSearchParams(location.search);
    prefill("serviceSelect", qp.get("service")); prefill("roleSelect", qp.get("role"));
  } catch (e) {}

  /* ---------- Form: optional external endpoint (non-Netlify hosts) ---------- */
  var form = $(".quote-form");
  if (form && C.formEndpoint) {
    form.removeAttribute("data-netlify");
    form.action = C.formEndpoint;
  }

  /* ---------- Active nav link + scroll reveal ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          var f = $(".ba-frame", e.target); if (f && f._hint && !f._hinted) { f._hinted = true; setTimeout(f._hint, 400); }
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0, rootMargin: "0px 0px 10% 0px" });
    $$(".reveal").forEach(function (el) { io.observe(el); });

    var links = $$(".main-nav a");
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) links.forEach(function (l) { l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(function (l) { var h = l.getAttribute("href") || ""; if (h.charAt(0) === "#") { var s = document.querySelector(h); if (s) so.observe(s); } });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("in"); });
  }
})();
