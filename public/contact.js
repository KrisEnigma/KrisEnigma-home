// contact.js: progressive enhancement for the contact form.
// All user-facing strings come from the form's data-* attributes (set by Astro
// at build time), so the page language always wins over the mailer's wording.
(function () {
  if (window.__krisContactLoaded) return;
  window.__krisContactLoaded = true;

  var ENDPOINT = 'https://mailer.krisenigma.workers.dev/';
  var TIMEOUT_MS = 15000;
  var EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/;

  function init() {
    var form = document.getElementById('contactForm');
    if (!form) return;

    var ds = form.dataset;
    var i18n = {
      success: ds.success || '¡Gracias por tu mensaje!',
      error: ds.error || 'Error al enviar.',
      required: ds.required || 'Todos los campos son obligatorios.',
      invalidEmail: ds.invalidEmail || ds.required || 'Email inválido.',
      tooFast: ds.tooFast || ds.error || 'Inténtalo de nuevo.',
      rate: ds.rate || ds.error || 'Inténtalo más tarde.',
      sending: ds.sending || 'Enviando...',
      submit: ds.submit || 'Enviar Mensaje',
    };

    var el = form.elements;
    var fields = {
      name: el.namedItem('name'),
      email: el.namedItem('email'),
      subject: el.namedItem('subject'),
      message: el.namedItem('message'),
      urltrap: el.namedItem('urltrap'),
    };
    var submitBtn = document.getElementById('submitBtn');
    var msg = document.getElementById('thankyouMessage');
    var counter = document.getElementById('messageCount');
    var formStart = Date.now();
    var busy = false;

    function setFeedback(kind, text) {
      if (!msg) return;
      msg.className = 'feedback-msg ' + (kind || 'hidden');
      msg.textContent = text || '';
    }

    function mark(field, bad) {
      if (!field) return;
      field.classList.toggle('border-red-500', bad);
      if (bad) field.setAttribute('aria-invalid', 'true');
      else field.removeAttribute('aria-invalid');
    }

    function updateCounter() {
      if (!counter || !fields.message) return;
      var max = Number(fields.message.getAttribute('maxlength')) || 5000;
      var len = fields.message.value.length;
      counter.textContent = len + ' / ' + max;
      counter.classList.toggle('is-near', len > max * 0.9);
    }

    if (fields.message) fields.message.addEventListener('input', updateCounter);
    updateCounter();

    // Clear a field's error state as soon as the visitor fixes it.
    ['name', 'email', 'subject', 'message'].forEach(function (k) {
      var f = fields[k];
      if (!f) return;
      f.addEventListener(k === 'subject' ? 'change' : 'input', function () {
        if (f.getAttribute('aria-invalid')) mark(f, false);
      });
    });

    function messageFor(code) {
      if (code === 'invalid_email') return i18n.invalidEmail;
      if (code === 'required' || code === 'invalid') return i18n.required;
      if (code === 'too_fast') return i18n.tooFast;
      if (code === 'rate_limited') return i18n.rate;
      return i18n.error;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (busy) return;

      setFeedback(null);
      var values = {
        name: (fields.name && fields.name.value || '').trim(),
        email: (fields.email && fields.email.value || '').trim(),
        subject: fields.subject && fields.subject.value || '',
        message: (fields.message && fields.message.value || '').trim(),
        urltrap: fields.urltrap && fields.urltrap.value || '',
      };

      var bad = {
        name: values.name.length < 2,
        email: !EMAIL_RE.test(values.email),
        subject: !values.subject,
        message: values.message.length < 2,
      };
      Object.keys(bad).forEach(function (k) { mark(fields[k], bad[k]); });
      var firstBad = ['name', 'email', 'subject', 'message'].filter(function (k) { return bad[k]; })[0];
      if (firstBad) {
        var onlyEmail = firstBad === 'email' && !bad.name && !bad.subject && !bad.message && values.email;
        setFeedback('error', onlyEmail ? i18n.invalidEmail : i18n.required);
        if (fields[firstBad]) fields[firstBad].focus();
        return;
      }

      busy = true;
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = i18n.sending; }
      form.setAttribute('aria-busy', 'true');

      var ctrl = 'AbortController' in window ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, TIMEOUT_MS) : null;

      fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          subject: values.subject,
          message: values.message,
          urltrap: values.urltrap,
          formStart: formStart,
          lang: document.documentElement.lang || 'es',
        }),
        signal: ctrl ? ctrl.signal : undefined,
      })
        .then(function (res) {
          return res.json().catch(function () { return { success: false }; });
        })
        .then(function (result) {
          if (result && result.success) {
            setFeedback('success', i18n.success);
            form.reset();
            updateCounter();
            formStart = Date.now();
            if (typeof window.gtag === 'function') {
              window.gtag('event', 'contact_form_submit', { event_category: 'Conversion', event_label: values.subject, value: 1 });
            }
          } else {
            setFeedback('error', messageFor(result && result.code));
          }
        })
        .catch(function () {
          setFeedback('error', i18n.error);
        })
        .then(function () {
          if (timer) clearTimeout(timer);
          busy = false;
          form.removeAttribute('aria-busy');
          if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = i18n.submit; }
        });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
