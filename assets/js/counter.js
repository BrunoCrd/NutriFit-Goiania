var NutriFit = NutriFit || {};

NutriFit.counter = (function () {
  'use strict';

  var counted = false;

  function animateEl(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    var current = 0;
    var duration = 800; // ms
    var steps = 50;
    var step = Math.max(1, Math.ceil(target / steps));
    var interval = Math.floor(duration / steps);
    var timer = setInterval(function () {
      current = Math.min(current + step, target);
      el.textContent = current + suffix;
      if (current >= target) {
        el.textContent = target + suffix;
        clearInterval(timer);
      }
    }, interval);
  }

  function check() {
    if (counted) return;
    var els = document.querySelectorAll('[data-count]');
    if (!els.length) return;
    var rect = els[0].getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      counted = true;
      for (var i = 0; i < els.length; i++) animateEl(els[i]);
    }
  }

  function init() {
    if (window.addEventListener) window.addEventListener('scroll', check, { passive: true });
    else window.attachEvent('onscroll', check);
    setTimeout(check, 600);
  }

  return { init: init };
})();