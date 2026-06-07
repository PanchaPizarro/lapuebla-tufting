// La Puebla Tufting — efectos temáticos de "pistola de tufting"
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var colors = ['#e07a5f', '#f2cc8f', '#81b29a', '#c75f44', '#5e8c75'];

  // 1) Burst de puntadas al hacer click (simula el disparo de la pistola de tufting)
  function burst(x, y) {
    var n = 6 + Math.floor(Math.random() * 4);
    for (var i = 0; i < n; i++) {
      var s = document.createElement('span');
      s.className = 'stitch';
      var ang = Math.random() * Math.PI * 2;
      var dist = 18 + Math.random() * 36;
      s.style.left = x + 'px';
      s.style.top = y + 'px';
      s.style.background = colors[Math.floor(Math.random() * colors.length)];
      s.style.setProperty('--dx', (Math.cos(ang) * dist).toFixed(1) + 'px');
      s.style.setProperty('--dy', (Math.sin(ang) * dist).toFixed(1) + 'px');
      s.style.setProperty('--rot', Math.floor(Math.random() * 180) + 'deg');
      document.body.appendChild(s);
      setTimeout((function (el) { return function () { el.remove(); }; })(s), 620);
    }
  }

  if (!reduce) {
    document.addEventListener('pointerdown', function (e) {
      burst(e.clientX, e.clientY);
    }, { passive: true });
  }

  // 2) Reveal de secciones al entrar en pantalla (transición con puntada)
  var targets = document.querySelectorAll(
    '.step, .feature, .tile, .faq details, .section-title, .section-sub'
  );

  if (!('IntersectionObserver' in window) || reduce) {
    return; // sin animación: el contenido queda visible normal
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        en.target.classList.add('in');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(function (el, i) {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 4) * 60 + 'ms';
    io.observe(el);
  });
})();
