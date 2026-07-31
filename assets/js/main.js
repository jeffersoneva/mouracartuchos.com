/* =============================================================
   MOURA CARTUCHOS — Interações da landing page
   1. Sombra no cabeçalho ao rolar
   2. Animações de entrada (reveal on scroll)
   3. Ano atual no rodapé
============================================================= */
(function () {
  'use strict';

  /* ---- 1. Cabeçalho: sombra ao rolar ---------------------- */
  var header = document.getElementById('header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---- 2. Reveal on scroll -------------------------------- */
  var targets = document.querySelectorAll(
    '.section__head, .strip__item, .card, .step, .area, .cta__inner'
  );

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!('IntersectionObserver' in window) || reduceMotion) {
    // Sem suporte / usuário prefere menos movimento: mostra tudo direto.
    targets.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });

    targets.forEach(function (el) { io.observe(el); });
  }

  /* ---- 3. Ano atual no rodapé ----------------------------- */
  var ano = document.getElementById('ano');
  if (ano) { ano.textContent = new Date().getFullYear(); }
})();
