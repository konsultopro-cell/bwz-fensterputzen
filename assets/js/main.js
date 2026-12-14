// BWZ Fensterputzen – kleine Helfer, ohne Bibliotheken, ohne Tracking
(function () {
  // Menü auf dem Handy
  var btn = document.querySelector('.menu-btn');
  var nav = document.querySelector('nav.main');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') nav.classList.remove('open');
    });
  }

  // Vorher/Nachher-Regler
  document.querySelectorAll('.ba').forEach(function (box) {
    var range = box.querySelector('input[type=range]');
    if (!range) return;
    var set = function () { box.style.setProperty('--pos', range.value + '%'); };
    range.addEventListener('input', set);
    set();
  });

  // Anfrage-Formular -> fertige WhatsApp-Nachricht (keine Daten auf unserem Server)
  var form = document.querySelector('form.req');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements;
      var lines = ['Hallo BWZ Fensterputzen, ich hätte gern ein Angebot.'];
      if (f.leistung.value) lines.push('Leistung: ' + f.leistung.value);
      if (f.objekt.value) lines.push('Objekt: ' + f.objekt.value);
      if (f.plz.value) lines.push('PLZ / Stadtteil: ' + f.plz.value);
      if (f.nachricht.value) lines.push(f.nachricht.value);
      if (f.name.value) lines.push('Name: ' + f.name.value);
      var url = 'https://wa.me/' + form.dataset.wa + '?text=' + encodeURIComponent(lines.join('\n'));
      var a = document.createElement('a');
      a.href = url; a.target = '_blank'; a.rel = 'noopener';
      document.body.appendChild(a); a.click(); a.remove();
    });
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
