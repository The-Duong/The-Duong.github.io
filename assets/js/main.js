(function () {
  'use strict';

  var root = document.documentElement;

  /* ---------- theme toggle ---------- */
  var toggle = document.getElementById('theme-toggle');
  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    try { localStorage.setItem('theme', theme); } catch (e) {}
    if (toggle) {
      toggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    }
  }
  if (toggle) {
    toggle.setAttribute('aria-label', root.getAttribute('data-theme') === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    toggle.addEventListener('click', function () {
      setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  }

  /* ---------- footer year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- publication filters ---------- */
  var pubs = Array.prototype.slice.call(document.querySelectorAll('.pub'));
  var groups = Array.prototype.slice.call(document.querySelectorAll('.pub-group'));
  var areaChips = Array.prototype.slice.call(document.querySelectorAll('[data-filter-area]'));
  var statusChips = Array.prototype.slice.call(document.querySelectorAll('[data-filter-status]'));
  var summary = document.getElementById('filter-summary');
  var empty = document.getElementById('pub-empty');
  var state = { area: 'all', status: 'all' };

  var areaNames = {
    qml: 'Quantum ML & Algorithms',
    net: 'Quantum Networking',
    agent: 'Multi-Agent & Agentic AI',
    opt: 'Optimization & Systems',
    early: 'Deep Learning & Signal Processing'
  };
  var statusNames = {
    published: 'published or accepted',
    review: 'under review',
    preprint: 'posted as preprints',
    progress: 'in preparation'
  };

  function matches(p, area, status) {
    return (area === 'all' || p.getAttribute('data-area') === area) &&
           (status === 'all' || p.getAttribute('data-status') === status);
  }

  function countWhere(area, status) {
    var n = 0;
    pubs.forEach(function (p) { if (matches(p, area, status)) n++; });
    return n;
  }

  function setCount(el, n) {
    var badge = el.querySelector('.n');
    if (!badge) {
      badge = document.createElement('span');
      badge.className = 'n';
      el.appendChild(badge);
    }
    badge.textContent = n;
  }

  function apply() {
    var shown = 0;
    pubs.forEach(function (p) {
      var ok = matches(p, state.area, state.status);
      p.hidden = !ok;
      if (ok) shown++;
    });

    groups.forEach(function (g) {
      var visible = g.querySelectorAll('.pub:not([hidden])').length;
      g.hidden = visible === 0;
      var head = g.querySelector('.group-head');
      if (head) setCount(head, visible);
    });

    // chip counts reflect the *other* active filter
    areaChips.forEach(function (c) {
      var a = c.getAttribute('data-filter-area');
      c.setAttribute('aria-pressed', String(a === state.area));
      setCount(c, countWhere(a, state.status));
    });
    statusChips.forEach(function (c) {
      var s = c.getAttribute('data-filter-status');
      c.setAttribute('aria-pressed', String(s === state.status));
      setCount(c, countWhere(state.area, s));
    });

    if (empty) empty.hidden = shown > 0;

    if (summary) {
      var text;
      if (state.area === 'all' && state.status === 'all') {
        text = 'Showing all ' + shown + ' papers and manuscripts';
      } else {
        text = 'Showing ' + shown + ' ' + (shown === 1 ? 'paper' : 'papers');
        if (state.status !== 'all') text += ' ' + statusNames[state.status];
        if (state.area !== 'all') text += ' · ' + areaNames[state.area];
      }
      summary.textContent = text + '.';
    }
  }

  areaChips.forEach(function (c) {
    c.addEventListener('click', function () {
      state.area = c.getAttribute('data-filter-area');
      apply();
    });
  });
  statusChips.forEach(function (c) {
    c.addEventListener('click', function () {
      state.status = c.getAttribute('data-filter-status');
      apply();
    });
  });

  /* ---------- research-area cards: counts + jump to filtered list ---------- */
  Array.prototype.slice.call(document.querySelectorAll('[data-count-area]')).forEach(function (el) {
    el.textContent = countWhere(el.getAttribute('data-count-area'), 'all');
  });
  Array.prototype.slice.call(document.querySelectorAll('[data-goto-area]')).forEach(function (card) {
    card.addEventListener('click', function () {
      state.area = card.getAttribute('data-goto-area');
      state.status = 'all';
      apply();
      var target = document.getElementById('publications');
      if (target) target.scrollIntoView({ block: 'start' });
    });
  });

  if (pubs.length) apply();

  /* ---------- active section in the nav ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  if ('IntersectionObserver' in window && navLinks.length) {
    var byId = {};
    navLinks.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.remove('active'); });
        var link = byId[entry.target.id];
        if (link) link.classList.add('active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(byId).forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) observer.observe(sec);
    });
  }
})();
