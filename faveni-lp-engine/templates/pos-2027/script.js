(function(){
  'use strict';

  var CONFIG = {
    POPUP_ID: 3641,
    ORIGEM: 'lp-pos-2027',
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

  /* 3. Palavra dinâmica verde no H1 (sempre em 2 linhas, com concordância) */
  (function initKeywordRotate(){
    var el = document.getElementById('kwRotate');
    var art = document.getElementById('kwArt');
    if (!el) return;
    var items = [
      { a: 'sua', w: 'Pós em 2027' },
      { a: 'sua', w: 'Especialização' },
      { a: 'seu', w: 'MBA Online' },
      { a: 'sua', w: 'Pós-Graduação' }
    ];
    var idx = 0;
    setInterval(function(){
      el.classList.add('is-swap');
      setTimeout(function(){
        idx = (idx + 1) % items.length;
        if (art) art.textContent = items[idx].a;
        el.textContent = items[idx].w;
        el.classList.remove('is-swap');
      }, 280);
    }, 3200);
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

  /* 5. Popup Elementor Pro #3641 */
  function openPopup(source, courseName){
    try {
      if (courseName) sessionStorage.setItem('faveni_curso_interesse', courseName);
      if (window.dataLayer) {
        window.dataLayer.push({
          event: 'lp_cta_click',
          origem: CONFIG.ORIGEM,
          cta_source: source || 'unknown',
          curso: courseName || ''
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
    var handled = openPopup(trigger.getAttribute('data-cta'), trigger.getAttribute('data-course'));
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
      'title="Vídeo Pós-Graduação Faveni 2027" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
  }
  if (shortPoster) shortPoster.addEventListener('click', playHeroShort);

  /* 7. Slider interativo de conclusão */
  var paceRange = document.getElementById('paceRange');
  var sliderMonths = document.getElementById('sliderMonths');
  var sliderHours = document.getElementById('sliderHours');
  var sliderNote = document.getElementById('sliderNote');
  var PACE_MAP = {
    '6': { m: '6 meses', h: '~5h / semana', n: 'Foco acelerado para 2027' },
    '9': { m: '9 meses', h: '~3h / semana', n: 'Ritmo equilibrado para quem trabalha' },
    '12': { m: '12 meses', h: '~2h / semana', n: 'Estudo leve aos fins de semana' }
  };
  if (paceRange) {
    paceRange.addEventListener('input', function(){
      var d = PACE_MAP[paceRange.value] || PACE_MAP['6'];
      sliderMonths.textContent = d.m;
      sliderHours.textContent = d.h;
      sliderNote.textContent = d.n;
    });
  }

  /* 8. Catálogo de Cursos com busca instantânea */
  var COURSES = [
    { area:'educacao', label:'Educação', title:'Neuropsicopedagogia Institucional e Clínica', hours:'600h' },
    { area:'educacao', label:'Educação', title:'Educação Especial e Inclusiva', hours:'420h' },
    { area:'educacao', label:'Educação', title:'Alfabetização e Letramento', hours:'420h' },
    { area:'educacao', label:'Educação', title:'Atendimento Educacional Especializado (AEE)', hours:'420h' },
    { area:'educacao', label:'Educação', title:'Psicopedagogia Institucional e Clínica', hours:'600h' },
    { area:'educacao', label:'Educação', title:'Gestão Escolar: Orientação e Supervisão', hours:'420h' },

    { area:'saude', label:'Saúde', title:'Enfermagem em UTI Adulto e Neonatal', hours:'420h' },
    { area:'saude', label:'Saúde', title:'Saúde Pública com Ênfase em PSF', hours:'420h' },
    { area:'saude', label:'Saúde', title:'Auditoria em Serviços de Saúde', hours:'420h' },
    { area:'saude', label:'Saúde', title:'Nutrição Clínica e Esportiva', hours:'420h' },
    { area:'saude', label:'Saúde', title:'Urgência e Emergência em Enfermagem', hours:'420h' },
    { area:'saude', label:'Saúde', title:'Farmácia Clínica e Atenção Farmacêutica', hours:'420h' },

    { area:'gestao', label:'Gestão & MBA', title:'MBA em Gestão de Projetos', hours:'420h' },
    { area:'gestao', label:'Gestão & MBA', title:'MBA em Gestão Estratégica de Pessoas', hours:'420h' },
    { area:'gestao', label:'Gestão & MBA', title:'MBA em Gestão Financeira e Controladoria', hours:'420h' },
    { area:'gestao', label:'Gestão & MBA', title:'MBA em Marketing Digital e Vendas', hours:'420h' },
    { area:'gestao', label:'Gestão & MBA', title:'Gestão Pública e Licitações', hours:'420h' },
    { area:'gestao', label:'Gestão & MBA', title:'MBA em Liderança e Coaching', hours:'420h' },

    { area:'direito', label:'Direito', title:'Direito Previdenciário', hours:'420h' },
    { area:'direito', label:'Direito', title:'Direito Civil e Processo Civil', hours:'420h' },
    { area:'direito', label:'Direito', title:'Direito do Trabalho e Processo do Trabalho', hours:'420h' },
    { area:'direito', label:'Direito', title:'Direito Penal e Processo Penal', hours:'420h' },
    { area:'direito', label:'Direito', title:'Direito Administrativo e Gestão Pública', hours:'420h' },
    { area:'direito', label:'Direito', title:'Direito Digital e LGPD', hours:'420h' },

    { area:'psicologia', label:'Psicologia', title:'Terapia Cognitivo-Comportamental (TCC)', hours:'420h' },
    { area:'psicologia', label:'Psicologia', title:'Análise do Comportamento Aplicada (ABA)', hours:'420h' },
    { area:'psicologia', label:'Psicologia', title:'Neuropsicologia Clínica', hours:'420h' },
    { area:'psicologia', label:'Psicologia', title:'Psicologia Organizacional e do Trabalho', hours:'420h' },
    { area:'psicologia', label:'Psicologia', title:'Psicologia Hospitalar e da Saúde', hours:'420h' },
    { area:'psicologia', label:'Psicologia', title:'Saúde Mental e Atenção Psicossocial', hours:'420h' },

    { area:'tecnologia', label:'Tecnologia', title:'Inteligência Artificial e Ciência de Dados', hours:'420h' },
    { area:'tecnologia', label:'Tecnologia', title:'Engenharia de Software', hours:'420h' },
    { area:'tecnologia', label:'Tecnologia', title:'Segurança da Informação e Cibersegurança', hours:'420h' },
    { area:'tecnologia', label:'Tecnologia', title:'Banco de Dados e Business Intelligence', hours:'420h' },
    { area:'tecnologia', label:'Tecnologia', title:'Desenvolvimento Web Full Stack', hours:'420h' },
    { area:'tecnologia', label:'Tecnologia', title:'Gestão de TI e Governança Digital', hours:'420h' }
  ];

  var activeArea = 'educacao';
  var panel = document.getElementById('coursesPanel');
  var tabs = document.querySelectorAll('.tab-btn');
  var searchInput = document.getElementById('courseSearchInput');
  var popupHref = '#elementor-action%3Aaction%3Dpopup%3Aopen%26settings%3DeyJpZCI6IjM2NDEiLCJ0b2dnbGUiOmZhbHNlfQ%3D%3D';

  function norm(s){
    return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function renderCourses(){
    var q = norm(searchInput ? searchInput.value.trim() : '');
    var list = COURSES.filter(function(c){
      return q ? norm(c.title + ' ' + c.label).indexOf(q) !== -1 : c.area === activeArea;
    });
    panel.innerHTML = '';
    if (!list.length) {
      panel.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:30px;color:var(--muted)">Nenhum curso encontrado na amostra — clique em <strong>Ver catálogo completo</strong> abaixo.</div>';
      return;
    }
    list.forEach(function(item){
      var a = document.createElement('a');
      a.href = popupHref;
      a.className = 'course-card open-popup-trigger';
      a.setAttribute('data-cta', 'course-card');
      a.setAttribute('data-course', item.title);
      a.innerHTML =
        '<div>' +
          '<span class="course-tag">' + item.label + '</span>' +
          '<h3>' + item.title + '</h3>' +
          '<div class="course-meta">' + item.hours + ' · 100% Online · Sem TCC</div>' +
        '</div>' +
        '<div class="course-go"><span>Consultar grade curricular</span><span aria-hidden="true">→</span></div>';
      panel.appendChild(a);
    });
  }

  tabs.forEach(function(tab){
    tab.addEventListener('click', function(){
      tabs.forEach(function(t){ t.setAttribute('aria-selected', 'false'); });
      tab.setAttribute('aria-selected', 'true');
      activeArea = tab.getAttribute('data-area');
      if (searchInput) searchInput.value = '';
      renderCourses();
    });
  });
  if (searchInput) searchInput.addEventListener('input', renderCourses);
  renderCourses();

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