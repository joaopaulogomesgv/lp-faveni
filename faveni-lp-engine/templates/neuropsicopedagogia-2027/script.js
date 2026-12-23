(function(){
  'use strict';

  var CONFIG = {
    POPUP_ID: 3525,
    ORIGEM: 'lp-neuropsicopedagogia-2027',
    SHORT_ID: 'BwfHfqUc8oY'
  };

  /* 1. Toggle Light / Dark Mode */
  var root = document.documentElement;
  var themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function(){
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
    });
  }

  /* 2. Onda 3D de Partículas no Hero (move SOMENTE ao passar o mouse) */
  (function initWave(){
    var canvas = document.getElementById('waveCanvas');
    var heroEl = document.querySelector('.hero');
    if (!canvas || !canvas.getContext || !heroEl) return;
    var ctx = canvas.getContext('2d');
    var w = 0, h = 0;
    var targetPhase = 0, currentPhase = 0;
    var targetMx = -9999, targetMy = -9999;
    var curMx = -9999, curMy = -9999;
    var targetInfluence = 0, curInfluence = 0;
    var rafId = null;

    function resize(){
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.offsetWidth || window.innerWidth;
      h = canvas.offsetHeight || 740;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderFrame();
    }

    function renderFrame(){
      ctx.clearRect(0, 0, w, h);
      var isDark = root.getAttribute('data-theme') === 'dark';
      var cols = w < 768 ? 44 : 88;
      var rows = 24;
      var xStep = w / (cols - 1);

      for (var r = 0; r < rows; r++) {
        var depth = r / (rows - 1);
        for (var c = 0; c < cols; c++) {
          var nx = c / (cols - 1);
          var x = c * xStep;
          var baseWave1 = Math.sin(nx * 5.0 + currentPhase + r * 0.24) * 34;
          var baseWave2 = Math.cos(nx * 2.6 - currentPhase * 0.7 + r * 0.16) * 26;
          var y = (h * 0.54) + (r - rows * 0.5) * 18 + baseWave1 + baseWave2;

          var mouseLift = 0;
          if (curInfluence > 0.01) {
            var dx = x - curMx;
            var dy = y - curMy;
            var dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 240) {
              var force = (1 - dist / 240);
              mouseLift = -force * force * 38 * curInfluence;
            }
          }
          y += mouseLift;

          var crest = (baseWave1 + baseWave2 - mouseLift + 60) / 130;
          var alpha = Math.max(0.06, Math.min(0.68, (0.14 + crest * 0.45) * (1 - Math.abs(nx - 0.5) * 0.5)));
          var radius = 1.05 + depth * 0.95 + (mouseLift < -2 ? Math.min(0.9, -mouseLift * 0.03) : 0);

          if (isDark) {
            ctx.fillStyle = crest > 0.52
              ? 'rgba(52, 217, 115, ' + (alpha * 0.92) + ')'
              : 'rgba(210, 235, 220, ' + (alpha * 0.44) + ')';
          } else {
            ctx.fillStyle = crest > 0.50
              ? 'rgba(22, 163, 74, ' + (alpha * 0.85) + ')'
              : 'rgba(15, 53, 33, ' + (alpha * 0.34) + ')';
          }

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function tick(){
      currentPhase += (targetPhase - currentPhase) * 0.08;
      curMx += (targetMx - curMx) * 0.12;
      curMy += (targetMy - curMy) * 0.12;
      curInfluence += (targetInfluence - curInfluence) * 0.1;

      renderFrame();

      var moving =
        Math.abs(targetPhase - currentPhase) > 0.001 ||
        Math.abs(targetInfluence - curInfluence) > 0.005 ||
        (curInfluence > 0.01 && (Math.abs(targetMx - curMx) > 0.5 || Math.abs(targetMy - curMy) > 0.5));

      if (moving) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function kick(){
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    heroEl.addEventListener('mousemove', function(ev){
      var rect = canvas.getBoundingClientRect();
      targetMx = ev.clientX - rect.left;
      targetMy = ev.clientY - rect.top;
      targetPhase = (targetMx / (w || 1) - 0.5) * 1.6;
      targetInfluence = 1;
      if (curMx < -5000) { curMx = targetMx; curMy = targetMy; }
      kick();
    }, { passive: true });

    heroEl.addEventListener('mouseleave', function(){
      targetInfluence = 0;
      kick();
    });

    if (themeToggle) {
      themeToggle.addEventListener('click', function(){
        setTimeout(renderFrame, 20);
      });
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
  })();

  /* 3. Palavra dinâmica verde no H1 (sempre em 2 linhas) */
  (function initKeywordRotate(){
    var el = document.getElementById('kwRotate');
    if (!el) return;
    var words = ['Neuropsicopedagogia', 'Institucional e Clínica', 'TDAH, Dislexia e Autismo'];
    var idx = 0;
    setInterval(function(){
      el.classList.add('is-swap');
      setTimeout(function(){
        idx = (idx + 1) % words.length;
        el.textContent = words[idx];
        el.classList.remove('is-swap');
      }, 280);
    }, 3400);
  })();

  /* 4. Captura de UTMs e click IDs */
  (function captureParams(){
    try {
      var params = new URLSearchParams(window.location.search);
      ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','gclid','fbclid'].forEach(function(k){
        var v = params.get(k);
        if (v) sessionStorage.setItem('faveni_' + k, v);
      });
    } catch(e){}
  })();

  /* 5. Popup Elementor Pro #3525 */
  function openPopup(source){
    try {
      sessionStorage.setItem('faveni_curso_interesse', 'Neuropsicopedagogia Institucional e Clínica (750h)');
      if (window.dataLayer) {
        window.dataLayer.push({
          event: 'lp_cta_click',
          origem: CONFIG.ORIGEM,
          cta_source: source || 'unknown',
          curso: 'Neuropsicopedagogia Institucional e Clínica'
        });
      }
    } catch(e){}

    if (window.elementorProFrontend &&
        window.elementorProFrontend.modules &&
        window.elementorProFrontend.modules.popup) {
      window.elementorProFrontend.modules.popup.showPopup({ id: CONFIG.POPUP_ID });
      return true;
    }
    return false;
  }

  document.addEventListener('click', function(ev){
    var trigger = ev.target.closest('.open-popup-trigger');
    if (!trigger) return;
    var handled = openPopup(trigger.getAttribute('data-cta'));
    if (handled) ev.preventDefault();
  });

  /* 6. Vídeo Hero (BwfHfqUc8oY) */
  var shortScreen = document.getElementById('heroShortScreen');
  var shortPoster = document.getElementById('heroShortPoster');
  function playHeroShort(){
    if (!shortScreen) return;
    if (window.location.protocol === 'file:') {
      window.open('https://www.youtube.com/watch?v=' + CONFIG.SHORT_ID, '_blank', 'noopener');
      return;
    }
    shortScreen.innerHTML =
      '<iframe src="https://www.youtube.com/embed/' + CONFIG.SHORT_ID + '?autoplay=1&rel=0&modestbranding=1&playsinline=1" ' +
      'title="Vídeo Pós-Graduação Neuropsicopedagogia Faveni 2027" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
  }
  if (shortPoster) shortPoster.addEventListener('click', playHeroShort);

  /* 7. Slider interativo de conclusão (750h) */
  var paceRange = document.getElementById('paceRange');
  var sliderMonths = document.getElementById('sliderMonths');
  var sliderHours = document.getElementById('sliderHours');
  var sliderNote = document.getElementById('sliderNote');
  var PACE_MAP = {
    '6': { m: '6 meses', h: '~6h / semana', n: 'Foco acelerado para concursos ainda em 2027' },
    '9': { m: '9 meses', h: '~4h / semana', n: 'Ritmo equilibrado para quem trabalha' },
    '12': { m: '12 meses', h: '~3h / semana', n: 'Estudo leve aos fins de semana' }
  };
  if (paceRange) {
    paceRange.addEventListener('input', function(){
      var d = PACE_MAP[paceRange.value] || PACE_MAP['6'];
      sliderMonths.textContent = d.m;
      sliderHours.textContent = d.h;
      sliderNote.textContent = d.n;
    });
  }

  /* 8. Filtro instantâneo na Grade Curricular (15 disciplinas · 750h) */
  var discInput = document.getElementById('disciplineSearch');
  var discRows = document.querySelectorAll('#curriculumList .curr-row');
  function norm(s){
    return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  if (discInput && discRows.length) {
    discInput.addEventListener('input', function(){
      var q = norm(discInput.value.trim());
      discRows.forEach(function(row){
        row.style.display = (!q || norm(row.textContent).indexOf(q) !== -1) ? '' : 'none';
      });
    });
  }

  /* 9. Depoimentos MP4 Lazy Poster + Play Inline */
  var videoFrames = document.querySelectorAll('.video-frame[data-video-src]');
  function loadPoster(frame){
    if (frame.getAttribute('data-loaded') === '1') return;
    var v = frame.querySelector('video');
    var src = frame.getAttribute('data-video-src');
    if (!v || !src) return;
    frame.setAttribute('data-loaded', '1');
    v.preload = 'metadata';
    v.src = src + '#t=0.5';
  }
  if ('IntersectionObserver' in window) {
    var vObs = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting) {
          loadPoster(e.target);
          vObs.unobserve(e.target);
        }
      });
    }, { rootMargin: '200px 0px' });
    videoFrames.forEach(function(f){ vObs.observe(f); });
  } else {
    videoFrames.forEach(loadPoster);
  }
  videoFrames.forEach(function(frame){
    var v = frame.querySelector('video');
    if (!v) return;
    function startVideo(){
      if (frame.classList.contains('is-playing')) return;
      videoFrames.forEach(function(other){
        if (other !== frame) {
          var ov = other.querySelector('video');
          if (ov && !ov.paused) ov.pause();
          other.classList.remove('is-playing');
        }
      });
      var src = frame.getAttribute('data-video-src');
      if (!v.src || v.src.indexOf('#t=0.5') !== -1) v.src = src;
      v.muted = false;
      v.controls = true;
      frame.classList.add('is-playing');
      var p = v.play();
      if (p && p.catch) p.catch(function(){});
    }
    frame.addEventListener('click', startVideo);
    var card = frame.closest('.video-card');
    var watchBtn = card ? card.querySelector('.dep-watch') : null;
    if (watchBtn) watchBtn.addEventListener('click', startVideo);
    v.addEventListener('ended', function(){
      frame.classList.remove('is-playing');
      v.controls = false;
    });
  });

  /* 10. Acordeão FAQ */
  document.querySelectorAll('.faq-q').forEach(function(btn){
    btn.addEventListener('click', function(){
      var item = btn.closest('.faq-item');
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function(el){
        el.classList.remove('open');
        var b = el.querySelector('.faq-q');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* 11. Barra fixa mobile */
  var mobileBar = document.getElementById('mobileBar');
  var heroEl = document.querySelector('.hero');
  if (mobileBar && heroEl && 'IntersectionObserver' in window) {
    var mObs = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (!e.isIntersecting) mobileBar.classList.add('is-visible');
        else mobileBar.classList.remove('is-visible');
      });
    }, { threshold: 0.1 });
    mObs.observe(heroEl);
  }
})();
