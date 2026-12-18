(function(){
const CONFIG = {
    WHATSAPP_NUMBER: '',
    LEAD_ENDPOINT: 'https://n8n.favbot.ai/webhook/446479c3-932c-4289-8c1a-4b06e7d4b960',
    LEAD_BACKUP_ENDPOINT: 'https://script.google.com/macros/s/AKfycbzGxpAA3Q4Rm8GBLSv2fZfUecU1mbEX6NS9IktNZoIq-tUpqPU1Xr4MLsR-VUrVQ7GT3Q/exec',
    GA4_ID: '',
    GTM_ID: '',
    META_PIXEL_ID: ''
};
const __initFaveniLP = () => {
    const track = (event, params = {}) => {
        const data = Object.assign({ page: location.pathname }, params);
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push(Object.assign({ event }, data));
        if (typeof window.gtag === 'function') window.gtag('event', event, data);
        if (typeof window.fbq === 'function') {
            window.fbq('track', event === 'lead_submit' ? 'Lead' : 'CustomEvent', data);
        }
    };
    let pixelsLoaded = false;
    const loadThirdPartyPixels = () => {
        if (pixelsLoaded) return;
        pixelsLoaded = true;
        if (CONFIG.GA4_ID) {
            window.dataLayer = window.dataLayer || [];
            window.gtag = function () { window.dataLayer.push(arguments); };
            window.gtag('js', new Date());
            window.gtag('config', CONFIG.GA4_ID);
            const s = document.createElement('script');
            s.async = true;
            s.src = `https://www.googletagmanager.com/gtag/js?id=${CONFIG.GA4_ID}`;
            document.head.appendChild(s);
        }
        if (CONFIG.GTM_ID) {
            window.dataLayer = window.dataLayer || [];
            (function (w, d, s, l, i) {
                w[l] = w[l] || []; w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
                var f = d.getElementsByTagName(s)[0], j = d.createElement(s), dl = l != 'dataLayer' ? '&l=' + l : '';
                j.async = true; j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
                f.parentNode.insertBefore(j, f);
            })(window, document, 'script', 'dataLayer', CONFIG.GTM_ID);
        }
        if (CONFIG.META_PIXEL_ID) {
            window.fbq = window.fbq || function () { (window.fbq.queue = window.fbq.queue || []).push(arguments); };
            window.fbq('init', CONFIG.META_PIXEL_ID);
            window.fbq('track', 'PageView');
            const s = document.createElement('script');
            s.async = true;
            s.src = 'https://connect.facebook.net/en_US/fbevents.js';
            document.head.appendChild(s);
        }
    };
    ['scroll', 'pointerdown', 'keydown', 'touchstart'].forEach(evt => {
        window.addEventListener(evt, loadThirdPartyPixels, { once: true, passive: true });
    });
    setTimeout(loadThirdPartyPixels, 5000);
    if (CONFIG.GTM_ID) {
        window.dataLayer = window.dataLayer || [];
        (function (w, d, s, l, i) {
            w[l] = w[l] || []; w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
            var f = d.getElementsByTagName(s)[0], j = d.createElement(s), dl = l != 'dataLayer' ? '&l=' + l : '';
            j.async = true; j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
            f.parentNode.insertBefore(j, f);
        })(window, document, 'script', 'dataLayer', CONFIG.GTM_ID);
    }
    if (CONFIG.META_PIXEL_ID) {
        window.fbq = window.fbq || function () {
            (window.fbq.queue = window.fbq.queue || []).push(arguments);
        };
        window.fbq('init', CONFIG.META_PIXEL_ID);
        window.fbq('track', 'PageView');
        const s = document.createElement('script');
        s.async = true;
        s.src = 'https://connect.facebook.net/en_US/fbevents.js';
        document.head.appendChild(s);
    }
    const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid'];
    const qp = new URLSearchParams(location.search);
    const utm = {};
    UTM_KEYS.forEach(k => {
        const v = qp.get(k);
        if (v) {
            utm[k] = v;
            try { sessionStorage.setItem('f_' + k, v); } catch (e) {}
        } else {
            try { const s = sessionStorage.getItem('f_' + k); if (s) utm[k] = s; } catch (e) {}
        }
    });
    document.querySelectorAll('form input[type="hidden"]').forEach(el => {
        if (UTM_KEYS.includes(el.name) && utm[el.name]) el.value = utm[el.name];
    });
    const wppDigits = (CONFIG.WHATSAPP_NUMBER || '').replace(/\D/g, '');
    const hasWpp = /^5\d{11,12}$/.test(wppDigits);
    const wppMsg = extra => encodeURIComponent(
        'Olá! Vim pelo site da Pós-Graduação Faveni e gostaria de mais informações.' +
        (extra ? ' ' + extra : '')
    );
    const wppUrl = extra => `https://wa.me/${wppDigits}?text=${wppMsg(extra)}`;
    document.querySelectorAll('.wpp, [data-whatsapp]').forEach(el => {
        if (!hasWpp) { el.setAttribute('hidden', ''); return; }
        el.removeAttribute('hidden');
        el.href = wppUrl();
        el.target = '_blank';
        el.rel = 'noopener';
    });
    const cdH = document.getElementById('cd-hours');
    const cdM = document.getElementById('cd-mins');
    const cdS = document.getElementById('cd-secs');
    if (cdH && cdM && cdS) {
        const pad = n => String(n).padStart(2, '0');
        const tickCountdown = () => {
            const now = new Date();
            const end = new Date(now);
            end.setHours(23, 59, 59, 999);
            const diff = Math.max(0, Math.floor((end - now) / 1000));
            const h = Math.floor(diff / 3600);
            const m = Math.floor((diff % 3600) / 60);
            const s = diff % 60;
            if (cdH) cdH.textContent = pad(h);
            if (cdM) cdM.textContent = pad(m);
            if (cdS) cdS.textContent = pad(s);
        };
        tickCountdown();
        setInterval(tickCountdown, 1000);
    }
    const nav = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (nav) nav.classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true });
    const stickyCta = document.getElementById('sticky-cta');
    const formEl = document.getElementById('form');
    let formInView = false;
    const updateSticky = () => {
        const show = !!stickyCta && window.scrollY > 480 && !formInView;
        if (!stickyCta) return;
        stickyCta.classList.toggle('show', show);
        document.body.classList.toggle('has-sticky-cta', show);
    };
    if (formEl && 'IntersectionObserver' in window) {
        new IntersectionObserver(entries => {
            formInView = entries[0].isIntersecting;
            updateSticky();
        }, { threshold: .12 }).observe(formEl);
    }
    window.addEventListener('scroll', updateSticky, { passive: true });
    updateSticky();
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const href = a.getAttribute('href');
            if (!href || href === '#' || href === '#form' || href.includes('elementor-action')) return;
            const t = document.querySelector(href);
            if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
        });
    });
    document.querySelectorAll('.faq-item').forEach(item => {
        item.querySelector('.faq-q').addEventListener('click', () => {
            const wasActive = item.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            if (!wasActive) item.classList.add('active');
        });
    });
    const YT_ID = /^[A-Za-z0-9_-]{11}$/;
    const isLocalFile = location.protocol === 'file:';
    document.querySelectorAll('[data-youtube]').forEach(media => {
        media.addEventListener('click', () => {
            if (media.querySelector('iframe')) return;
            const id = (media.dataset.youtube || '').trim();
            if (!YT_ID.test(id)) return;
            track('video_play', { tipo: 'hero' });
            if (isLocalFile) {
                window.open(`https://www.youtube.com/watch?v=${id}`, '_blank', 'noopener');
                return;
            }
            const frame = document.createElement('iframe');
            frame.src = `https://www.youtube.com/embed/${id}?autoplay=1&controls=0&modestbranding=1&rel=0&iv_load_policy=3&playsinline=1&disablekb=1`;
            frame.title = 'Vídeo';
            frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
            frame.allowFullscreen = true;
            frame.referrerPolicy = 'strict-origin-when-cross-origin';
            media.appendChild(frame);
        });
    });
        const hydrateVideo = (media, autoplay) => {
        const src = (media.dataset.video || '').trim();
        if (!/^https?:\/\/\S+\.mp4(\?\S*)?$/i.test(src)) return;
        let v = media.querySelector('video');
        if (!v) {
            v = document.createElement('video');
            v.playsInline = true;
            v.setAttribute('playsinline', '');
            v.setAttribute('webkit-playsinline', '');
            media.prepend(v);
        }
        if (!v.getAttribute('src')) {
            v.preload = 'metadata';
            v.muted = !autoplay;
            const revealFrame = () => { media.classList.add('frame-ready'); };
            v.addEventListener('loadeddata', revealFrame, { once: true });
            v.addEventListener('seeked', revealFrame, { once: true });
            v.addEventListener('loadedmetadata', () => {
                try { if (!autoplay && v.currentTime < 0.4) v.currentTime = 0.5; } catch(err) {}
            }, { once: true });
            v.src = src + (autoplay ? '' : '#t=0.5');
            v.load();
        }
        if (autoplay) {
            media.classList.add('frame-ready');
            media.classList.add('playing');
            v.muted = false;
            v.controls = true;
            try { if (v.currentTime <= 0.6) v.currentTime = 0; } catch(err) {}
            const p = v.play();
            if (p && p.catch) p.catch(() => {});
        }
    };
    const videoMedias = document.querySelectorAll('[data-video]');
    videoMedias.forEach(media => {
        media.addEventListener('click', () => {
            if (media.classList.contains('playing')) return;
            hydrateVideo(media, true);
        });
    });
    let videosArmed = false;
    const armVideoFrames = () => {
        if (videosArmed || !videoMedias.length) return;
        videosArmed = true;
        if ('IntersectionObserver' in window) {
            const vidObs = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        hydrateVideo(entry.target, false);
                        vidObs.unobserve(entry.target);
                    }
                });
            }, { rootMargin: '220px 0px' });
            videoMedias.forEach(m => vidObs.observe(m));
        } else {
            videoMedias.forEach(m => hydrateVideo(m, false));
        }
    };
    window.addEventListener('scroll', armVideoFrames, { once: true, passive: true });
    window.addEventListener('touchstart', armVideoFrames, { once: true, passive: true });
    
    const maskTel = e => {
        let v = e.target.value.replace(/\D/g, '').slice(0, 11);
        if (v.length > 6) v = `(${v.slice(0,2)}) ${v.slice(2,7)}-${v.slice(7)}`;
        else if (v.length > 2) v = `(${v.slice(0,2)}) ${v.slice(2)}`;
        else if (v.length > 0) v = `(${v}`;
        e.target.value = v;
    };
    [document.getElementById('telefone'), document.getElementById('m-telefone')].forEach(el => {
        if (el) el.addEventListener('input', maskTel);
    });
    const buildLead = (form, source) => {
        const data = {};
        new FormData(form).forEach((v, k) => { data[k] = v; });
        data.lgpd = !!(form.querySelector('[name="lgpd"]') || {}).checked;
        data.nome = (data.nome || '').trim();
        data.source = source;
        data.page = location.href;
        data.ref = document.referrer;
        data.ts = new Date().toISOString();
        return Object.assign(data, utm);
    };
    const webhookPayload = data => ({
        'Nome': data.nome || '',
        'Email': data.email || '',
        'Telefone': data.telefone || '',
        'Tipo de curso': data.tipo || '',
        'Área de seu interesse?': data.area || '',
        'nome': data.nome || '',
        'email': data.email || '',
        'telefone': data.telefone || '',
        'tipo': data.tipo || '',
        'area': data.area || '',
        'utm_source': data.utm_source || '',
        'utm_medium': data.utm_medium || '',
        'utm_campaign': data.utm_campaign || '',
        'utm_content': data.utm_content || '',
        'utm_term': data.utm_term || '',
        'gclid': data.gclid || '',
        'fbclid': data.fbclid || '',
        'page_url': data.page || '',
        'referrer': data.ref || '',
        'page': data.page || '',
        'ref': data.ref || '',
        'lgpd': data.lgpd ? 'sim' : 'nao',
        'origem': 'lp-pos-26',
        'ts': data.ts
    });
    const QUEUE_KEY = 'faveni_lead_queue';
    const qRead = () => { try { return JSON.parse(localStorage.getItem(QUEUE_KEY) || '[]'); } catch (e) { return []; } };
    const qWrite = list => { try { localStorage.setItem(QUEUE_KEY, JSON.stringify(list.slice(-20))); } catch (e) {} };
    const postLead = (url, body) =>
        fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        }).then(r => {
            if (!r.ok) throw new Error('HTTP ' + r.status);
            return true;
        }).catch(() =>
            fetch(url, { method: 'POST', body: JSON.stringify(body) })
                .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return true; })
        );
    const leadTargets = () => [CONFIG.LEAD_ENDPOINT, CONFIG.LEAD_BACKUP_ENDPOINT].filter(Boolean);
    const tryDeliver = async item => {
        const targets = leadTargets();
        if (!targets.length) return false;
        const payload = webhookPayload(item.lead || item);
        if (!Array.isArray(item.done)) item.done = [];
        await Promise.all(targets.map(async url => {
            if (item.done.includes(url)) return;
            try {
                await postLead(url, payload);
                item.done.push(url);
            } catch (err) {
                console.warn('[LP] falha no envio; na fila para reenvio:', url, err);
            }
        }));
        return targets.every(u => item.done.includes(u));
    };
    let flushing = false;
    const flushQueue = async () => {
        if (flushing) return;
        flushing = true;
        try {
            const q = qRead();
            if (!q.length) return;
            const pending = [];
            for (const raw of q) {
                const item = raw && raw.lead ? raw : { lead: raw, done: [] };
                if (await tryDeliver(item)) continue;
                pending.push(item);
            }
            qWrite(pending);
        } finally {
            flushing = false;
        }
    };
    const persistLead = data => {
        try {
            const list = JSON.parse(localStorage.getItem('faveni_leads') || '[]');
            list.push(data);
            localStorage.setItem('faveni_leads', JSON.stringify(list.slice(-50)));
        } catch (e) {}
        const q = qRead();
        q.push({ lead: data, done: [] });
        qWrite(q);
        flushQueue();
    };
    flushQueue();
    const triggerPopup3641 = (e) => {
        const label = (e?.target?.textContent || e?.currentTarget?.textContent || '').trim().slice(0, 40);
        track('cta_click', { label: label || 'popup_3641' });
        try {
            if (window.elementorProFrontend && elementorProFrontend.modules && elementorProFrontend.modules.popup) {
                if (e && e.preventDefault) e.preventDefault();
                elementorProFrontend.modules.popup.showPopup({ id: 3641 });
                return;
            }
        } catch (err) {}
        const popupHash = '#elementor-action:action=popup:open&settings=eyJpZCI6IjM2NDEiLCJ0b2dnbGUiOmZhbHNlfQ==';
        if (window.location.hash !== popupHash) {
            window.location.href = popupHash;
        }
    };
    document.querySelectorAll('.open-popup-trigger, a[href="#form"], a[href*="popup:open"], .btn, .card-link, .sticky-cta-btn').forEach(el => {
        el.addEventListener('click', triggerPopup3641);
    });
    document.querySelectorAll('[data-carousel]').forEach(car => {
        const track = car.querySelector('.carousel-track');
        const prev = car.querySelector('.carousel-prev');
        const next = car.querySelector('.carousel-next');
        if (!track) return;
        const cards = Array.from(track.children);
        const step = () => {
            const c = cards[0];
            if (!c) return 320;
            const cs = getComputedStyle(track);
            const gap = parseFloat(cs.columnGap || cs.gap) || 20;
            return c.getBoundingClientRect().width + gap;
        };
        const sync = () => {
            const max = track.scrollWidth - track.clientWidth;
            const scrollable = max > 4;
            car.classList.toggle('is-scrollable', scrollable);
            if (prev) prev.disabled = track.scrollLeft <= 4;
            if (next) next.disabled = track.scrollLeft >= max - 4;
        };
        if (prev) prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
        if (next) next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
        track.addEventListener('scroll', sync, { passive: true });
        window.addEventListener('resize', sync);
        requestAnimationFrame(sync);
    });
    const numEl = document.querySelector('.numbers-big');
    if (numEl) {
        let animated = false;
        const target = parseInt(numEl.dataset.target) || 500000;
        const fmt = new Intl.NumberFormat('pt-BR');
        let currentVal = target;
        const startLiveTick = () => {
            const nextTick = () => {
                currentVal += 1;
                numEl.textContent = fmt.format(currentVal);
                const delay = 2200 + Math.floor(Math.random() * 2600);
                setTimeout(nextTick, delay);
            };
            setTimeout(nextTick, 1800);
        };
        const runIntro = () => {
            if (animated) return;
            animated = true;
            const dur = 2600;
            const start = performance.now();
            const step = now => {
                const p = Math.min((now - start) / dur, 1);
                const ease = 1 - Math.pow(1 - p, 3);
                numEl.textContent = fmt.format(Math.floor(target * ease));
                if (p < 1) {
                    requestAnimationFrame(step);
                } else {
                    numEl.textContent = fmt.format(target);
                    startLiveTick();
                }
            };
            requestAnimationFrame(step);
        };
        if ('IntersectionObserver' in window) {
            const obs = new IntersectionObserver(entries => {
                if (entries[0].isIntersecting) {
                    runIntro();
                    obs.disconnect();
                }
            }, { threshold: 0.15 });
            obs.observe(numEl);
        } else {
            runIntro();
        }
    }
    const reveals = document.querySelectorAll('.reveal');
    const revObs = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('visible'), i * 80);
                revObs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => revObs.observe(el));
    const spToast = document.getElementById('sp-toast');
    if (spToast) {
        
        const spAvatar = document.getElementById('sp-avatar');
        const spName = document.getElementById('sp-name');
        const spText = document.getElementById('sp-text');
        const spMeta = document.getElementById('sp-meta');
        const spClose = document.getElementById('sp-close');
        const alunos = [
            { ini: 'MS', nome: 'Mariana Silva', cidade: 'Belo Horizonte, MG', curso: 'Psicopedagogia Clínica', tempo: 'há 2 minutos' },
            { ini: 'RO', nome: 'Rafael Oliveira', cidade: 'São Paulo, SP', curso: 'MBA em Gestão de Pessoas', tempo: 'agora mesmo' },
            { ini: 'CS', nome: 'Camila Santos', cidade: 'Curitiba, PR', curso: 'Educação Especial e Inclusiva', tempo: 'há 1 minuto' },
            { ini: 'LF', nome: 'Lucas Ferreira', cidade: 'Salvador, BA', curso: 'Enfermagem do Trabalho', tempo: 'há 3 minutos' },
            { ini: 'AC', nome: 'Amanda Costa', cidade: 'Vitória, ES', curso: 'Neuropsicopedagogia Clínica', tempo: 'agora mesmo' },
            { ini: 'GM', nome: 'Gabriel Mendes', cidade: 'Goiânia, GO', curso: 'Direito Previdenciário', tempo: 'há 2 minutos' },
            { ini: 'JR', nome: 'Juliana Rocha', cidade: 'Recife, PE', curso: 'ABA — Análise do Comportamento', tempo: 'há 4 minutos' },
            { ini: 'PA', nome: 'Pedro Almeida', cidade: 'Fortaleza, CE', curso: 'Inteligência Artificial e Big Data', tempo: 'há 1 minuto' },
            { ini: 'FL', nome: 'Fernanda Lima', cidade: 'Rio de Janeiro, RJ', curso: 'Alfabetização e Letramento', tempo: 'agora mesmo' },
            { ini: 'TS', nome: 'Thiago Souza', cidade: 'Porto Alegre, RS', curso: 'MBA em Gestão Pública', tempo: 'há 3 minutos' }
        ];
        let idx = Math.floor(Math.random() * alunos.length);
        let dismissed = false;
        let hideTimer = null;
        let nextTimer = null;
        const showNextToast = () => {
            if (dismissed) return;
            const a = alunos[idx % alunos.length];
            idx++;
            spName.textContent = `${a.nome} · ${a.cidade}`;
            spText.textContent = "Começou a estudar na Faveni: "; const spB = document.createElement("strong"); spB.textContent = a.curso; spText.appendChild(spB);
            spMeta.textContent = `✓ Matrícula confirmada · ${a.tempo}`;
            try { if (spToast.parentNode !== document.body) document.body.appendChild(spToast); } catch(e) {} spToast.classList.add('show');
            hideTimer = setTimeout(() => {
                spToast.classList.remove('show');
                if (!dismissed) {
                    const wait = 9500 + Math.floor(Math.random() * 4500);
                    nextTimer = setTimeout(showNextToast, wait);
                }
            }, 5200);
        };
        if (spClose) {
            spClose.addEventListener('click', () => {
                dismissed = true;
                clearTimeout(hideTimer);
                clearTimeout(nextTimer);
                spToast.classList.remove('show');
            });
        }
        nextTimer = setTimeout(showNextToast, 5500);
    }
    const OFFICIAL_COURSES = [
        { a: 'educacao', l: 'Educação', n: 'Psicopedagogia Institucional e Clínica' },
        { a: 'educacao', l: 'Educação', n: 'AEE — Atendimento Educacional Especializado' },
        { a: 'educacao', l: 'Educação', n: 'Educação Especial e Inclusiva' },
        { a: 'educacao', l: 'Educação', n: 'Neuropsicopedagogia Institucional e Clínica' },
        { a: 'educacao', l: 'Educação', n: 'Alfabetização e Letramento' },
        { a: 'educacao', l: 'Educação', n: 'Gestão Escolar e Coordenação Pedagógica' },
        { a: 'educacao', l: 'Educação', n: 'Educação Infantil e Séries Iniciais' },
        { a: 'educacao', l: 'Educação', n: 'Pedagogia Hospitalar' },
        { a: 'educacao', l: 'Educação', n: 'Pedagogia Social e Educação Infantil' },
        { a: 'educacao', l: 'Educação', n: 'Pedagogia Empresarial e TEA (Autismo)' },
        { a: 'educacao', l: 'Educação', n: 'Psicopedagogia com Ênfase em Educação Especial' },
        { a: 'educacao', l: 'Educação', n: 'Psicopedagogia na Era da Inteligência Artificial' },
        { a: 'educacao', l: 'Educação', n: 'Formação de Docentes: Educação Infantil e Alfabetização' },
        { a: 'educacao', l: 'Educação', n: 'Libras — Língua Brasileira de Sinais' },
        { a: 'educacao', l: 'Educação', n: 'Docência no Ensino Superior' },
        { a: 'educacao', l: 'Educação', n: 'Ludopedagogia e Psicomotricidade' },
        { a: 'educacao', l: 'Educação', n: 'Educação de Jovens e Adultos (EJA)' },
        { a: 'educacao', l: 'Educação', n: 'Metodologias Ativas e Tecnologias Educacionais' },
        { a: 'saude', l: 'Saúde', n: 'Enfermagem do Trabalho' },
        { a: 'saude', l: 'Saúde', n: 'UTI e Urgência e Emergência' },
        { a: 'saude', l: 'Saúde', n: 'Saúde Pública com Ênfase em ESF / PSF' },
        { a: 'saude', l: 'Saúde', n: 'Auditoria em Serviços de Saúde' },
        { a: 'saude', l: 'Saúde', n: 'Farmácia Clínica' },
        { a: 'saude', l: 'Saúde', n: 'Farmácia Hospitalar' },
        { a: 'saude', l: 'Saúde', n: 'Enfermagem e Saúde Coletiva' },
        { a: 'saude', l: 'Saúde', n: 'Enfermagem Oncológica Pediátrica' },
        { a: 'saude', l: 'Saúde', n: 'Enfermagem Voltada para a Saúde da Mulher' },
        { a: 'saude', l: 'Saúde', n: 'Enfermagem em Estética' },
        { a: 'saude', l: 'Saúde', n: 'Biomedicina Estética' },
        { a: 'saude', l: 'Saúde', n: 'Estética e Cosmetologia' },
        { a: 'saude', l: 'Saúde', n: 'Fisioterapia Dermato-Funcional' },
        { a: 'saude', l: 'Saúde', n: 'Fisioterapia em Terapia Intensiva (UTI)' },
        { a: 'saude', l: 'Saúde', n: 'Nutrição Esportiva e Clínica' },
        { a: 'saude', l: 'Saúde', n: 'Nutrição e Envelhecimento (Aspectos Metabólicos)' },
        { a: 'saude', l: 'Saúde', n: 'Atendimento de Emergência Pré-Hospitalar' },
        { a: 'saude', l: 'Saúde', n: 'Farmacoterapia Estética' },
        { a: 'gestao', l: 'Gestão & MBA', n: 'MBA em Gestão Empresarial e Inovação' },
        { a: 'gestao', l: 'Gestão & MBA', n: 'MBA em Gestão Estratégica de Pessoas e RH' },
        { a: 'gestao', l: 'Gestão & MBA', n: 'MBA em Finanças, Auditoria e Controladoria' },
        { a: 'gestao', l: 'Gestão & MBA', n: 'MBA em Gestão de Projetos' },
        { a: 'gestao', l: 'Gestão & MBA', n: 'MBA em Gestão Pública' },
        { a: 'gestao', l: 'Gestão & MBA', n: 'MBA em Marketing e Vendas' },
        { a: 'gestao', l: 'Gestão & MBA', n: 'MBA em Logística e Supply Chain' },
        { a: 'gestao', l: 'Gestão & MBA', n: 'MBA em Marketing Digital e Redes Sociais' },
        { a: 'gestao', l: 'Gestão & MBA', n: 'MBA em Liderança e Coaching' },
        { a: 'gestao', l: 'Gestão & MBA', n: 'MBA em Empreendedorismo e Novos Negócios' },
        { a: 'gestao', l: 'Gestão & MBA', n: 'MBA em Gestão Hospitalar e Serviços de Saúde' },
        { a: 'gestao', l: 'Gestão & MBA', n: 'MBA em Controladoria e Finanças Corporativas' },
        { a: 'gestao', l: 'Gestão & MBA', n: 'Gestão Financeira e Orçamentária' },
        { a: 'gestao', l: 'Gestão & MBA', n: 'Gestão Comercial e Inteligência de Mercado' },
        { a: 'gestao', l: 'Gestão & MBA', n: 'Comunicação Corporativa e Pública' },
        { a: 'gestao', l: 'Gestão & MBA', n: 'Gestão em Marketing de Serviços e Social' },
        { a: 'direito', l: 'Direito', n: 'Direito do Trabalho e Processo do Trabalho' },
        { a: 'direito', l: 'Direito', n: 'Direito Previdenciário e Prática Previdenciária' },
        { a: 'direito', l: 'Direito', n: 'Direito Penal e Processo Penal' },
        { a: 'direito', l: 'Direito', n: 'Direito Tributário e Compliance Fiscal' },
        { a: 'direito', l: 'Direito', n: 'Direito Administrativo e Gestão Pública' },
        { a: 'direito', l: 'Direito', n: 'Direito Civil' },
        { a: 'direito', l: 'Direito', n: 'Direito de Família e Sucessões' },
        { a: 'direito', l: 'Direito', n: 'Direito Constitucional' },
        { a: 'direito', l: 'Direito', n: 'Direito Público' },
        { a: 'direito', l: 'Direito', n: 'Ciências Criminais' },
        { a: 'direito', l: 'Direito', n: 'Direito Notarial e Registral' },
        { a: 'direito', l: 'Direito', n: 'Direito Aplicado aos Serviços da Saúde' },
        { a: 'direito', l: 'Direito', n: 'Direito da Criança, Juventude e Idosos' },
        { a: 'direito', l: 'Direito', n: 'Direito Ambiental e Sustentabilidade' },
        { a: 'direito', l: 'Direito', n: 'Direito Digital e Proteção de Dados (LGPD)' },
        { a: 'psicologia', l: 'Psicologia', n: 'ABA — Análise do Comportamento Aplicada' },
        { a: 'psicologia', l: 'Psicologia', n: 'Terapia Cognitivo-Comportamental (TCC)' },
        { a: 'psicologia', l: 'Psicologia', n: 'Neurociência Aplicada ao Desenvolvimento' },
        { a: 'psicologia', l: 'Psicologia', n: 'Psicologia Organizacional e do Trabalho' },
        { a: 'psicologia', l: 'Psicologia', n: 'Psicopatologia e Saúde Mental' },
        { a: 'psicologia', l: 'Psicologia', n: 'Saúde Mental e Riscos Psicossociais no Trabalho' },
        { a: 'psicologia', l: 'Psicologia', n: 'Transtorno do Espectro Autista (TEA)' },
        { a: 'psicologia', l: 'Psicologia', n: 'Psicologia Clínica e Hospitalar' },
        { a: 'psicologia', l: 'Psicologia', n: 'Psicanálise Clínica' },
        { a: 'psicologia', l: 'Psicologia', n: 'Neuropsicologia' },
        { a: 'psicologia', l: 'Psicologia', n: 'Psicologia Jurídica e Forense' },
        { a: 'psicologia', l: 'Psicologia', n: 'Avaliação Psicológica e Psicodiagnóstico' },
        { a: 'tecnologia', l: 'TI & Eng.', n: 'Inteligência Artificial e Big Data' },
        { a: 'tecnologia', l: 'TI & Eng.', n: 'Segurança da Informação e Cibersegurança' },
        { a: 'tecnologia', l: 'TI & Eng.', n: 'Engenharia de Software' },
        { a: 'tecnologia', l: 'TI & Eng.', n: 'Arquitetura e Infraestrutura de TI' },
        { a: 'tecnologia', l: 'TI & Eng.', n: 'Gestão em Tecnologia da Informação' },
        { a: 'tecnologia', l: 'TI & Eng.', n: 'Engenharia de Segurança do Trabalho' },
        { a: 'tecnologia', l: 'TI & Eng.', n: 'Perícia e Auditoria Ambiental' },
        { a: 'tecnologia', l: 'TI & Eng.', n: 'Consultoria e Certificação Ambiental' },
        { a: 'tecnologia', l: 'TI & Eng.', n: 'Ciência de Dados e Analytics' },
        { a: 'tecnologia', l: 'TI & Eng.', n: 'Desenvolvimento Web Full Stack' },
        { a: 'tecnologia', l: 'TI & Eng.', n: 'Cloud Computing e DevOps' },
        { a: 'tecnologia', l: 'TI & Eng.', n: 'Gestão Ambiental e Desenvolvimento Sustentável' },
        { a: 'social', l: 'Serviço Social & Agro', n: 'Serviço Social e Políticas Públicas' },
        { a: 'social', l: 'Serviço Social & Agro', n: 'Gestão de Projetos Sociais' },
        { a: 'social', l: 'Serviço Social & Agro', n: 'Direitos Humanos e Serviço Social' },
        { a: 'social', l: 'Serviço Social & Agro', n: 'Serviço Social na Saúde e Previdência' },
        { a: 'social', l: 'Serviço Social & Agro', n: 'Gestão do Agronegócio' },
        { a: 'social', l: 'Serviço Social & Agro', n: 'Agronomia e Produção Sustentável' },
        { a: 'social', l: 'Serviço Social & Agro', n: 'Marketing e Meio Ambiente' },
        { a: 'social', l: 'Serviço Social & Agro', n: 'Gestão Ambiental e Agronegócio' },
        { a: 'social', l: 'Serviço Social & Agro', n: 'Perícia Social e Judicial' }
    ];
    const AREA_LABELS = {
        educacao: 'Educação & Pedagogia',
        saude: 'Saúde & Enfermagem',
        gestao: 'Gestão, Negócios & MBAs',
        direito: 'Direito & Legislação',
        psicologia: 'Psicologia & Comportamento',
        tecnologia: 'Tecnologia, Inovação & Engenharia',
        social: 'Serviço Social & Agronegócio'
    };
    const searchInput = document.getElementById('course-search');
    const filterTabs = document.querySelectorAll('.v2-tab');
    const areasGrid = document.getElementById('v2-areas-grid');
    const coursesGrid = document.getElementById('v2-courses-grid');
    const resultsBar = document.getElementById('v2-results-bar');
    const resultsCount = document.getElementById('v2-results-count');
    const resultsReset = document.getElementById('v2-results-reset');
    const emptyBox = document.getElementById('course-search-empty');
    const emptyTerm = document.getElementById('course-search-term');
    let activeArea = 'all';
    const normalizeTxt = s => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const POPUP_URL = '#elementor-action:action=popup:open&settings=eyJpZCI6IjM2NDEiLCJ0b2dnbGUiOmZhbHNlfQ==';
        const applyCourseFilter = () => {
        const rawQ = searchInput ? searchInput.value.trim() : '';
        const q = normalizeTxt(rawQ);
        const isFiltering = activeArea !== 'all' || q.length > 0;
        if (!isFiltering) {
            if (areasGrid) areasGrid.classList.remove('is-hidden');
            if (coursesGrid) { coursesGrid.classList.remove('show'); coursesGrid.textContent = ''; }
            if (resultsBar) resultsBar.classList.remove('show');
            if (emptyBox) emptyBox.classList.remove('show');
            return;
        }
        const matches = OFFICIAL_COURSES.filter(c => {
            const matchArea = activeArea === 'all' || c.a === activeArea;
            const matchQuery = !q || normalizeTxt(c.n + ' ' + c.l + ' ' + (AREA_LABELS[c.a] || '')).includes(q);
            return matchArea && matchQuery;
        });
        if (areasGrid) areasGrid.classList.add('is-hidden');
        if (matches.length > 0) {
            if (emptyBox) emptyBox.classList.remove('show');
            if (resultsBar) resultsBar.classList.add('show');
            if (resultsCount) {
                const areaTxt = activeArea !== 'all' ? (' em ' + AREA_LABELS[activeArea]) : '';
                const qTxt = rawQ ? (' para "' + rawQ + '"') : '';
                resultsCount.textContent = 'Exibindo ' + matches.length + ' cursos oficiais' + areaTxt + qTxt + ' (catálogo +1.000 cursos)';
            }
            if (coursesGrid) {
                coursesGrid.textContent = '';
                matches.forEach(c => {
                    const art = document.createElement('article');
                    art.className = 'v2-course-item';
                    const topDiv = document.createElement('div');
                    const meta = document.createElement('div');
                    meta.className = 'v2-course-meta';
                    const spArea = document.createElement('span');
                    spArea.className = 'v2-course-area';
                    spArea.textContent = c.l;
                    const spTag = document.createElement('span');
                    spTag.className = 'v2-course-tag';
                    spTag.textContent = '100% Online · Sem TCC';
                    meta.appendChild(spArea);
                    meta.appendChild(spTag);
                    const h4 = document.createElement('h4');
                    h4.style.marginTop = '10px';
                    h4.textContent = c.n;
                    topDiv.appendChild(meta);
                    topDiv.appendChild(h4);
                    const foot = document.createElement('div');
                    foot.className = 'v2-course-foot';
                    const mec = document.createElement('span');
                    mec.className = 'v2-course-mec';
                    mec.textContent = '★ MEC Nota 5 · 6 meses+';
                    const cta = document.createElement('a');
                    cta.href = POPUP_URL;
                    cta.className = 'v2-course-cta open-popup-trigger';
                    cta.textContent = 'Ver Bolsa →';
                    foot.appendChild(mec);
                    foot.appendChild(cta);
                    art.appendChild(topDiv);
                    art.appendChild(foot);
                    coursesGrid.appendChild(art);
                });
                coursesGrid.classList.add('show');
                coursesGrid.querySelectorAll('.open-popup-trigger').forEach(el => {
                    el.addEventListener('click', triggerPopup3641);
                });
            }
        } else {
            if (coursesGrid) { coursesGrid.classList.remove('show'); coursesGrid.textContent = ''; }
            if (resultsBar) resultsBar.classList.remove('show');
            if (emptyBox) {
                emptyBox.classList.add('show');
                if (emptyTerm) emptyTerm.textContent = rawQ || (AREA_LABELS[activeArea] || '');
            }
        }
    };

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('is-active'));
            tab.classList.add('is-active');
            activeArea = tab.dataset.filter || 'all';
            applyCourseFilter();
        });
    });
    if (resultsReset) {
        resultsReset.addEventListener('click', () => {
            activeArea = 'all';
            if (searchInput) searchInput.value = '';
            filterTabs.forEach(t => t.classList.toggle('is-active', t.dataset.filter === 'all'));
            applyCourseFilter();
        });
    }
    if (searchInput) searchInput.addEventListener('input', applyCourseFilter);
    const exitModal = document.getElementById('v2-exit-modal'); 
    const exitClose = document.getElementById('v2-exit-close');
    const exitCta = document.getElementById('v2-exit-cta');
    const closeExit = () => { if (exitModal) exitModal.classList.remove('show'); };
    if (exitClose) exitClose.addEventListener('click', closeExit);
    if (exitCta) exitCta.addEventListener('click', closeExit);
    if (exitModal) {
        exitModal.addEventListener('click', e => { if (e.target === exitModal) closeExit(); });
    }
    let exitArmed = false;
    setTimeout(() => { exitArmed = true; }, 8000);
    document.addEventListener('mouseout', e => {
        if (!exitArmed || e.clientY > 4 || e.relatedTarget || window.innerWidth < 960) return;
        try { if (sessionStorage.getItem('faveni_exit_shown')) return; } catch(err) {}
        exitArmed = false;
        try { sessionStorage.setItem('faveni_exit_shown', '1'); } catch(err) {}
        track('exit_intent_triggered');
        try {
            if (window.elementorProFrontend && elementorProFrontend.modules && elementorProFrontend.modules.popup) {
                elementorProFrontend.modules.popup.showPopup({ id: 3641 });
                return;
            }
        } catch(err) {}
        if (exitModal) { try { if (exitModal.parentNode !== document.body) document.body.appendChild(exitModal); } catch(e) {} exitModal.classList.add('show'); }
    });
    const REGION_DATA = {
        sudeste: {
            title: 'Região Sudeste',
            badge: 'Sede do Grupo Faveni',
            states: 'ES · MG · RJ · SP (100% dos municípios atendidos)',
            desc: 'Berço e sede do Grupo Educacional Faveni, com ampla rede de polos de apoio e ensino 100% online. Certificado aceito em concursos estaduais, municipais e progressões de carreira em todo o Sudeste.'
        },
        nordeste: {
            title: 'Região Nordeste',
            badge: 'Cobertura em Todos os 9 Estados',
            states: 'AL · BA · CE · MA · PB · PE · PI · RN · SE',
            desc: 'Milhares de profissionais formados nas capitais e no interior do Nordeste. Estude 100% online sem precisar se deslocar e conquiste seu certificado nota máxima no MEC a partir de 6 meses.'
        },
        sul: {
            title: 'Região Sul',
            badge: 'Presença nos 3 Estados',
            states: 'PR · RS · SC (Capitais e Interior)',
            desc: 'Atendimento completo em todo o Sul do país com plataforma digital 24h, suporte ágil e certificação reconhecida pelo MEC para provas de títulos, concursos e mercado corporativo.'
        },
        'centro-oeste': {
            title: 'Região Centro-Oeste',
            badge: 'Alta Procura para Concursos',
            states: 'DF · GO · MS · MT (Atendimento 100% Online)',
            desc: 'Escolha favorita de servidores e concurseiros do DF, Goiás e Mato Grosso. Pós-graduação sem TCC e com conclusão rápida para pontuar em editais federais, estaduais e municipais.'
        },
        norte: {
            title: 'Região Norte',
            badge: 'Presença nos 7 Estados',
            states: 'AC · AM · AP · PA · RO · RR · TO',
            desc: 'Chegamos a todos os municípios do Norte do Brasil com ensino 100% online pelo celular ou computador, levando a mesma qualidade nota máxima no MEC sem burocracia.'
        }
    };
    const brRegions = document.querySelectorAll('.br-region');
    const brTabs = document.querySelectorAll('.v2-rtab');
    const regTitle = document.getElementById('reg-title');
    const regBadge = document.getElementById('reg-badge');
    const regStates = document.getElementById('reg-states');
    const regDesc = document.getElementById('reg-desc');
    const selectRegion = (key) => {
        const d = REGION_DATA[key];
        if (!d) return;
        brRegions.forEach(r => r.classList.toggle('is-active', r.dataset.region === key));
        brTabs.forEach(t => t.classList.toggle('is-active', t.dataset.region === key));
        if (regTitle) regTitle.textContent = d.title;
        if (regBadge) regBadge.textContent = d.badge;
        if (regStates) regStates.textContent = d.states;
        if (regDesc) regDesc.textContent = d.desc;
    };
    brRegions.forEach(r => {
        r.addEventListener('click', () => selectRegion(r.dataset.region));
        r.addEventListener('mouseenter', () => selectRegion(r.dataset.region));
    });
    brTabs.forEach(t => {
        t.addEventListener('click', () => selectRegion(t.dataset.region));
    });
}; if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', __initFaveniLP); } else { __initFaveniLP(); }
(function() {
    function triggerPopup3641(e) {
        if (e && e.preventDefault) e.preventDefault();
        try {
            if (window.elementorProFrontend && elementorProFrontend.modules && elementorProFrontend.modules.popup) {
                elementorProFrontend.modules.popup.showPopup({ id: 3641 });
                return;
            }
        } catch (err) {}
        window.location.href = '#elementor-action:action=popup:open&settings=eyJpZCI6IjM2NDEiLCJ0b2dnbGUiOmZhbHNlfQ==';
    }
    (function(fn){ if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); })(function() {
        document.querySelectorAll('.open-popup-trigger, a[href*="popup:open"]').forEach(function(el) {
            el.addEventListener('click', triggerPopup3641);
        });
    });
})();
})();