// Opens the homepage in the visitor's language, from the country Cloudflare reports. A language picked with the buttons always wins. Search engines are never redirected.
(function () {
  var d = document, w = window, L = w.location, K = 'techx-lang', HOME = { fr: '/', en: '/en/', de: '/de/' };
  function get(s, k) { try { return w[s].getItem(k); } catch (e) { return null; } }
  function set(s, k, v) { try { w[s].setItem(k, v); } catch (e) { } }
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.hdr__lang,a.solo[hreflang]');
    if (a) set('localStorage', K, a.getAttribute('hreflang'));
  }, true);
  // After a redirect: give Analytics the real source of the visit (Google, LinkedIn...).
  var from = get('sessionStorage', 'techx-ref');
  if (from !== null) {
    try { w.sessionStorage.removeItem('techx-ref'); Object.defineProperty(d, 'referrer', { configurable: true, get: function () { return from; } }); } catch (e) { }
    return;
  }
  if (L.pathname !== '/' && L.pathname !== '/index.html') return;
  if (/bot|crawl|spider|slurp|google|bing|lighthouse|headless|facebookexternal|preview|gpt|claude|perplexity/i.test(navigator.userAgent) || navigator.webdriver) return;
  if (d.referrer.indexOf(L.protocol + '//' + L.host + '/') === 0) return;
  var nav = (navigator.language || 'fr').slice(0, 2).toLowerCase(), done = false, root = d.documentElement;
  function show() { root.style.visibility = ''; }
  function go(l) {
    if (done) return; done = true;
    if (l === 'fr' || !HOME[l]) return show();
    set('sessionStorage', 'techx-ref', d.referrer);
    L.replace(HOME[l] + L.search + L.hash);
  }
  function byBrowser() { return nav === 'fr' || nav === 'de' ? nav : 'en'; }
  function byCountry(c) {
    if (!/^[A-Z]{2}$/.test(c) || c === 'XX') return byBrowser();
    if (/^(DE|AT|LI)$/.test(c)) return 'de';
    if (/^(CH|LU|BE|CA)$/.test(c)) return nav === 'fr' || nav === 'de' || nav === 'en' ? nav : { CH: 'de', CA: 'en' }[c] || 'fr';
    if (/^(FR|MC|GP|MQ|GF|RE|YT|NC|PF|PM|WF|BL|MF|MA|TN|DZ|SN|CI|CM|ML|BF|NE|TG|BJ|GA|CG|CD|GN|TD|CF|MG|DJ|KM|HT)$/.test(c)) return 'fr';
    return 'en';
  }
  var saved = get('localStorage', K);
  if (saved) return go(saved);
  var local = /^(localhost|127\.0\.0\.1)$/.test(L.hostname), test = local && /[?&]pays=([A-Za-z]{2})/.exec(L.search);
  if (test) return go(byCountry(test[1].toUpperCase()));
  if (local) return;
  // Hide the French page for a moment only when another language is likely.
  if (nav !== 'fr') root.style.visibility = 'hidden';
  setTimeout(function () { go(byBrowser()); }, 1200);
  fetch('/cdn-cgi/trace', { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
    go(byCountry((/^loc=(\w+)/m.exec(t) || [])[1] || ''));
  }).catch(function () { go(byBrowser()); });
})();
