(function () {
  var m = document.querySelector('.mk'); if (!m) return;
  var T = JSON.parse(m.dataset.t), L = m.dataset.lang, q = m.querySelector('input'), S = [].slice.call(m.querySelectorAll('select')), list = m.querySelector('.mk__list'), more = m.querySelector('.mk__more button'), limit = 12, D, chosen = [], auto = '';
  var form = document.querySelector('#quote .cform'), msg = form && form.querySelector('[name=message]');
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  // French words buyers type, mapped to the English agent names
  var W = { facture: 'invoice', cv: 'resume cv screening', stock: 'inventory stock', conge: 'leave', contrat: 'contract', paie: 'payroll', devis: 'quote proposal', fraude: 'fraud', recrutement: 'hiring recruit interview', commande: 'order', fournisseur: 'vendor supplier', rapport: 'report', depense: 'expense', livraison: 'delivery shipment', sinistre: 'claim', client: 'customer', vente: 'sales', traduction: 'translat', reunion: 'meeting', formation: 'training', paiement: 'payment', securite: 'security', telephone: 'phone voice' };
  if (L === 'de') W = { rechnung: 'invoice', rechnungen: 'invoice', lebenslauf: 'resume cv screening', lager: 'inventory stock warehouse', bestand: 'inventory stock', urlaub: 'leave', vertrag: 'contract', vertrage: 'contract', gehalt: 'payroll', lohn: 'payroll', angebot: 'quote proposal', betrug: 'fraud', bewerbung: 'hiring recruit resume', recruiting: 'hiring recruit interview', bestellung: 'order', lieferant: 'vendor supplier', lieferanten: 'vendor supplier', bericht: 'report', spesen: 'expense', lieferung: 'delivery shipment', schaden: 'claim', kunde: 'customer', kunden: 'customer', vertrieb: 'sales', verkauf: 'sales', ubersetzung: 'translat', termin: 'meeting appointment', schulung: 'training', zahlung: 'payment', sicherheit: 'security', telefon: 'phone voice', steuer: 'tax' };
  function hit(a, words) { return words.every(function (w) { var alt = [w], k = w.replace(/s$/, ''); if (L !== 'en' && (W[k] || W[w])) alt = alt.concat((W[k] || W[w]).split(' ')); return alt.some(function (x) { return a.s.indexOf(x) > -1; }); }); }
  function card(a) {
    var li = document.createElement('li'), h = document.createElement('h3'), p = document.createElement('p'), b = document.createElement('button'), on = chosen.indexOf(a) > -1;
    h.textContent = a[0]; p.textContent = D.dep[L][a[1]] + (a[3] ? ' · ' + (a[3] > 1 ? T.day.replace('#', a[3]) : T.day1) : '');
    b.type = 'button'; b.textContent = on ? T.rm : T.add; b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', (on ? T.rm : T.add) + ' ' + a[0]); b.disabled = !on && chosen.length >= 10;
    b.onclick = function () { var i = chosen.indexOf(a); if (i > -1) chosen.splice(i, 1); else if (chosen.length < 10) chosen.push(a); var k = [].indexOf.call(list.children, li); draw(); tray(); if (list.children[k]) list.children[k].querySelector('button').focus({ preventScroll: true }); };
    li.append(h, p, b); li.className = on ? 'is-on' : ''; return li;
  }
  function draw() {
    var w = norm(q.value.trim()).split(/\s+/).filter(Boolean), d = S[0].value, i = S[1].value;
    var r = D.a.filter(function (a) { return (d === '' || a[1] === +d) && (i === '' || a[2].indexOf(+i) > -1) && hit(a, w); });
    m.querySelector('.mk__n').textContent = r.length === 1 ? T.res1 : T.res.replace('#', r.length.toLocaleString(T.loc));
    list.textContent = ''; if (!r.length) { var e = document.createElement('li'); e.className = 'mk__err'; e.textContent = T.none; list.append(e); }
    r.slice(0, limit).forEach(function (a) { list.append(card(a)); }); more.hidden = r.length <= limit;
  }
  function tray() {
    var n = chosen.length; m.querySelector('.mk__c').textContent = n === 0 ? T.tray0 : n === 10 ? T.full : n === 1 ? T.tray1 : T.tray.replace('#', n) + (n > 4 ? '. ' + T.left.replace('#', 10 - n) : '');
    [].forEach.call(m.querySelectorAll('.mk__slots li'), function (x, i) { x.className = i < n ? 'on' : ''; });
    if (msg && (!msg.value || msg.value === auto)) msg.value = auto = n ? T.msg.replace('#', chosen.map(function (a) { return a[0]; }).join(', ')) : '';
  }
  fetch('/assets/agents.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
    D = j; D.a.forEach(function (a) { a.s = norm([a[0], D.dep.en[a[1]], D.dep.fr[a[1]]].concat(a[2].map(function (i) { return D.ind.en[i] + ' ' + D.ind[L][i]; })).join(' ')); });
    [D.dep[L], D.ind[L]].forEach(function (o, k) { o.forEach(function (t, i) { var c = D.a.filter(function (a) { return k ? a[2].indexOf(i) > -1 : a[1] === i; }).length; if (c) S[k].add(new Option(t + ' (' + c + ')', i)); }); });
    function reset() { limit = 12; draw(); } q.addEventListener('input', reset); S.forEach(function (s) { s.addEventListener('change', reset); });
    more.onclick = function () { limit += 24; draw(); }; draw(); tray();
  }).catch(function () {});
})();
