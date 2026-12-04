/* Maquettes MCA Immo - (c) Axel Caron 2026 - proposition non contractuelle */
(function () {
  var params = new URLSearchParams(location.search);
  if (params.has('nobar')) { document.body.classList.add('barre-cachee'); }

  /* apparition au defilement (desactivee par ?static=1 et pour les reglages "moins d'animations") */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !params.has('static') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }
  if (params.has('static')) { document.body.classList.add('statique'); }

  /* menu mobile */
  var burger = document.querySelector('.burger'); var nav = document.querySelector('.nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var o = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', o ? 'true' : 'false');
    });
  }

  /* formulaires de rappel : maquette, rien n'est envoye */
  document.querySelectorAll('form[data-maquette]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = f.querySelector('.merci');
      if (msg) { msg.hidden = false; }
    });
  });

  /* filtres d'exemples  */
  var filtres = document.querySelectorAll('[data-filtre]');
  filtres.forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-filtre');
      filtres.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      document.querySelectorAll('[data-famille]').forEach(function (c) {
        c.hidden = !(v === 'tous' || c.getAttribute('data-famille') === v);
      });
    });
  });

  /* simulateur de mensualite (indicatif) */
  document.querySelectorAll('[data-calc]').forEach(function (bloc) {
    var fmt = function (n) { return Math.round(n).toLocaleString('fr-FR'); };
    var maj = function () {
      var P = +bloc.querySelector('[name=montant]').value;
      var ans = +bloc.querySelector('[name=duree]').value;
      var t = +bloc.querySelector('[name=taux]').value;
      var n = ans * 12, r = t / 100 / 12;
      var m = r ? P * r / (1 - Math.pow(1 + r, -n)) : P / n;
      bloc.querySelectorAll('[data-val]').forEach(function (el) {
        var k = el.getAttribute('data-val');
        el.textContent = k === 'montant' ? fmt(P) + ' €' : k === 'duree' ? ans + ' ans' : t.toLocaleString('fr-FR') + ' %';
      });
      bloc.querySelectorAll('[data-mensu]').forEach(function (el) { el.textContent = fmt(m) + ' €'; });
      bloc.querySelectorAll('[data-cout]').forEach(function (el) { el.textContent = fmt(m * n - P) + ' €'; });
      bloc.querySelectorAll('[data-total]').forEach(function (el) { el.textContent = fmt(m * n) + ' €'; });
      bloc.querySelectorAll('[data-donut]').forEach(function (el) { el.style.setProperty('--part', (P / (m * n) * 100).toFixed(1) + '%'); });
      bloc.querySelectorAll('input[type=range]').forEach(function (i) { i.style.setProperty('--rempli', ((i.value - i.min) / (i.max - i.min) * 100) + '%'); });
    };
    bloc.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', maj); });
    /* choix du projet : prérègle montant et durée */
    bloc.querySelectorAll('[data-projet]').forEach(function (b) {
      b.addEventListener('click', function () {
        bloc.querySelectorAll('[data-projet]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        var v = b.getAttribute('data-projet').split(',');
        bloc.querySelector('[name=montant]').value = v[0];
        bloc.querySelector('[name=duree]').value = v[1];
        maj();
      });
    });
    maj();
  });
})();
