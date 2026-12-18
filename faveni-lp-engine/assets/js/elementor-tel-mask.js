(function () {
    'use strict';

    /* ============================================================
       1. MÁSCARA DE TELEFONE (Formulários & Popups Elementor Pro)
       ============================================================ */
    function isPhoneField(el) {
        if (!el || el.tagName !== 'INPUT') return false;
        var type = (el.type || '').toLowerCase();
        if (type === 'tel') return true;
        if (type !== 'text' && type !== 'number' && type !== '') return false;
        var labelText = '';
        if (el.id) {
            var lbl = document.querySelector('label[for="' + el.id.replace(/"/g, '\\"') + '"]');
            if (lbl) labelText = lbl.textContent || '';
        }
        var hint = [
            el.name || '',
            el.id || '',
            el.placeholder || '',
            el.getAttribute('aria-label') || '',
            labelText
        ].join(' ').toLowerCase();
        return /(tel|fone|whats|cel|numero|número|\(00\)|\(99\))/.test(hint);
    }

    function formatBrPhone(raw) {
        var d = String(raw || '').replace(/\D/g, '').slice(0, 11);
        if (!d) return '';
        if (d.length <= 2) return '(' + d;
        if (d.length <= 6) return '(' + d.slice(0, 2) + ') ' + d.slice(2);
        if (d.length <= 10) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6);
        return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
    }

    document.addEventListener('focusin', function (e) {
        var el = e.target;
        if (!isPhoneField(el)) return;
        if (!el.getAttribute('inputmode')) el.setAttribute('inputmode', 'numeric');
        if (!el.getAttribute('maxlength')) el.setAttribute('maxlength', '15');
    }, true);

    document.addEventListener('input', function (e) {
        var el = e.target;
        if (!isPhoneField(el)) return;
        var formatted = formatBrPhone(el.value);
        if (el.value !== formatted) {
            el.value = formatted;
        }
    }, true);

    document.addEventListener('keydown', function (e) {
        var el = e.target;
        if (!isPhoneField(el)) return;
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        var allowed = ['Backspace', 'Delete', 'Tab', 'Escape', 'Enter', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
        if (allowed.indexOf(e.key) !== -1) return;
        if (e.key && e.key.length === 1 && !/^\d$/.test(e.key)) {
            e.preventDefault();
        }
    }, true);

    /* ============================================================
       2. CAPTURA E PREENCHIMENTO AUTOMÁTICO DE UTMs, GCLID, FBCLID,
          PAGE_URL E REFERRER EM FORMULÁRIOS E POPUPS ELEMENTOR PRO
       ============================================================ */
    var TRACK_KEYS = [
        'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term',
        'gclid', 'fbclid', 'wbraid', 'gbraid', 'src', 'sck'
    ];

    function readStore(key) {
        try {
            var s = sessionStorage.getItem('f_' + key);
            if (s) return s;
        } catch (e) {}
        try {
            var l = localStorage.getItem('f_' + key);
            if (l) return l;
        } catch (e) {}
        return '';
    }

    function writeStore(key, val) {
        if (!val) return;
        try { sessionStorage.setItem('f_' + key, val); } catch (e) {}
        try { localStorage.setItem('f_' + key, val); } catch (e) {}
    }

    function collectTracking() {
        var qp = new URLSearchParams(window.location.search);
        var data = {};

        TRACK_KEYS.forEach(function (k) {
            var v = qp.get(k);
            if (v) {
                v = v.trim();
                writeStore(k, v);
                data[k] = v;
            } else {
                data[k] = readStore(k);
            }
        });

        data.page_url = window.location.href;

        var ref = document.referrer || '';
        if (ref && ref.indexOf(window.location.hostname) === -1) {
            writeStore('referrer', ref);
            data.referrer = ref;
        } else {
            data.referrer = readStore('referrer') || ref;
        }

        return data;
    }

    var tracked = collectTracking();

    function extractFieldKey(input) {
        var name = (input.getAttribute('name') || '').trim();
        var id = (input.getAttribute('id') || '').trim();
        // Elementor Pro usa name="form_fields[utm_source]" e id="form-field-utm_source"
        var m = name.match(/^form_fields\[([^\]]+)\]$/i);
        if (m) return m[1].toLowerCase();
        if (name) return name.toLowerCase();
        if (id.indexOf('form-field-') === 0) return id.slice(11).toLowerCase();
        return id.toLowerCase();
    }

    function fillTrackingFields(root) {
        tracked = collectTracking();
        var scope = root && root.querySelectorAll ? root : document;
        var inputs = scope.querySelectorAll('form input');
        for (var i = 0; i < inputs.length; i++) {
            var input = inputs[i];
            var key = extractFieldKey(input);
            if (!key) continue;
            if (Object.prototype.hasOwnProperty.call(tracked, key) && tracked[key]) {
                if (input.value !== tracked[key]) {
                    input.value = tracked[key];
                }
            }
        }
    }

    // 1) Preenche imediatamente ao carregar
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () { fillTrackingFields(document); });
    } else {
        fillTrackingFields(document);
    }

    // 2) Preenche quando o Popup do Elementor Pro abre (evento oficial + jQuery)
    window.addEventListener('elementor/popup/show', function (e) {
        fillTrackingFields(document);
        setTimeout(function () { fillTrackingFields(document); }, 150);
    });
    if (window.jQuery) {
        window.jQuery(document).on('elementor/popup/show', function () {
            fillTrackingFields(document);
            setTimeout(function () { fillTrackingFields(document); }, 150);
        });
    }

    // 3) Preenche ao clicar em qualquer botão que abre popup
    document.addEventListener('click', function (e) {
        if (e.target && e.target.closest && e.target.closest('.open-popup-trigger, a[href*="popup:open"], .elementor-button, button[type="submit"]')) {
            fillTrackingFields(document);
            setTimeout(function () { fillTrackingFields(document); }, 250);
            setTimeout(function () { fillTrackingFields(document); }, 700);
        }
    }, true);

    // 4) Garantia final no momento exato do envio do formulário
    document.addEventListener('submit', function (e) {
        fillTrackingFields(e.target || document);
    }, true);
})();
