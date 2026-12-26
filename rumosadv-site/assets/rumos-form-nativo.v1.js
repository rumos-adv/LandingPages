(function () {
  'use strict';
  var form = document.querySelector('form[data-rumos-native-form]');
  if (!form) return;

  var page = form.getAttribute('data-rumos-page') || '';
  var service = form.getAttribute('data-rumos-service') || page;
  var isIntl = page.indexOf('en-') === 0 || page.indexOf('es-') === 0;
  var statusEl = document.getElementById('form-status');
  var doneEl = document.getElementById('form-done');
  var prefEl = form.querySelector('[name="preferencia"]');
  var emailWrap = document.getElementById('email-field');
  var emailInput = form.querySelector('[name="email"]');
  var submitBtn = form.querySelector('button[type="submit"]');
  var isSubmitting = false;
  var leadSubmitted = false;

  function syncEmailVisibility() {
    if (!prefEl || !emailWrap) return;
    var needEmail = prefEl.value === 'email';
    emailWrap.hidden = !needEmail;
    if (emailInput) emailInput.required = needEmail;
  }
  if (prefEl && emailWrap) {
    prefEl.addEventListener('change', syncEmailVisibility);
    syncEmailVisibility();
  }

  function setStatus(msg, isError, showWaFallback) {
    if (!statusEl) return;
    statusEl.className = isError ? 'error' : '';
    statusEl.hidden = !msg;
    statusEl.textContent = msg;
    if (isError && showWaFallback) {
      statusEl.appendChild(document.createTextNode(' '));
      var waLink = document.createElement('a');
      waLink.href = 'https://wa.me/5519989119770?text=' + encodeURIComponent(
        isIntl
          ? 'Hello, I tried sending the form on the website and would like to speak with Dr. Rodrigo.'
          : 'Olá, tentei enviar o formulário no site (' + page + ') e gostaria de falar com o advogado.'
      );
      waLink.target = '_blank';
      waLink.rel = 'noopener';
      waLink.textContent = isIntl ? 'Message on WhatsApp +55 (19) 98911-9770' : 'Falar no WhatsApp (19) 98911-9770';
      statusEl.appendChild(waLink);
    }
    if (msg && isError && typeof statusEl.focus === 'function') statusEl.focus();
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (isSubmitting || leadSubmitted) return;
    setStatus('', false, false);
    if (typeof form.reportValidity === 'function' && !form.reportValidity()) return;

    var fd = new FormData(form);
    var extraParts = [];
    ['processo', 'situacao', 'consenso', 'cidade', 'stage', 'valor', 'cnpj'].forEach(function (k) {
      var v = String(fd.get(k) || '').trim();
      if (v) extraParts.push(k.toUpperCase() + ': ' + v);
    });
    var relatoBase = String(fd.get('relato') || '').trim();
    var relato = extraParts.concat(relatoBase ? [relatoBase] : []).join(' | ').slice(0, 800);

    var payload = {
      page: page,
      nome: String(fd.get('nome') || '').trim(),
      telefone: String(fd.get('telefone') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      preferencia: String(fd.get('preferencia') || (isIntl ? 'email' : 'whatsapp_outro')).trim(),
      relato: relato,
      site: String(fd.get('site') || '').trim()
    };

    isSubmitting = true;
    if (submitBtn) submitBtn.disabled = true;
    setStatus(isIntl ? 'Sending your inquiry...' : 'Enviando suas informações...', false, false);

    fetch('/api/contas/contato', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (data) {
          return { ok: r.ok, status: r.status, data: data };
        });
      })
      .then(function (res) {
        if (!res.ok) {
          var fallbackMsg = isIntl
            ? 'Could not send right now. Please contact us directly:'
            : 'Não foi possível enviar agora. Se preferir, fale direto conosco:';
          var errText = res.data && res.data.error ? res.data.error : fallbackMsg;
          setStatus(errText, true, errText.indexOf('98911-9770') === -1);
          return;
        }
        leadSubmitted = true;
        setStatus('', false, false);
        form.hidden = true;
        if (doneEl) {
          doneEl.classList.add('is-on');
          doneEl.hidden = false;
          if (typeof doneEl.scrollIntoView === 'function') doneEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          if (typeof doneEl.focus === 'function') doneEl.focus();
        }
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: 'lead_submit',
          page: page,
          service: service,
          method: 'native_form'
        });
      })
      .catch(function () {
        setStatus(
          isIntl
            ? 'Connection error. Please try again or contact us directly:'
            : 'Erro de conexão ao enviar. Tente novamente ou fale direto conosco:',
          true,
          true
        );
      })
      .finally(function () {
        isSubmitting = false;
        if (submitBtn && !leadSubmitted) submitBtn.disabled = false;
      });
  });
})();
