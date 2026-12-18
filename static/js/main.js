(function () {
  'use strict';
  var root = document.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- theme toggle ---------------- */
  var toggle = document.getElementById('theme-toggle');
  function currentTheme() {
    var t = root.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) { /* storage unavailable */ }
    });
  }

  /* ---------------- reveal on scroll ---------------- */
  var revealEls = document.querySelectorAll('.fade');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }
  window.addEventListener('beforeprint', function () { revealEls.forEach(function (el) { el.classList.add('in'); }); });

  /* ---------------- nav: scrolled state + active section ---------------- */
  var nav = document.getElementById('nav');
  function onScroll() { if (nav) nav.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
  if ('IntersectionObserver' in window) {
    var visible = {};
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { visible[en.target.id] = en.isIntersecting; });
      var activeId = null;
      for (var i = 0; i < sections.length; i++) { if (visible[sections[i].id]) { activeId = sections[i].id; break; } }
      links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + activeId); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { navIO.observe(s); });
  }

  /* ---------------- size-matched baseline chart ----------------
     Mean binary error |Δ| when only the method's m = |K*| top-ranked latents are
     kept (Table 1, Fig. 2d, Appendix A.18, Table 15). Log-scaled bars. */
  var DATA = {
    t001: {
      unit: 'rescaled logit', note: '19 queries, mean m = 12.5',
      rows: [0.092, 1.45, 1.14, 1.11, 1.11, 1.51, 1.68, 1.19, 1.48]
    },
    t014: {
      unit: 'rescaled logit, per component', note: '63 queries with a non-empty set, mean m = 7.8',
      rows: [0.135, 0.492, 0.573, 0.47, 0.45, 0.42, 0.46, 0.43, 0.24]
    },
    cpg: {
      unit: 'years of predicted age', note: '32 queries, mean m = 7.8',
      rows: [0.53, 3.56, 13.45, 1.94, 2.12, 1.83, 1.78, 2.20, null]
    }
  };
  var LO = 0.05, HI = 20;
  function pct(v) {
    var p = (Math.log10(v) - Math.log10(LO)) / (Math.log10(HI) - Math.log10(LO)) * 100;
    return Math.max(1.5, Math.min(100, p));
  }
  var chart = document.getElementById('bl-chart');
  if (chart) {
    var rows = chart.querySelectorAll('.hb-row');
    var buttons = document.querySelectorAll('#bl-ctrl button');
    var unitEl = document.getElementById('bl-unit');
    var noteEl = document.getElementById('bl-note');
    function render(task) {
      var d = DATA[task];
      rows.forEach(function (row, i) {
        var v = d.rows[i];
        var fill = row.querySelector('.hb-fill');
        var val = row.querySelector('.hb-val');
        row.classList.toggle('na', v === null);
        if (v === null) { fill.style.width = '0%'; val.textContent = 'n/a'; return; }
        fill.style.width = pct(v) + '%';
        val.textContent = v < 1 ? v.toFixed(v < 0.1 ? 3 : 2) : v.toFixed(2);
      });
      if (unitEl) unitEl.textContent = d.unit;
      if (noteEl) noteEl.textContent = d.note;
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-task') === task)); });
    }
    buttons.forEach(function (b) {
      b.addEventListener('click', function () { render(b.getAttribute('data-task')); });
    });
    // start empty, then grow the bars when the chart scrolls into view
    rows.forEach(function (row) { row.querySelector('.hb-fill').style.width = '0%'; });
    if ('IntersectionObserver' in window && !reduceMotion) {
      var cio = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { render('t001'); cio.disconnect(); }
      }, { threshold: 0.2 });
      cio.observe(chart);
    } else {
      render('t001');
    }
  }

  /* ---------------- lightbox ---------------- */
  var lb = document.getElementById('lightbox');
  var lbImg = lb && lb.querySelector('img');
  function openLb(src, alt) {
    lbImg.src = src; lbImg.alt = alt || '';
    lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeLb() {
    lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  document.querySelectorAll('.figure-frame').forEach(function (fr) {
    var img = fr.querySelector('img');
    fr.setAttribute('tabindex', '0');
    fr.setAttribute('role', 'button');
    fr.setAttribute('aria-label', 'Enlarge figure');
    function go() { openLb(img.currentSrc || img.src, img.alt); }
    fr.addEventListener('click', go);
    fr.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });
  if (lb) {
    lb.addEventListener('click', closeLb);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && lb.classList.contains('open')) closeLb(); });
  }

  /* ---------------- copy BibTeX ---------------- */
  var copyBtn = document.getElementById('copy-bib');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = document.getElementById('bibtex').innerText;
      var label = copyBtn.querySelector('span');
      function done(msg) { label.textContent = msg; setTimeout(function () { label.textContent = 'Copy'; }, 1600); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done('Copied'); }, function () { done('Press Ctrl+C'); });
      } else {
        var r = document.createRange(); r.selectNodeContents(document.getElementById('bibtex'));
        var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
        done('Press Ctrl+C');
      }
    });
  }
})();
