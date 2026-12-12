/* Onkar Devkar portfolio — interactions & motion */
(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var root = document.documentElement;

  /* ---- theme ---- */
  var themeBtn = $("#themeBtn");
  function paintTheme() {
    var dark = root.getAttribute("data-theme") === "dark";
    themeBtn.innerHTML = '<i class="bi ' + (dark ? "bi-sun" : "bi-moon-stars") + '"></i>';
    var m = $('meta[name="theme-color"]'); if (m) m.content = dark ? "#0b0d14" : "#ffffff";
  }
  themeBtn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    paintTheme();
  });
  paintTheme();

  /* ---- mobile menu ---- */
  var menuBtn = $("#menuBtn"), links = $("#navLinks");
  function setMenu(open) {
    links.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.innerHTML = '<i class="bi ' + (open ? "bi-x-lg" : "bi-list") + '"></i>';
  }
  menuBtn.addEventListener("click", function () { setMenu(!links.classList.contains("open")); });
  $$("#navLinks a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });

  /* ---- scroll: progress bar, nav hide/show, to-top, scrollspy ---- */
  var bar = $("#progress"), nav = $(".nav"), toTop = $("#toTop"), lastY = 0, ticking = false;
  var spy = $$("#navLinks a").map(function (a) { return { a: a, s: $(a.getAttribute("href")) }; }).filter(function (x) { return x.s; });
  function onScroll() {
    var y = window.scrollY, max = root.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? y / max * 100 : 0) + "%";
    nav.classList.toggle("nav-hide", y > lastY && y > 400 && !links.classList.contains("open"));
    lastY = y;
    toTop.classList.toggle("show", y > 600);
    var cur = null;
    spy.forEach(function (x) { if (x.s.getBoundingClientRect().top <= innerHeight * 0.35) cur = x; });
    spy.forEach(function (x) { x.a.classList.toggle("active", x === cur); });
    ticking = false;
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });

  /* ---- cursor glow ---- */
  if (finePointer && !reduce) {
    window.addEventListener("pointermove", function (e) {
      root.style.setProperty("--mx", e.clientX + "px");
      root.style.setProperty("--my", e.clientY + "px");
    }, { passive: true });
  }

  /* ---- reveal on scroll ---- */
  var reveals = $$(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else { reveals.forEach(function (el) { el.classList.add("in"); }); }

  /* ---- counters ---- */
  $$(".count").forEach(function (el) {
    var to = +el.dataset.to;
    if (reduce) { el.textContent = to; return; }
    var started = false;
    new IntersectionObserver(function (es, o) {
      if (!es[0].isIntersecting || started) return;
      started = true; o.disconnect();
      var t0 = performance.now();
      (function step(t) {
        var p = Math.min((t - t0) / 1400, 1);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    }).observe(el);
  });

  /* ---- rotating headline words ---- */
  var rot = $("#rotator");
  if (rot && !reduce) {
    var words = ["actionable insights", "interactive dashboards", "smarter decisions", "business growth"], i = 0;
    setInterval(function () {
      rot.style.transition = "opacity .35s, transform .35s"; rot.style.opacity = 0; rot.style.transform = "translateY(10px)";
      setTimeout(function () {
        i = (i + 1) % words.length; rot.textContent = words[i];
        rot.style.opacity = 1; rot.style.transform = "none";
      }, 360);
    }, 3200);
    rot.style.display = "inline-block";
  }

  /* ---- 3D tilt + magnetic buttons (fine pointers only) ---- */
  if (finePointer && !reduce) {
    $$(".tilt").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.style.transform = "perspective(900px) rotateX(" + (-y * 6) + "deg) rotateY(" + (x * 8) + "deg) translateY(-6px)";
      });
      el.addEventListener("pointerleave", function () { el.style.transform = ""; });
    });
    $$(".magnetic").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * .18) + "px," + ((e.clientY - r.top - r.height / 2) * .25 - 3) + "px)";
      });
      el.addEventListener("pointerleave", function () { el.style.transform = ""; });
    });
  }

  /* ---- skills tabs ---- */
  function tabs(btnSel, attr, paneFor) {
    var btns = $$(btnSel);
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        btns.forEach(function (x) { x.classList.remove("active"); x.setAttribute("aria-selected", "false"); });
        b.classList.add("active"); b.setAttribute("aria-selected", "true");
        var target = paneFor(b.dataset[attr]);
        $$(":scope > *", target.parentNode).forEach(function (p) { p.classList.remove("active"); });
        target.classList.add("active");
      });
    });
  }
  tabs('.tab[data-tab]', "tab", function (k) { return $("#tab-" + k); });
  tabs('.tab[data-case]', "case", function (k) { return $("#" + k); });

  /* ---- project filter ---- */
  var filters = $$(".filter"), projects = $$(".project");
  filters.forEach(function (f) {
    f.addEventListener("click", function () {
      filters.forEach(function (x) { x.classList.remove("active"); }); f.classList.add("active");
      projects.forEach(function (p) {
        var show = f.dataset.f === "all" || p.dataset.cat === f.dataset.f;
        p.classList.toggle("hide", !show);
        if (show) { p.classList.remove("pop"); void p.offsetWidth; p.classList.add("pop"); }
      });
    });
  });

  /* ---- testimonial slider ---- */
  var slides = $$(".slide"), dotsWrap = $("#dots"), idx = 0, timer;
  slides.forEach(function (_, n) {
    var d = document.createElement("button"); d.setAttribute("aria-label", "Go to testimonial " + (n + 1));
    d.addEventListener("click", function () { go(n); restart(); }); dotsWrap.appendChild(d);
  });
  function go(n) {
    idx = (n + slides.length) % slides.length;
    slides.forEach(function (s, k) { s.classList.toggle("active", k === idx); });
    $$("button", dotsWrap).forEach(function (d, k) { d.classList.toggle("active", k === idx); });
  }
  function restart() { clearInterval(timer); if (!reduce) timer = setInterval(function () { go(idx + 1); }, 6000); }
  $("#prev").addEventListener("click", function () { go(idx - 1); restart(); });
  $("#next").addEventListener("click", function () { go(idx + 1); restart(); });
  $("#slider").addEventListener("mouseenter", function () { clearInterval(timer); });
  $("#slider").addEventListener("mouseleave", restart);
  go(0); restart();

  /* ---- lightbox ---- */
  var lb = $("#lightbox"), lbImg = $("img", lb);
  $$(".thumb").forEach(function (t) {
    t.addEventListener("click", function () { lbImg.src = t.dataset.img; lb.hidden = false; document.body.style.overflow = "hidden"; });
  });
  function closeLb() { lb.hidden = true; document.body.style.overflow = ""; }
  lb.addEventListener("click", function (e) { if (e.target !== lbImg) closeLb(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lb.hidden) closeLb(); });

  /* ---- contact form ----
     Sends through EmailJS (branded HTML email, see assets/email-template.html) once the three
     values below are filled in. Until then it falls back to Formspree so the form never breaks. */
  var EMAILJS = { serviceId: "", templateId: "", publicKey: "" };

  var form = $("#contactForm"), status = $("#formStatus");
  function viaEmailJS(data) {
    return fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: EMAILJS.serviceId, template_id: EMAILJS.templateId, user_id: EMAILJS.publicKey,
        template_params: { name: data.name, email: data.email, subject: data.subject, message: data.message, time: new Date().toLocaleString() }
      })
    });
  }
  function viaFormspree() {
    return fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    if (form.elements._gotcha.value) return; // spam trap filled in: silently drop
    var data = { name: form.elements.name.value, email: form.elements.email.value, subject: form.elements.subject.value, message: form.elements.message.value };
    form.elements._subject.value = "[Portfolio] " + data.subject + " — from " + data.name;
    var useEmailJS = EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey;
    var btn = $("button[type=submit]", form);
    btn.disabled = true; status.className = "form-status"; status.textContent = "Sending…";
    (useEmailJS ? viaEmailJS(data) : viaFormspree())
      .then(function (r) {
        if (!r.ok) throw new Error();
        status.className = "form-status ok"; status.textContent = "Thank you! Your message has been sent."; form.reset();
      })
      .catch(function () {
        status.className = "form-status err"; status.textContent = "Something went wrong. Please email me directly at onkardevkar4@gmail.com.";
      })
      .finally(function () { btn.disabled = false; });
  });
})();
