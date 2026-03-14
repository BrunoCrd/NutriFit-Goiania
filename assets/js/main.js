var NutriFit = NutriFit || {};

(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState !== 'loading') {
      fn();
    } else if (document.addEventListener) {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      document.attachEvent('onreadystatechange', function () {
        if (document.readyState === 'complete') fn();
      });
    }
  }

  function initPhoto() {
    var img = document.getElementById('heroImg');
    var photoCol = document.getElementById('photoCol');
    var fcRow = document.getElementById('fcRow');
    if (!img || !photoCol || !fcRow) return;

    function showPhoto() {
      // Imagem carregou: mostra coluna da foto, esconde cards inline
      photoCol.style.display = '';
      fcRow.style.display = 'none';
    }
    function hidePhoto() {
      // Imagem falhou: esconde coluna, mostra cards inline
      photoCol.style.display = 'none';
      fcRow.style.display = '';
    }

    // Começa escondendo a coluna da foto ate confirmar o carregamento
    photoCol.style.display = 'none';
    fcRow.style.display = '';

    if (img.complete && img.naturalWidth > 0) {
      showPhoto();
    } else {
      img.onload = showPhoto;
      img.onerror = hidePhoto;
    }
  }

  ready(function () {
    NutriFit.nav.init();
    NutriFit.reveal.init();
    NutriFit.counter.init();
    NutriFit.form.init();
    initPhoto();
    console.log('%c🌿 NutriFit Goiânia v1.0.0 — pronto!', 'color:#40916c;font-weight:bold;');
  });

})();