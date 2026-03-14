var NutriFit = NutriFit || {};

NutriFit.nav = (function () {
  'use strict';

  function init() {
    var nav = document.getElementById('nav');
    var hamburger = document.getElementById('hamburger');
    var mobileMenu = document.getElementById('mobileMenu');
    if (!nav || !hamburger || !mobileMenu) return;

    function onScroll() {
      if (window.pageYOffset > 60) {
        if (nav.className.indexOf('scrolled') === -1) nav.className += ' scrolled';
      } else {
        nav.className = nav.className.replace(' scrolled', '');
      }
    }

    if (window.addEventListener) window.addEventListener('scroll', onScroll, false);
    else window.attachEvent('onscroll', onScroll);
    onScroll();

    function toggleMenu() {
      var open = mobileMenu.className.indexOf('open') !== -1;
      if (open) {
        hamburger.className = hamburger.className.replace(' open', '');
        mobileMenu.className = mobileMenu.className.replace(' open', '');
        hamburger.setAttribute('aria-expanded', 'false');
      } else {
        hamburger.className += ' open';
        mobileMenu.className += ' open';
        hamburger.setAttribute('aria-expanded', 'true');
      }
    }

    function closeMenu() {
      hamburger.className = hamburger.className.replace(' open', '');
      mobileMenu.className = mobileMenu.className.replace(' open', '');
      hamburger.setAttribute('aria-expanded', 'false');
    }

    hamburger.onclick = toggleMenu;
    var links = mobileMenu.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function (e) {
        closeMenu();
      });
    }

    if (document.addEventListener) {
      document.addEventListener('click', function (e) {
        if (!nav.contains(e.target) && !mobileMenu.contains(e.target)) closeMenu();
      });
    }
  }

  return { init: init };
})();