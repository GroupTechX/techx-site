(function () {
  var m = document.querySelector('.nx'); if (!m) return;
  var T = JSON.parse(m.dataset.t), $ = function (s) { return m.querySelector(s); }, A = function (s) { return [].slice.call(m.querySelectorAll(s)); };
  var form = document.querySelector('#quote .cform'), msg = form.querySelector('[name=message]'), auto = '', d = $('#d'), eur = function (n) { return T.eur.replace('#', n.toLocaleString(T.loc)); };
  function fill(key, text) { var o = form.querySelector('[name=topic] [data-key="' + key + '"]'); if (o) o.selected = true; if (text && (!msg.value || msg.value === auto)) msg.value = auto = text; }
  function save() { var n = +d.value; $('#n').textContent = n; $('#ba').textContent = eur(n * 505); $('#bb').textContent = eur(n * 175); $('#sv').textContent = eur(n * 330); d.style.setProperty('--p', (n - 1) / 19 * 100 + '%'); $('.bars').style.setProperty('--w', (28 + n * 3.6) + '%'); }
  d.addEventListener('input', save); save();
  $('#send').addEventListener('click', function () { fill('tma-days', T.sav.replace('#', d.value)); });
  var tabs = A('.pick [role=tab]');
  function show(i) { tabs.forEach(function (t, j) { t.setAttribute('aria-selected', i === j); t.tabIndex = i === j ? 0 : -1; document.getElementById(t.getAttribute('aria-controls')).hidden = i !== j; }); }
  tabs.forEach(function (t, i) { t.addEventListener('click', function () { show(i); }); t.addEventListener('keydown', function (e) { var k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (k) { e.preventDefault(); k = (i + k + tabs.length) % tabs.length; show(k); tabs[k].focus(); } }); });
  A('[data-pb]').forEach(function (a) { a.addEventListener('click', function () { fill(a.dataset.pick, T.pb.replace('#', a.dataset.pb)); }); });
  var ags = A('.ags button');
  function team() { return ags.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; }); }
  ags.forEach(function (b) { b.addEventListener('click', function () {
    var on = b.getAttribute('aria-pressed') === 'true'; if (!on && team().length >= 10) return; b.setAttribute('aria-pressed', !on);
    var n = team().length; A('.boxr ol li').forEach(function (x, i) { x.className = i < n ? 'on' : ''; }); $('.cnt').textContent = (n === 0 ? T.n0 : n === 1 ? T.n1 : T.n.replace('#', n)) + (n === 10 ? '. ' + T.full : n > 4 ? '. ' + T.left.replace('#', 10 - n) : '');
  }); });
  $('#ago').addEventListener('click', function () { var n = team(); fill('rush', n.length ? T.ag.replace('#', n.map(function (b) { return b.textContent; }).join(', ')) : ''); });
})();
/*ideas*/(function () {
  var b = document.querySelector('.idea'), d = document.getElementById('d'); if (!b || !d) return;
  var T = JSON.parse(b.dataset.t), B = [].slice.call(b.querySelectorAll('.idea__s button')), U = b.querySelectorAll('ul'), on = 0;
  function year() { var n = +d.value; document.getElementById('yr').textContent = T.eur.replace('#', (n * 330 * 12).toLocaleString(T.loc)); document.getElementById('yd').textContent = n; b.querySelector('.idea__r').hidden = n * 330 < 1890; }
  d.addEventListener('input', year); year();
  B.forEach(function (x, i) { x.addEventListener('click', function () { on = i; B.forEach(function (y, j) { y.setAttribute('aria-pressed', i === j); U[j].hidden = i !== j; }); }); });
  b.querySelector('.btn').addEventListener('click', function () { var f = document.querySelector('#quote .cform'); if (!f) return; var m = f.querySelector('[name=message]'), o = f.querySelector('[data-key=servicenow-project]'); if (o) o.selected = true; if (!m.value || m.value === b.auto) m.value = b.auto = T.msg.replace('#', B[on].textContent); });
})();
