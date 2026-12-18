(function () {
    'use strict';

    function isPhoneField(el) {
        if (!el || el.tagName !== 'INPUT') return false;
        var type = (el.type || '').toLowerCase();
        if (type === 'tel') return true;
        if (type !== 'text' && type !== 'number' && type !== '') return false;
        var hint = [
            el.name || '',
            el.id || '',
            el.placeholder || '',
            el.getAttribute('aria-label') || ''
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
})();
