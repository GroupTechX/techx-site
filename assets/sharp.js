(function () {
  var main = document.querySelector('main'), lang = document.documentElement.lang.slice(0, 2);
  // Long pages: one section at a time. Without JavaScript every section stays visible.
  if (main && main.dataset.tabs) {
    var secs = [].filter.call(main.querySelectorAll('section'), function (s) { return !/\b(hero|lp-hero)\b/.test(s.className) && !s.parentElement.closest('section'); });
    var bar = document.createElement('div'), list = document.createElement('div'), tabs = []; bar.className = 'tabs'; list.className = 'wrap'; list.setAttribute('role', 'tablist'); bar.append(list);
    main.dataset.tabs.split('|').forEach(function (g, i) {
      var c = g.lastIndexOf(':'), b = document.createElement('button'), box = document.createElement('div');
      box.id = 'tab-' + i; box.className = 'tabp'; box.setAttribute('role', 'tabpanel'); box.setAttribute('aria-labelledby', 'tabb-' + i);
      b.type = 'button'; b.id = 'tabb-' + i; b.textContent = g.slice(0, c); b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', box.id);
      g.slice(c + 1).split(',').forEach(function (n) { if (secs[n - 1]) box.append(secs[n - 1]); });
      list.append(b); tabs.push({ b: b, box: box });
    });
    main.append(bar); tabs.forEach(function (t) { main.append(t.box); });
    var show = function (i, move) {
      tabs.forEach(function (t, j) { t.b.setAttribute('aria-selected', i === j); t.b.tabIndex = i === j ? 0 : -1; t.box.hidden = i !== j; });
      var b = tabs[i].b; list.scrollLeft = b.offsetLeft - 24;
      if (move) { var y = bar.offsetTop - (document.querySelector('.hdr') || bar).offsetHeight; if (scrollY > y) scrollTo({ top: y, behavior: 'instant' }); }
    };
    tabs.forEach(function (t, i) {
      t.b.onclick = function () { show(i, true); };
      t.b.onkeydown = function (e) { var k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k) { k = (i + k + tabs.length) % tabs.length; show(k, true); tabs[k].b.focus(); } };
    });
    var hash = function (h) { var el = h.length > 1 && document.getElementById(decodeURIComponent(h.slice(1))), i = el ? tabs.findIndex(function (t) { return t.box.contains(el); }) : -1; if (i > -1) { show(i); el.scrollIntoView(); } return i > -1; };
    show(0); hash(location.hash); addEventListener('hashchange', function () { hash(location.hash); });
    document.addEventListener('click', function (e) { var a = e.target.closest('a[href^="#"]'); if (a && a.hash !== '#contact') hash(a.hash); });
  }
  // Category menus stick under the header; choosing one returns to the top of the list.
  [].forEach.call(document.querySelectorAll('.filters'), function (f) {
    var top = function () { return parseFloat(getComputedStyle(f).top) || 0; }, stuck = function () { return f.getBoundingClientRect().top <= top() + 1 && f.offsetParent; };
    addEventListener('scroll', function () { f.classList.toggle('is-stuck', !!stuck()); }, { passive: true });
    f.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; f.scrollTo({ left: b.offsetLeft - f.clientWidth / 3, behavior: 'smooth' }); if (!stuck()) return;
      setTimeout(function () { var n = f.nextElementSibling; if (n) scrollTo({ top: scrollY + n.getBoundingClientRect().top - top() - f.offsetHeight - 16, behavior: 'instant' }); }, 0);
    });
  });
  // Quote form opens over the page from any contact button. Footer and menu "Contact" links still open the contact page.
  var last;
  document.addEventListener('click', function (e) {
    var q = document.getElementById('quote'); if (!q || !q.showModal) return;
    if (e.target === q || e.target.closest('.quote__x')) return q.close();
    var a = e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.closest('.ftr') || a.hreflang) return;
    var u = new URL(a.href), ok = a.getAttribute('href') === '#contact' || (u.origin === location.origin && u.pathname === ({ en: '/en/contact/', de: '/de/kontakt/' }[lang] || '/contact/')); if (!ok) return;
    e.preventDefault(); last = a; var k = u.searchParams.get('topic'), o = k && q.querySelector('[data-key="' + k + '"]'); if (o) o.selected = true;
    q.showModal(); document.documentElement.classList.add('is-quote'); if (matchMedia('(min-width:48rem)').matches) q.querySelector('[name=first_name]').focus();
  });
  addEventListener('DOMContentLoaded', function () { var q = document.getElementById('quote'); if (q) q.addEventListener('close', function () { document.documentElement.classList.remove('is-quote'); if (last) last.focus({ preventScroll: true }); }); });
})();
