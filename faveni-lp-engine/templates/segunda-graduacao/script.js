/* ============================================================
   CONFIGURAÇÃO — preencha antes de publicar
   ============================================================ */
const CONFIG = {
    WHATSAPP_NUMBER: '',
    N8N_WEBHOOK_URL: '',
    GA4_MEASUREMENT_ID: ''
};

document.addEventListener('DOMContentLoaded', () => {
    /* ========================================================
       Trigger do Popup 3597 do Elementor
       ======================================================== */
    const POPUP_HASH = '#elementor-action:action=popup:open&settings=eyJpZCI6IjM1OTciLCJ0b2dnbGUiOmZhbHNlfQ==';

    function triggerPopup3597(e) {
        if (e && e.preventDefault) e.preventDefault();

        const course = e?.currentTarget?.getAttribute('data-course');
        if (course) {
            try { sessionStorage.setItem('faveni_selected_course', course); } catch(err) {}
        }

        // 1. Método nativo Elementor Pro Frontend JS
        if (window.elementorProFrontend && window.elementorProFrontend.modules && window.elementorProFrontend.modules.popup) {
            try {
                window.elementorProFrontend.modules.popup.showPopup({ id: 3597 });
                return;
            } catch (err) {
                console.warn('Erro ao chamar showPopup:', err);
            }
        }

        // 2. Método jQuery do Elementor
        if (window.jQuery) {
            try {
                window.jQuery(document).trigger('elementor/popup/show', [{ id: 3597 }]);
            } catch (err) {}
        }

        // 3. Fallback via URL dinâmica do Elementor Pro
        if (window.location.hash !== POPUP_HASH) {
            window.location.href = POPUP_HASH;
        } else {
            window.location.hash = '';
            setTimeout(() => { window.location.href = POPUP_HASH; }, 20);
        }
    }

    document.querySelectorAll('.open-popup-trigger, a[href*="popup:open"], .wpp, #wpp-btn, .course-btn, .sticky-cta-btn, .nav-cta').forEach(el => {
        el.addEventListener('click', triggerPopup3597);
    });

    /* ========================================================
       Vídeo no Hero (YouTube Embed sob demanda)
       ======================================================== */
    document.querySelectorAll('.video-frame[data-youtube]').forEach(frame => {
        const id = frame.dataset.youtube;
        const btn = frame.querySelector('.play-btn');
        const play = () => {
            const ifr = document.createElement('iframe');
            ifr.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1&modestbranding=1';
            ifr.title = 'Vídeo Institucional Faveni';
            ifr.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
            ifr.allowFullscreen = true;
            frame.innerHTML = '';
            frame.appendChild(ifr);
        };
        if (btn) btn.addEventListener('click', play);
        frame.addEventListener('click', play);
    });

    /* ========================================================
       FAQ Accordion (Reset completo)
       ======================================================== */
    document.querySelectorAll('.faq-item').forEach(item => {
        const btn = item.querySelector('.faq-q');
        if (btn) {
            btn.addEventListener('click', () => {
                const wasActive = item.classList.contains('active');
                document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
                if (!wasActive) item.classList.add('active');
            });
        }
    });
    /* ========================================================
       Depoimentos em vídeo (MP4 nativo Faveni — capa lazy após scroll)
       Zero download no load inicial (PageSpeed); exibe a foto real
       do aluno assim que o visitante rola até a seção.
       ======================================================== */
    const depoMedias = Array.from(document.querySelectorAll('[data-video]'));
    const mountPosterVideo = (media, autoplay) => {
        const src = (media.dataset.video || '').trim();
        if (!/^https?:\/\/\S+\.mp4(\?\S*)?$/i.test(src)) return null;
        let v = media.querySelector('video');
        if (!v) {
            v = document.createElement('video');
            v.preload = autoplay ? 'auto' : 'metadata';
            v.muted = !autoplay;
            v.playsInline = true;
            v.setAttribute('playsinline', '');
            v.setAttribute('webkit-playsinline', '');
            v.src = autoplay ? src : (src + '#t=0.5');
            if (!autoplay) {
                v.addEventListener('loadedmetadata', () => {
                    if (v.currentTime === 0 && !media.classList.contains('playing')) {
                        try { v.currentTime = 0.5; } catch (err) {}
                    }
                }, { once: true });
            }
            media.prepend(v);
        }
        return v;
    };

    depoMedias.forEach(media => {
        const src = (media.dataset.video || '').trim();
        if (!/^https?:\/\/\S+\.mp4(\?\S*)?$/i.test(src)) return;

        media.addEventListener('click', () => {
            if (media.classList.contains('playing')) return;
            media.classList.add('playing');
            const v = mountPosterVideo(media, true);
            if (!v) return;
            v.muted = false;
            v.controls = true;
            if (v.currentTime > 0 && v.currentTime <= 1) {
                try { v.currentTime = 0; } catch (err) {}
            }
            const p = v.play();
            if (p && p.catch) p.catch(() => {});
            if (typeof track === 'function') track('video_play', { tipo: 'depoimento' });
        });
    });

    let depoInit = false;
    const initDepoPosters = () => {
        if (depoInit || !depoMedias.length) return;
        depoInit = true;
        if ('IntersectionObserver' in window) {
            const vObs = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        mountPosterVideo(entry.target, false);
                        vObs.unobserve(entry.target);
                    }
                });
            }, { rootMargin: '400px 0px' });
            depoMedias.forEach(m => vObs.observe(m));
        } else {
            depoMedias.forEach(m => mountPosterVideo(m, false));
        }
    };
    if (window.scrollY > 40) {
        initDepoPosters();
    } else {
        window.addEventListener('scroll', initDepoPosters, { once: true, passive: true });
        window.addEventListener('pointerdown', initDepoPosters, { once: true, passive: true });
    }

/* ========================================================
       Carrossel de Depoimentos
       ======================================================== */
    document.querySelectorAll('[data-carousel]').forEach(car => {
        const track = car.querySelector('.carousel-track');
        const prev = car.querySelector('.carousel-prev');
        const next = car.querySelector('.carousel-next');
        if (!track || !prev || !next) return;

        const scrollAmount = 340;
        prev.addEventListener('click', () => {
            track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });
        next.addEventListener('click', () => {
            track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });
    });

    /* ========================================================
       Navbar Scroll Effect & Sticky CTA Trigger
       ======================================================== */
    const nav = document.getElementById('navbar') || document.querySelector('.nav');
    const stickyCta = document.getElementById('sticky-cta');
    const hero = document.getElementById('inicio');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            if (nav) nav.classList.add('scrolled');
        } else {
            if (nav) nav.classList.remove('scrolled');
        }

        if (hero && stickyCta) {
            const heroBottom = hero.getBoundingClientRect().bottom;
            if (heroBottom < 0) {
                stickyCta.classList.add('visible');
                document.body.classList.add('has-sticky-cta');
            } else {
                stickyCta.classList.remove('visible');
                document.body.classList.remove('has-sticky-cta');
            }
        }
    });


    // Fechar topbar
    const topbarClose = document.querySelector('.topbar-close');
    const topbar = document.querySelector('.topbar');
    if (topbarClose && topbar) {
        topbarClose.addEventListener('click', () => {
            topbar.style.display = 'none';
        });
    }
});