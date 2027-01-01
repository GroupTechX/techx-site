(function () {
  var m = document.querySelector('.nx'); if (!m) return;
  var T = JSON.parse(m.dataset.t), $ = function (s) { return m.querySelector(s); };
  var d = $('#d'), msg = $('.cform [name=message]'), topic = $('.cform [name=topic]'), edited = false, priced = false;
  var wins = [].slice.call(m.querySelectorAll('.win')), tabs = [].slice.call(m.querySelectorAll('[role=tab]'));
  function eur(n) { return T.eur.replace('#', n.toLocaleString(T.loc)); }
  function pick(k) { var o = topic.querySelector('[data-key="' + k + '"]'); if (o) o.selected = true; }
  function sync() {
    var on = wins.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; }).map(function (b) { return b.textContent; });
    var n = +d.value, t = n * 225, f = 3900, mo = Math.round(100 / n) / 10;
    $('#sill').textContent = on.length ? (on.length > 1 ? T.many.replace('#', on.length) : T.one) : T.none;
    var days = n + ' ' + (n > 1 ? T.days : T.day);
    $('#o').textContent = days; $('#pa').textContent = eur(t); $('#pb').textContent = eur(f);
    $('#na').textContent = n >= 10 ? T.full : T.pack.replace('#', mo.toLocaleString(T.loc) + ' ' + T.month + (mo >= 2 ? T.plural : ''));
    $('#a').classList.toggle('on', t <= f); $('#b').classList.toggle('on', t > f);
    if (!edited) msg.value = [on.length ? T.wait + ' ' + on.join(', ').toLowerCase() + '.' : '', priced ? T.work.replace('#', days) : ''].filter(Boolean).join('\n');
  }
  wins.forEach(function (b) { b.addEventListener('click', function () { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); sync(); }); });
  d.addEventListener('input', function () { priced = true; sync(); });
  msg.addEventListener('input', function () { edited = msg.value !== ''; });
  $('.cform').addEventListener('reset', function () { edited = false; });
  $('#send').addEventListener('click', function () { priced = true; pick(+d.value * 225 > 3900 ? 'tma-days' : 'tma-tickets'); sync(); });
  m.querySelectorAll('[data-pick]').forEach(function (a) { a.addEventListener('click', function () { pick(a.dataset.pick); }); });
  function show(i) { tabs.forEach(function (b, j) { b.setAttribute('aria-selected', i === j); b.tabIndex = i === j ? 0 : -1; document.getElementById(b.getAttribute('aria-controls')).hidden = i !== j; }); }
  tabs.forEach(function (b, i) {
    b.addEventListener('click', function () { show(i); });
    b.addEventListener('keydown', function (e) { var s = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (s) { e.preventDefault(); var k = (i + s + tabs.length) % tabs.length; tabs[k].focus(); show(k); } });
  });
  sync();
})();
