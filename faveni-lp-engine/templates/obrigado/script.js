(function () {
    'use strict';

    // Recupera UTMs / cliques salvos da LP anterior e envia evento limpo de confirmação ao dataLayer (GTM)
    var keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid'];
    var qp = new URLSearchParams(window.location.search);
    var utm = {};

    keys.forEach(function (k) {
        var v = qp.get(k);
        if (!v) {
            try { v = sessionStorage.getItem('f_' + k) || ''; } catch (e) { v = ''; }
        }
        if (v) utm[k] = v;
    });

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({
        event: 'faveni_thank_you',
        page: window.location.pathname
    }, utm));
})();
