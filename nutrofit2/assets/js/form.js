var NutriFit = NutriFit || {};

NutriFit.form = (function () {
  'use strict';

  function trim(s) { return s.replace(/^\s+|\s+$/g, ''); }

  function isValidEmail(email) {
    var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  function init() {
    var form = document.getElementById('contactForm');
    if (!form) return;

    form.onsubmit = function (e) {
      e.preventDefault ? e.preventDefault() : (e.returnValue = false);
      var nome  = trim((form.querySelector('#nome')  || {}).value || '');
      var email = trim((form.querySelector('#email') || {}).value || '');
      var tel   = trim((form.querySelector('#tel')   || {}).value || '');

      if (!nome)                      return alert('Por favor, informe seu nome.');
      if (!isValidEmail(email))       return alert('E-mail inválido.');
      if (!tel)                       return alert('Por favor, informe seu WhatsApp.');

      // Integre aqui: Formspree, EmailJS ou sua API
      // fetch('https://formspree.io/f/SEU_ID', { method:'POST', body: new FormData(form) })

      alert('✅ Mensagem enviada!\nEntraremos em contato em breve. Obrigada! 💚');
      form.reset();
    };
  }

  return { init: init };
})();