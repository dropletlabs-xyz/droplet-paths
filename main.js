/* Droplet Paths — page script. Builds every section from courses.js.
   Language: saved choice, then ?lang=zh|en, then the browser's language.
   Debug: ?static freezes motion and keeps the still picture (screenshots), ?bare shows the film alone
   (tools/capture.mjs), ?q=bitcoin opens with that search already run, ?menu opens the phone menu. */
(function () {
  'use strict';
  var P = window.PATHS, C = window.COPY, courses = P.courses, doc = document, html = doc.documentElement;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };
  var Q = new URLSearchParams(location.search);
  var STATIC = Q.has('static'), BARE = Q.has('bare');
  if (STATIC) html.classList.add('static');
  if (BARE) html.classList.add('bare');
  /* Saving for offline use needs this page and the courses under one address (a service worker cannot serve another site).
     Where they are apart, the offline row stays hidden and the copy that mentions it is swapped. ?nooffline previews that. */
  var OFFLINE = !Q.has('nooffline') && (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) || P.courses.every(function (c) {
    try { return new URL(c.url, location.href).origin === location.origin; } catch (e) { return false; }
  }));

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var num = function (n) { return Number(n).toLocaleString('en-US'); };
  var pad = function (i) { return (i < 9 ? '0' : '') + (i + 1); };

  /* ---------- language ---------- */
  var lang = null;
  try { lang = localStorage.getItem('dl-paths-lang'); } catch (e) {}
  var ql = Q.get('lang'); if (ql === 'zh' || ql === 'en') lang = ql;
  if (lang !== 'zh' && lang !== 'en') lang = /^zh/i.test(navigator.language || '') ? 'zh' : 'en';
  function T(key) { return key.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, C[lang]); }
  function L(obj) { return obj ? (obj[lang] != null ? obj[lang] : obj.en) : ''; }

  var sum = function (k) { return courses.reduce(function (a, c) { return a + (c[k] || 0); }, 0); };
  var totals = { count: courses.length, lessons: sum('lessons'), demos: sum('demos'), stages: sum('stages') };
  var WORD = {
    en: ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'],
    zh: ['零', '一', '两', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二']
  };
  function fill(s) {
    var w = WORD[lang][totals.count] || String(totals.count);
    return String(s).replace(/\{N\}/g, w).replace(/\{n\}/g, w.toLowerCase())
      .replace(/\{count\}/g, num(totals.count)).replace(/\{lessons\}/g, num(totals.lessons))
      .replace(/\{demos\}/g, num(totals.demos)).replace(/\{stages\}/g, num(totals.stages));
  }
  /* a headline: *…* marks the emphasised part; each part stays on one line where there is room */
  function headline(s) {
    return fill(s).split('*').map(function (part, i) {
      part = part.trim(); if (!part) return '';
      return '<' + (i % 2 ? 'em' : 'span') + ' class="nb">' + esc(part) + '</' + (i % 2 ? 'em' : 'span') + '>';
    }).filter(Boolean).join(lang === 'zh' ? '' : ' ');
  }
  var siteUrl = function (k) { return P.site[k] + '?lang=' + lang; };
  var ext = function (url) { return ' href="' + url + '" target="_blank" rel="noopener"'; };

  /* ---------- render ---------- */
  function renderText() {
    html.lang = lang === 'zh' ? 'zh-CN' : 'en';
    doc.title = T('meta.title');
    var md = $('meta[name="description"]'); if (md) md.content = T('meta.desc');
    if (lang === 'zh' && !$('#zhfont')) {
      var l = doc.createElement('link'); l.id = 'zhfont'; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@300;400;500;600&family=Noto+Serif+SC:wght@500&display=swap';
      doc.head.appendChild(l);
    }
    $$('[data-t]').forEach(function (el) { var v = T(el.dataset.t); if (typeof v === 'string') el.textContent = fill(v); });
    $$('[data-act="lang"]').forEach(function (b) { b.textContent = T('nav.lang'); });
    $$('[data-site]').forEach(function (a) { a.href = siteUrl(a.dataset.site); });
    $('#navLinks').setAttribute('aria-label', T('nav.main'));
    $('.burger').setAttribute('aria-label', T('nav.menu'));
    $('#seekInput').placeholder = T('courses.ph');
  }

  function renderHero() {
    $('#heroKicker').textContent = T('hero.kicker');
    $('#heroTitle').innerHTML = headline(T('hero.title'));
    $('#heroLede').textContent = T('hero.lede');
    var two = function (long, short) { return short ? '<span class="l">' + esc(long) + '</span><span class="s">' + esc(short) + '</span>' : esc(long); };
    $('#heroFacts').innerHTML = T('hero.facts').map(function (f) {
      return '<div><dt>' + two(f[0], f[2]) + '</dt><dd>' + two(fill(f[1]), f[3]) + '</dd></div>';
    }).join('');
  }

  var curId = courses[0].id;
  function renderCourses() {
    var other = lang === 'en' ? 'zh' : 'en', K = T('courses');
    $('#wkList').innerHTML = courses.map(function (c, i) {
      return '<a class="wk-row" data-id="' + c.id + '"' + ext(c.url) + ' style="--c:' + c.color + '">' +
        '<span class="n">' + pad(i) + '</span>' +
        '<span class="wk-thumb" aria-hidden="true"><img src="assets/stills/' + c.id + '-s.jpg" alt="" width="192" height="192" loading="lazy" decoding="async"></span>' +
        '<span class="wk-main"><span class="name">' + esc(L(c.name)) + '<i></i></span>' +
          '<span class="tag">' + esc(L(c.subject)) + ' · ' + esc(c.name[other] || '') + '</span><span class="why" hidden></span></span>' +
        '<span class="f" data-n="' + pad(i) + '" data-off="' + esc(K.saved) + '">' + c.lessons + ' ' + esc(K.lessons) + ' · ' + c.demos + ' ' + esc(K.demos) + '</span>' +
        '<span class="go" aria-hidden="true">→</span></a>';
    }).join('') + '<p class="wk-none" id="wkNone" hidden></p>';
    $('#stage').innerHTML = courses.map(function (c, i) {
      return '<a class="stage-p" data-id="' + c.id + '"' + ext(c.url) + ' tabindex="-1" style="--c:' + c.color + '55">' +
        '<img src="assets/stills/' + c.id + '.jpg" alt="" width="1000" height="1000" loading="lazy" decoding="async">' +
        '<span class="stage-top"><span>' + pad(i) + ' · ' + esc(L(c.subject)) + '</span><span>' + esc(c.name[other] || '') + '</span></span>' +
        '<span class="stage-body"><span class="stage-name">' + esc(L(c.name)) + '</span>' +
          '<span class="stage-line">' + esc(L(c.line)) + '</span>' +
          '<span class="stage-tags">' + L(c.tags).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</span>' +
          '<span class="stage-facts"><span>' + c.stages + ' ' + esc(K.stages) + '</span><span>' + c.lessons + ' ' + esc(K.lessons) + '</span><span>' + c.demos + ' ' + esc(K.demos) + '</span>' +
            '<span class="go">' + esc(K.enter) + ' <span aria-hidden="true">→</span></span></span></span></a>';
    }).join('');
    /* a picture that is missing (a course added before its stills were made) leaves the course colour showing */
    $$('#wkList img, #stage img').forEach(function (im) { im.addEventListener('error', function () { im.remove(); }); });
    $$('.wk-row').forEach(function (r) {
      r.addEventListener('mouseenter', function () { pick(r.dataset.id); });
      r.addEventListener('focus', function () { pick(r.dataset.id); });
    });
    pick(curId);
    applySearch();
  }
  /* the list drives the stage beside it */
  function pick(id) {
    curId = id;
    $$('.wk-row').forEach(function (r) { r.classList.toggle('on', r.dataset.id === id); });
    $$('.stage-p').forEach(function (x) { x.classList.toggle('on', x.dataset.id === id); });
  }

  function renderSections() {
    var PR = T('promise'), M = T('more');
    $('#promiseTitle').innerHTML = headline(PR.title);
    $('#promiseItems').innerHTML = PR.items.map(function (it) {
      if (!OFFLINE && it.alt) it = it.alt;
      return '<div><p class="k">' + esc(it.k) + '</p><h3>' + esc(it.h) + '</h3><p>' + esc(fill(it.p)) + '</p></div>';
    }).join('');
    $('#howRows').innerHTML = T('how.rows').map(function (r, i) {
      return '<div class="row rv"><h3 class="h3"><span>' + pad(i) + '</span>' + esc(r.h) + '</h3><p>' + esc(r.p) + '</p><p class="f">' + esc(fill(!OFFLINE && r.fAlt ? r.fAlt : r.f)) + '</p></div>';
    }).join('');
    var tile = function (k, url) {
      return '<a class="tile ' + k + ' rv"' + ext(url) + '><span class="k"><i></i>' + esc(M[k].k) + '</span><span class="tile-name">' + esc(M[k].name) + '</span>' +
        '<span class="tile-tag">' + esc(M[k].line) + ' <span aria-hidden="true">↗</span></span></a>';
    };
    $('#tiles').innerHTML = tile('base', siteUrl('base')) + tile('labs', siteUrl('home'));
  }

  function renderFooter() {
    var F = T('foot');
    var col = function (title, links, cls) { return '<div class="foot-col' + (cls ? ' ' + cls : '') + '"><span class="mono">' + esc(title) + '</span>' + links + '</div>'; };
    var a = function (url, label) { return '<a' + ext(url) + '>' + esc(label) + '</a>'; };
    $('#footNav').innerHTML =
      col(F.courses, '<div class="two">' + courses.map(function (c) { return a(c.url, L(c.name)); }).join('') + '</div>', 'wide') +
      col(F.community, a(siteUrl('base'), F.base) + '<a href="#top">' + esc(F.paths) + '</a>') +
      col(F.company, a(siteUrl('about'), F.about) + '<a href="mailto:' + P.site.email + '">' + esc(F.contact) + '</a>') +
      col(F.legal, a(siteUrl('privacy'), F.privacy) + a(siteUrl('terms'), F.terms));
  }

  function renderSheet() {
    var N = T('nav'), M = T('more'), open = $('#sheet').classList.contains('open');
    var item = function (url, name, small, color, arrow) {
      return '<a class="sheet-item"' + ext(url) + ' style="--c:' + color + '"><i></i><span>' + esc(name) + '</span><small>' + esc(small) + '</small><span class="go" aria-hidden="true">' + arrow + '</span></a>';
    };
    $('#sheet').innerHTML =
      '<div class="sheet-top"><a class="logo" href="#top" aria-label="Droplet Paths"><img src="assets/logo-horizontal-dark-t.png" alt="Droplet Labs" width="1422" height="314"><i aria-hidden="true"></i><span>Paths</span></a>' +
        '<button class="sheet-x" type="button" data-act="menu" aria-label="' + esc(N.close) + '">×</button></div>' +
      '<nav class="sheet-nav" aria-label="' + esc(N.menu) + '">' +
        '<div class="sheet-group"><p>' + esc(N.courses) + '</p>' + courses.map(function (c) { return item(c.url, L(c.name), L(c.subject), c.color, '→'); }).join('') + '</div>' +
        '<a class="sheet-big" href="#how"><span>' + esc(N.how) + '</span><span aria-hidden="true">→</span></a>' +
        '<div class="sheet-group"><p>' + esc(M.label) + '</p>' + item(siteUrl('base'), M.base.name, M.base.line, '#8FBF9F', '↗') + item(siteUrl('home'), M.labs.name, M.labs.line, '#F4F4F1', '↗') + '</div>' +
      '</nav>' +
      '<div class="sheet-foot"><button type="button" data-act="lang">' + esc(N.lang) + '</button><a href="#offRow" id="sheetOff">' + esc(N.offline) + '</a><span>' + esc(P.site.email) + '</span></div>';
    if (open) setMenu(true);
  }

  function renderAll() {
    renderText(); renderHero(); renderCourses(); renderSections(); renderFooter(); renderSheet();
    observeReveals(); onScroll();
    window.dispatchEvent(new CustomEvent('dl:layout'));
  }

  /* ---------- search: every related course, best match first ---------- */
  var input = $('#seekInput'), countEl = $('#seekCount');
  var find = window.PathSearch ? window.PathSearch.create(courses) : function () { return []; };
  function applySearch() {
    var q = input.value.trim(), K = T('courses'), list = $('#wkList'), none = $('#wkNone');
    var hits = q ? find(q, lang) : null, shown = [];
    var rows = {}; $$('.wk-row').forEach(function (r) { rows[r.dataset.id] = r; });
    var order = hits ? hits.map(function (h) { return h.c.id; }) : courses.map(function (c) { return c.id; });
    courses.forEach(function (c) { var r = rows[c.id]; r.hidden = order.indexOf(c.id) < 0; var w = $('.why', r); w.hidden = true; w.textContent = ''; });
    order.forEach(function (id, i) {
      var r = rows[id]; list.insertBefore(r, none); shown.push(id);
      if (hits && hits[i].why.length) { var w = $('.why', r); w.textContent = K.matched + ' · ' + hits[i].why.join(' · '); w.hidden = false; }
    });
    none.hidden = !(hits && !hits.length);
    none.textContent = K.none.replace('{q}', q);
    countEl.textContent = !hits ? fill(K.all) : hits.length === 1 ? K.one : hits.length ? K.results.replace('{n}', hits.length) : '';
    if (shown.length && (hits || shown.indexOf(curId) < 0)) pick(shown[0]);
  }
  input.addEventListener('input', applySearch);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (input.value) { input.value = ''; applySearch(); } else input.blur(); }
    else if (e.key === 'Enter') { var r = $('.wk-row:not([hidden])'); if (r && input.value.trim()) r.click(); }
  });
  doc.addEventListener('keydown', function (e) {
    var tag = (e.target.tagName || '').toLowerCase();
    if (e.key === '/' && tag !== 'input' && tag !== 'textarea' && !e.metaKey && !e.ctrlKey) { e.preventDefault(); input.focus(); }
    if (e.key === 'Escape') setMenu(false);
  });

  /* ---------- language switch, phone menu ---------- */
  function setLang(l) {
    lang = l; try { localStorage.setItem('dl-paths-lang', l); } catch (e) {}
    try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {}
    renderAll();
  }
  function setMenu(open) {
    var s = $('#sheet');
    s.classList.toggle('open', open); s.setAttribute('aria-hidden', String(!open));
    $('.burger').setAttribute('aria-expanded', String(open));
    doc.body.style.overflow = open ? 'hidden' : '';
    var off = $('#sheetOff'); if (off) off.hidden = $('#offRow').hidden;
  }
  doc.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-act]') : null;
    if (t && t.dataset.act === 'lang') { setLang(lang === 'zh' ? 'en' : 'zh'); return; }
    if (t && t.dataset.act === 'menu') { setMenu(!$('#sheet').classList.contains('open')); return; }
    if (e.target.closest && e.target.closest('.sheet a')) setMenu(false);
  });

  /* ---------- the film: pinned while the headline and the page scroll over it ----------
     --p (0..1) is how far the page has come up over it; --m lets the headline dissolve as it passes under the nav.
     The nav is clear over the film and takes the page colour after it. Once the page has covered the film,
     the 3D scene stops drawing (scene.js listens for dl:film). */
  var nav = $('#nav'), filmEl = $('#film'), topEl = $('#filmTop'), over = $('#over');
  var covered = null, ticking = false;
  function onScroll() {
    ticking = false;
    var y = over.getBoundingClientRect().top, vh = filmEl.offsetHeight || innerHeight || 1;
    var p = Math.max(0, Math.min(1, 1 - y / vh));
    window.__dlP = p;
    filmEl.style.setProperty('--p', p.toFixed(3));
    topEl.style.setProperty('--m', Math.max(0, -topEl.getBoundingClientRect().top).toFixed(1) + 'px');
    var navB = nav.getBoundingClientRect().bottom;
    /* once the page reaches the bar, the bar turns solid and the film behind it stops drawing */
    nav.classList.toggle('t-film', y > navB + 2);
    var c = y <= navB + 2;
    if (c !== covered) { covered = c; window.dispatchEvent(new CustomEvent('dl:film', { detail: { covered: c } })); }
    $$('#navLinks a[href^="#"]').forEach(function (a) {
      var el = doc.getElementById(a.getAttribute('href').slice(1)), r = el && el.getBoundingClientRect();
      a.classList.toggle('on', !!r && r.top <= navB + 40 && r.bottom > navB + 40);
    });
  }
  function queue() { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);

  /* ---------- reveal on scroll ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (ents) {
    ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.06, rootMargin: '0px 0px -5% 0px' }) : null;
  function observeReveals() {
    var els = $$('.rv:not(.in)');
    if (!io) { els.forEach(function (el) { el.classList.add('in'); }); return; }
    els.forEach(function (el) { io.observe(el); });
    setTimeout(function () { els.forEach(function (el) { var r = el.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) el.classList.add('in'); }); }, 1200);
  }

  /* ---------- boot ---------- */
  window.DLPaths = { get lang() { return lang; }, L: L, T: T, offline: OFFLINE };
  renderAll();
  var qq = Q.get('q'); if (qq) { input.value = qq; applySearch(); }
  if (Q.has('menu')) setMenu(true);
  /* the 3D scene loads after the page has drawn; the still picture shows until its first frames are ready */
  window.addEventListener('dl:ready', function () { if (!doc.body.classList.contains('no-webgl')) filmEl.classList.add('live'); });
  if (!STATIC) {
    var s = doc.createElement('script'); s.type = 'module'; s.src = 'scene.js?v=8';
    doc.body.appendChild(s);
  }
})();
