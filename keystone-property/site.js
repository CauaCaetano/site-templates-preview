/*
 * Keystone Property Management · shared site functions.
 * Mobile menu, toasts, modal, form validation, input masks and money formatting.
 */

/* ===== SITE CONFIG: edit your contact details here ===== */
var SITE_CONFIG = {
  whatsapp: '15550100100',       // WhatsApp number, digits only, with country code (set to '' to use email only)
  email: 'hello@example.com',    // used when no WhatsApp number is set
  brand: 'Keystone'              // short name used in pre-filled messages
};

(function () {
  'use strict';
  var doc = document;
  var $ = function (s, el) { return (el || doc).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); };
  var fmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
  var brl = function (n) { n = Math.round((n || 0) * 100) / 100; var s = fmt.format(Math.abs(n)).replace(/\s/g, ' '); return n < 0 ? '− ' + s : s; };
  var brl0 = function (n) { n = Math.round(n || 0); return (n < 0 ? '− $' : '$') + Math.abs(n).toLocaleString('en-US'); };
  var num = function (v) { var s = String(v == null ? '' : v).replace(/[^\d.-]/g, ''); var n = parseFloat(s); return isNaN(n) ? 0 : n; };
  var digitos = function (v) { return String(v || '').replace(/\D/g, ''); };

  // ---------- mobile menu ----------
  var btMenu = $('.bt-menu'), gaveta = $('#gaveta');
  if (btMenu && gaveta) {
    var abrirMenu = function (abre) {
      btMenu.setAttribute('aria-expanded', String(abre));
      gaveta.hidden = !abre;
      doc.body.classList.toggle('menu-aberto', abre);
      if (abre) { var p = $('a, button', gaveta); if (p) p.focus(); }
    };
    btMenu.addEventListener('click', function () { abrirMenu(btMenu.getAttribute('aria-expanded') !== 'true'); });
    gaveta.addEventListener('click', function (e) { if (e.target === gaveta || e.target.closest('[data-fecha-menu]')) abrirMenu(false); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !gaveta.hidden) { abrirMenu(false); btMenu.focus(); } });
  }

  // ---------- toast ----------
  var avisoEl = null, avisoT = 0;
  function aviso(msg, tipo) {
    if (!avisoEl) { avisoEl = doc.createElement('div'); avisoEl.className = 'aviso'; avisoEl.setAttribute('role', 'status'); avisoEl.setAttribute('aria-live', 'polite'); doc.body.appendChild(avisoEl); }
    avisoEl.textContent = msg; avisoEl.className = 'aviso visivel' + (tipo ? ' ' + tipo : '');
    clearTimeout(avisoT); avisoT = setTimeout(function () { avisoEl.className = 'aviso'; }, 4200);
  }

  // ---------- modal ----------
  var janela = null, focoAntes = null;
  function abrirJanela(titulo, html, opc) {
    opc = opc || {};
    if (!janela) {
      janela = doc.createElement('div'); janela.className = 'janela'; janela.hidden = true;
      janela.setAttribute('role', 'dialog'); janela.setAttribute('aria-modal', 'true'); janela.setAttribute('aria-labelledby', 'janela-t');
      janela.innerHTML = '<div class="janela-caixa"><div class="janela-cab"><h2 id="janela-t"></h2><button type="button" class="janela-x" aria-label="Close">×</button></div><div class="janela-corpo"></div></div>';
      doc.body.appendChild(janela);
      janela.addEventListener('click', function (e) { if (e.target === janela || e.target.closest('.janela-x,[data-fecha-janela]')) fecharJanela(); });
      doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && janela && !janela.hidden) fecharJanela(); });
    }
    focoAntes = doc.activeElement;
    $('#janela-t', janela).textContent = titulo;
    $('.janela-corpo', janela).innerHTML = html;
    $('.janela-caixa', janela).className = 'janela-caixa' + (opc.largo ? ' larga' : '');
    janela.hidden = false; doc.body.classList.add('com-janela');
    $('.janela-x', janela).focus();
    return $('.janela-corpo', janela);
  }
  function fecharJanela() { if (!janela || janela.hidden) return; janela.hidden = true; doc.body.classList.remove('com-janela'); if (focoAntes && focoAntes.focus) focoAntes.focus(); }

  // ---------- WhatsApp (falls back to email when no number is configured) ----------
  function wa(msg) {
    msg = String(msg || '');
    var url = SITE_CONFIG.whatsapp
      ? 'https://wa.me/' + SITE_CONFIG.whatsapp + '?text=' + encodeURIComponent(msg)
      : 'mailto:' + SITE_CONFIG.email + '?subject=' + encodeURIComponent('Website inquiry') + '&body=' + encodeURIComponent(msg);
    var w = SITE_CONFIG.whatsapp ? window.open(url, '_blank', 'noopener') : null;
    if (!w) location.href = url;
  }
  // any element with a pre-filled message in [data-wa] opens WhatsApp (or email)
  doc.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-wa]');
    if (a && !a.hasAttribute('data-painel')) { e.preventDefault(); wa(a.getAttribute('data-wa')); }
  });

  // ---------- validation ----------
  function cpfValido(v) {
    var c = digitos(v); if (c.length !== 11 || /^(\d)\1+$/.test(c)) return false;
    for (var t = 9; t < 11; t++) { var s = 0; for (var i = 0; i < t; i++) s += +c[i] * (t + 1 - i); var d = (s * 10) % 11 % 10; if (+c[t] !== d) return false; }
    return true;
  }
  function erroCampo(campo, msg) {
    var caixa = campo.closest('.campo') || campo.parentNode, e = $('.erro', caixa);
    if (!e) { e = doc.createElement('p'); e.className = 'erro'; e.id = (campo.id || campo.name) + '-erro'; caixa.appendChild(e); }
    e.textContent = msg || ''; e.hidden = !msg;
    campo.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (msg) campo.setAttribute('aria-describedby', e.id); else campo.removeAttribute('aria-describedby');
  }
  function validar(form) {
    var primeiro = null;
    $$('input, select, textarea', form).forEach(function (c) {
      if (c.disabled || c.type === 'hidden' || c.closest('[hidden]')) return;
      var v = (c.value || '').trim(), msg = '';
      if (c.type === 'checkbox') { if (c.required && !c.checked) msg = 'Check this box to continue.'; }
      else if (c.type === 'radio') { if (c.required && !$$('input[name="' + c.name + '"]', form).some(function (r) { return r.checked; })) msg = 'Choose an option.'; }
      else if (c.required && !v) msg = 'Please fill in this field.';
      else if (v && c.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = 'Check the email address (e.g., name@example.com).';
      else if (v && c.dataset.tipo === 'fone' && digitos(v).length < 10) msg = 'Enter a 10-digit phone number (e.g., (555) 010-0100).';
      else if (v && c.dataset.tipo === 'cpf' && !cpfValido(v)) msg = 'Invalid ID number. Please check the digits.';
      else if (v && c.minLength > 0 && v.length < c.minLength) msg = 'Enter at least ' + c.minLength + ' characters.';
      else if (v && c.dataset.tipo === 'dinheiro' && num(v) <= 0) msg = 'Enter an amount greater than zero.';
      else if (v && c.type === 'number' && ((c.min !== '' && +v < +c.min) || (c.max !== '' && +v > +c.max))) msg = 'Use a value between ' + c.min + ' and ' + c.max + '.';
      if (c.type === 'radio') { var grupo = c.closest('.campo'); if (grupo && c === $('input[name="' + c.name + '"]', form)) erroCampo(c, msg); else return; }
      else erroCampo(c, msg);
      if (msg && !primeiro) primeiro = c;
    });
    if (primeiro) { primeiro.focus(); aviso('Please check the highlighted fields.', 'ruim'); return false; }
    return true;
  }
  doc.addEventListener('input', function (e) {
    var c = e.target;
    if (c.getAttribute && c.getAttribute('aria-invalid') === 'true') erroCampo(c, '');
    if (c.dataset && c.dataset.tipo === 'fone') {
      var d = digitos(c.value); if (d.length === 11 && d.charAt(0) === '1') d = d.slice(1); d = d.slice(0, 10);
      c.value = d.length > 6 ? '(' + d.slice(0, 3) + ') ' + d.slice(3, 6) + '-' + d.slice(6) : d.length > 3 ? '(' + d.slice(0, 3) + ') ' + d.slice(3) : d;
    } else if (c.dataset && c.dataset.tipo === 'cpf') {
      var x = digitos(c.value).slice(0, 11);
      c.value = x.replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})\.(\d{3})(\d)/, '$1.$2.$3').replace(/\.(\d{3})(\d{1,2})$/, '.$1-$2');
    } else if (c.dataset && c.dataset.tipo === 'dinheiro') {
      var n = digitos(c.value).slice(0, 9); c.value = n ? Number(n).toLocaleString('en-US') : '';
    }
  });
  doc.addEventListener('change', function (e) { var c = e.target; if (c.getAttribute && c.getAttribute('aria-invalid') === 'true') erroCampo(c, ''); });

  // ---------- copy-to-clipboard and print buttons ----------
  doc.addEventListener('click', function (e) {
    var b = e.target.closest('[data-copiar]');
    if (b) {
      var txt = b.getAttribute('data-copiar');
      var ok = function () { aviso('Copied. Demo only: this code cannot be used for payment.'); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, ok); else ok();
    }
    var p = e.target.closest('[data-imprimir]');
    if (p) { doc.body.setAttribute('data-impressao', p.getAttribute('data-imprimir') || 'tudo'); setTimeout(function () { window.print(); }, 30); }
  });
  addEventListener('afterprint', function () { doc.body.removeAttribute('data-impressao'); });

  // ---------- numbers that count up when scrolled into view ----------
  var reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function contar(el) {
    var alvo = parseFloat(el.dataset.conta), casas = +(el.dataset.casas || 0), pre = el.dataset.pre || '', suf = el.dataset.suf || '';
    var f = function (v) { return pre + v.toLocaleString('en-US', { minimumFractionDigits: casas, maximumFractionDigits: casas }) + suf; };
    if (reduz) { el.textContent = f(alvo); return; }
    var t0 = performance.now(), dur = 1100;
    (function passo(t) { var k = Math.min(1, (t - t0) / dur), e2 = 1 - Math.pow(1 - k, 3); el.textContent = f(alvo * e2); if (k < 1) requestAnimationFrame(passo); })(t0);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (!en.isIntersecting) return; io.unobserve(en.target); if (en.target.dataset.conta) contar(en.target); en.target.classList.add('visto'); });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('[data-conta], .revela').forEach(function (el) { io.observe(el); });
  } else { $$('[data-conta]').forEach(contar); $$('.revela').forEach(function (el) { el.classList.add('visto'); }); }

  // ---------- simple forms that become a WhatsApp message ([data-form-wa]) ----------
  $$('form[data-form-wa]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault(); if (!validar(f)) return;
      var linhas = ['Hi ' + SITE_CONFIG.brand + '! ' + (f.dataset.formWa || 'I would like to talk to your team.')];
      $$('[data-rot]', f).forEach(function (c) {
        if (c.type === 'checkbox' && !c.checked) return;
        if ((c.type === 'radio') && !c.checked) return;
        var v = c.type === 'checkbox' ? 'yes' : (c.tagName === 'SELECT' ? c.options[c.selectedIndex].text : c.value.trim());
        if (v) linhas.push('• ' + c.dataset.rot + ': ' + v);
      });
      var ok = $('.confirma', f.parentNode) || $('.confirma', f);
      if (ok) { if (f.dataset.ok) ok.innerHTML = '<b>' + esc(f.dataset.ok.split('. ')[0]) + '.</b> ' + esc(f.dataset.ok.split('. ').slice(1).join('. ')); ok.hidden = false; if (ok.focus) ok.focus(); }
      wa(linhas.join('\n'));
    });
  });

  // current year in the footer
  $$('[data-ano]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  window.PR = { $: $, $$: $$, esc: esc, brl: brl, brl0: brl0, num: num, digitos: digitos, aviso: aviso, janela: abrirJanela, fecharJanela: fecharJanela, wa: wa, validar: validar, erroCampo: erroCampo, cpfValido: cpfValido };
})();
