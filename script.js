/* Prospect Traveling Notary — Brooklyn, NY
   Progressive enhancement only: the form works without JavaScript. */
(function () {
  'use strict';

  var FORM_ENDPOINT = 'https://vision.leadrai.com/api/forms/130169db0965535917f638d845b2858b';

  var form = document.getElementById('contact-form');
  var pageField = document.getElementById('page-field');
  var successBox = document.getElementById('form-success');
  var yearEl = document.getElementById('year');

  /* ---- current year in the footer ---- */
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ---- record the page URL so visitors come back to the right place ---- */
  if (pageField) {
    pageField.value = window.location.href;
  }

  /* ---- show confirmation after a plain HTML submission (?submitted=1) ---- */
  function showSuccess(scroll) {
    if (!successBox) return;
    successBox.hidden = false;
    if (form) form.reset();
    if (pageField) pageField.value = window.location.href;
    if (scroll) {
      try {
        successBox.scrollIntoView({ block: 'center', behavior: 'smooth' });
      } catch (e) {
        successBox.scrollIntoView();
      }
      if (typeof successBox.focus === 'function') {
        successBox.setAttribute('tabindex', '-1');
        successBox.focus({ preventScroll: true });
      }
    }
  }

  var params = new URLSearchParams(window.location.search);
  if (params.get('submitted') === '1') {
    showSuccess(true);
  }

  /* ---- inline validation + fetch submission ---- */
  function clearError(field) {
    field.removeAttribute('aria-invalid');
    var wrap = field.closest('.field');
    if (!wrap) return;
    var msg = wrap.querySelector('.field-error');
    if (msg) msg.remove();
  }

  function setError(field, text) {
    field.setAttribute('aria-invalid', 'true');
    var wrap = field.closest('.field');
    if (!wrap) return;
    var msg = wrap.querySelector('.field-error');
    if (!msg) {
      msg = document.createElement('span');
      msg.className = 'field-error';
      wrap.appendChild(msg);
    }
    msg.textContent = text;
  }

  function validate(formEl) {
    var ok = true;
    var firstBad = null;

    var name = formEl.elements.namedItem('name');
    var phone = formEl.elements.namedItem('phone');
    var email = formEl.elements.namedItem('email');

    if (name) {
      clearError(name);
      if (!name.value.trim()) {
        setError(name, 'Please tell me your name.');
        ok = false;
        firstBad = firstBad || name;
      }
    }

    if (phone) {
      clearError(phone);
      var digits = phone.value.replace(/[^0-9]/g, '');
      if (digits.length < 7) {
        setError(phone, 'Please add a phone number I can reach you on.');
        ok = false;
        firstBad = firstBad || phone;
      }
    }

    if (email) {
      clearError(email);
      var val = email.value.trim();
      if (val && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) {
        setError(email, 'That email address does not look right.');
        ok = false;
        firstBad = firstBad || email;
      }
    }

    if (firstBad) firstBad.focus();
    return ok;
  }

  if (form) {
    ['name', 'phone', 'email'].forEach(function (key) {
      var field = form.elements.namedItem(key);
      if (field) {
        field.addEventListener('input', function () { clearError(field); });
      }
    });

    form.addEventListener('submit', function (event) {
      if (!validate(form)) {
        event.preventDefault();
        return;
      }

      // Honeypot: silently stop obvious bots.
      var trap = form.elements.namedItem('_gotcha');
      if (trap && trap.value) {
        event.preventDefault();
        return;
      }

      if (!window.fetch || !window.FormData) {
        return; // let the browser do a normal POST
      }

      event.preventDefault();

      var button = form.querySelector('button[type="submit"]');
      var label = button ? button.textContent : '';
      if (button) {
        button.disabled = true;
        button.textContent = 'Sending…';
      }

      if (pageField) pageField.value = window.location.href;

      var payload = {};
      new FormData(form).forEach(function (value, key) {
        payload[key] = value;
      });
      payload._page = window.location.href;

      fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      })
        .then(function (response) {
          if (!response.ok) throw new Error('Request failed');
          return response.json().catch(function () { return { ok: true }; });
        })
        .then(function (data) {
          if (data && data.ok === false) throw new Error('Rejected');
          if (button) {
            button.disabled = false;
            button.textContent = label;
          }
          showSuccess(true);
        })
        .catch(function () {
          if (button) {
            button.disabled = false;
            button.textContent = label;
          }
          // Fall back to a normal browser POST so the lead is never lost.
          form.submit();
        });
    });
  }

  /* ---- keep the mobile call bar out of the way while typing ---- */
  var callBar = document.querySelector('.call-bar');
  if (callBar && form) {
    form.addEventListener('focusin', function () { callBar.style.display = 'none'; });
    form.addEventListener('focusout', function () { callBar.style.display = ''; });
  }
})();
