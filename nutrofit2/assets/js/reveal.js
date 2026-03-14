var NutriFit = NutriFit || {};

NutriFit.reveal = (function () {
  'use strict';

  function init() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;

    if (!('IntersectionObserver' in window)) {
      for (var i = 0; i < els.length; i++) els[i].className += ' visible';
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          var el = entries[i].target;
          if (el.className.indexOf('visible') === -1) {
            el.className += ' visible';
          }
          observer.unobserve(el);
        }
      }
    }, { threshold: 0.1 });

    for (var j = 0; j < els.length; j++) observer.observe(els[j]);
  }

  return { init: init };
})();