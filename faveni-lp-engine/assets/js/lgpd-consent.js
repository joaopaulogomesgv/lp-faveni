(function () {
    'use strict';

    var STORAGE_KEY = 'faveni_lgpd_consent_v1';

    function applyConsent(choice) {
        var granted = choice === 'accepted' ? 'granted' : 'denied';
        window.dataLayer = window.dataLayer || [];
        if (typeof window.gtag === 'function') {
            window.gtag('consent', 'update', {
                ad_storage: granted,
                analytics_storage: granted,
                ad_user_data: granted,
                ad_personalization: granted
            });
        }
        window.dataLayer.push({
            event: 'faveni_lgpd_consent',
            lgpd_choice: choice,
            ad_storage: granted,
            analytics_storage: granted
        });
    }

    function readConsent() {
        try {
            var raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return null;
            var obj = JSON.parse(raw);
            return obj && obj.choice ? obj.choice : null;
        } catch (e) {
            return null;
        }
    }

    function saveConsent(choice) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify({
                choice: choice,
                ts: new Date().toISOString(),
                v: 1
            }));
        } catch (e) {}
        applyConsent(choice);
    }

    var existing = readConsent();
    if (existing) {
        applyConsent(existing);
        return;
    }

    function mountBanner() {
        if (document.getElementById('faveni-lgpd-bar')) return;

        var cfg = window.FAVENI_LGPD || {};
        var privacyUrl = cfg.privacyUrl || '/politica-de-privacidade/';

        var style = document.createElement('style');
        style.textContent =
            '#faveni-lgpd-bar{position:fixed;left:16px;right:16px;bottom:16px;max-width:720px;margin:0 auto;z-index:99999;' +
            'background:#0f1813;color:#f5f1e6;border:1px solid rgba(201,161,63,.45);border-radius:12px;' +
            'padding:14px 18px;box-shadow:0 18px 44px rgba(0,0,0,.55);display:flex;align-items:center;' +
            'justify-content:space-between;gap:14px;font-family:Inter,system-ui,sans-serif;font-size:13px;line-height:1.45;}' +
            '#faveni-lgpd-bar a{color:#e8c96a;text-decoration:underline;}' +
            '.faveni-lgpd-actions{display:flex;gap:8px;flex-shrink:0;}' +
            '.faveni-lgpd-btn{border-radius:8px;padding:8px 14px;font-size:12.5px;font-weight:700;cursor:pointer;border:1px solid transparent;white-space:nowrap;}' +
            '.faveni-lgpd-accept{background:#117a3a;color:#fff;}' +
            '.faveni-lgpd-accept:hover{background:#0e6430;}' +
            '.faveni-lgpd-essential{background:transparent;color:#f5f1e6;border-color:rgba(255,255,255,.35);}' +
            '.faveni-lgpd-essential:hover{border-color:#e8c96a;color:#e8c96a;}' +
            '@media(max-width:640px){#faveni-lgpd-bar{flex-direction:column;align-items:stretch;bottom:12px;left:12px;right:12px;padding:12px 14px;}' +
            '.faveni-lgpd-actions{width:100%;}.faveni-lgpd-btn{flex:1;text-align:center;}}';
        document.head.appendChild(style);

        var bar = document.createElement('div');
        bar.id = 'faveni-lgpd-bar';
        bar.setAttribute('role', 'dialog');
        bar.setAttribute('aria-label', 'Aviso de Privacidade e Cookies (LGPD)');
        bar.innerHTML =
            '<div>Usamos cookies essenciais e de medição para melhorar sua experiência, conforme a <strong>LGPD</strong>. ' +
            '<a href="' + privacyUrl.replace(/"/g, '&quot;') + '" target="_blank" rel="noopener">Política de Privacidade</a>.</div>' +
            '<div class="faveni-lgpd-actions">' +
            '<button type="button" class="faveni-lgpd-btn faveni-lgpd-essential" data-lgpd="essential">Apenas essenciais</button>' +
            '<button type="button" class="faveni-lgpd-btn faveni-lgpd-accept" data-lgpd="accepted">Aceitar todos</button>' +
            '</div>';

        bar.addEventListener('click', function (e) {
            var btn = e.target.closest('[data-lgpd]');
            if (!btn) return;
            saveConsent(btn.getAttribute('data-lgpd'));
            bar.remove();
        });

        document.body.appendChild(bar);
    }

    // Monta após o primeiro carregamento sem disputar o LCP
    if (document.readyState === 'complete') {
        setTimeout(mountBanner, 900);
    } else {
        window.addEventListener('load', function () {
            setTimeout(mountBanner, 900);
        }, { once: true });
    }
})();
