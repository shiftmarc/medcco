/* MedCCO — scripts partagés */
(function () {
  var EN = (document.documentElement.lang || '').indexOf('en') === 0;
  // Masque les images qui ne chargent pas (évite l'icône d'image brisée)
  document.querySelectorAll('img').forEach(function (im) {
    var hide = im.classList.contains('brand-logo')
      ? function () { im.closest('.brand').classList.add('no-logo'); }
      : function () { im.style.visibility = 'hidden'; };
    if (im.complete && im.naturalWidth === 0) hide();
    im.addEventListener('error', hide);
  });

  // Menu mobile
  var nav = document.querySelector('.nav');
  var toggle = document.querySelector('.nav-toggle');
  if (nav && toggle) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Carrousel d'événements
  document.querySelectorAll('.rail-wrap').forEach(function (wrap) {
    var rail = wrap.querySelector('.rail');
    var step = function () { var c = rail.querySelector('.event'); return c ? c.getBoundingClientRect().width + 20 : 360; };
    var prev = wrap.querySelector('[data-dir="prev"]');
    var next = wrap.querySelector('[data-dir="next"]');
    if (prev) prev.addEventListener('click', function () { rail.scrollBy({ left: -step(), behavior: 'smooth' }); });
    if (next) next.addEventListener('click', function () { rail.scrollBy({ left: step(), behavior: 'smooth' }); });
  });

  // Biographies de l'équipe
  document.querySelectorAll('.member button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var m = btn.closest('.member');
      var open = m.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      var t = m.querySelector('.toggle');
      if (t) t.textContent = open ? (EN ? 'Hide' : 'Masquer') : (EN ? 'Read bio' : 'Lire la bio');
    });
  });

  // Formulaires : ouvrent un courriel prérempli (site statique, aucun serveur)
  document.querySelectorAll('form[data-mailto]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var to = form.getAttribute('data-mailto');
      var subjectBase = form.getAttribute('data-subject') || 'Message';
      var lines = [];
      var subject = subjectBase;
      form.querySelectorAll('input, select, textarea').forEach(function (el) {
        if (!el.name || !el.value) return;
        var label = form.querySelector('label[for="' + el.id + '"]');
        if (el.name === 'objet') { subject = subjectBase + ' : ' + el.value; }
        lines.push((label ? label.textContent.replace('*', '').trim() : el.name) + ' : ' + el.value);
      });
      window.location.href = 'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
      var status = form.querySelector('.form-status');
      if (status) status.textContent = EN ? 'Your email app is opening with the message ready to send.' : 'Votre application de courriel s’ouvre avec le message prêt à envoyer.';
    });
  });
})();
