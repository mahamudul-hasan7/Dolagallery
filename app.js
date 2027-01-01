/* =========================================================
   DOLA — Golden Cinema Gallery
   Interactive Engine: Preloader, Dust Canvas, Dual Cinema
   Reels, Curated Gallery, 3D Swipe Deck, Zoom Lightbox,
   and Ambient Web Audio Pad
   ========================================================= */

(() => {
  'use strict';

  const PHOTOS = [
    {
      id: 'dola-01',
      num: '01',
      scene: 'SCENE I',
      src: 'assets/images/dola-01-golden-veil.jpg',
      width: 1638,
      height: 2047,
      orientation: 'portrait',
      category: 'closeup',
      categoryLabel: 'Close-up',
      title: 'Golden Veil',
      bn: 'সোনালি ঘোমটা',
      alt: 'DOLA looking toward the camera under a glowing yellow and ivory Jamdani saree veil',
      note: 'Direct gaze framed beneath a glowing yellow and ivory Jamdani veil, holding the woven border.',
      focal: '50% 34%',
      kb: { s1: 1.0, s2: 1.11, x1: '0%', y1: '1%', x2: '0%', y2: '-2%' }
    },
    {
      id: 'dola-02',
      num: '02',
      scene: 'SCENE II',
      src: 'assets/images/dola-02-soft-reverie.jpg',
      width: 1638,
      height: 2047,
      orientation: 'portrait',
      category: 'closeup',
      categoryLabel: 'Close-up',
      title: 'Soft Reverie',
      bn: 'নীরব মায়া',
      alt: 'DOLA veiled portrait looking gently downward with warm sunlit highlights on a Jamdani saree',
      note: 'Quiet eyes-down expression catching golden warmth along the sheer ivory and marigold weave.',
      focal: '44% 35%',
      kb: { s1: 1.09, s2: 1.01, x1: '1.5%', y1: '-1.5%', x2: '-1%', y2: '1%' }
    },
    {
      id: 'dola-03',
      num: '03',
      scene: 'SCENE III',
      src: 'assets/images/dola-03-quiet-grace.jpg',
      width: 1536,
      height: 2048,
      orientation: 'portrait',
      category: 'portrait',
      categoryLabel: 'Portrait',
      title: 'Quiet Grace',
      bn: 'শান্ত লাবণ্য',
      alt: 'Three-quarter standing portrait of DOLA wearing a yellow and white Jamdani saree',
      note: 'A calm full drape study showcasing the delicate geometric Jamdani pattern and timeless poise.',
      focal: '52% 24%',
      kb: { s1: 1.0, s2: 1.1, x1: '-1%', y1: '2%', x2: '1%', y2: '-2%' }
    },
    {
      id: 'dola-04',
      num: '04',
      scene: 'SCENE IV',
      src: 'assets/images/dola-04-still-glow.jpg',
      width: 2048,
      height: 1536,
      orientation: 'landscape',
      category: 'closeup',
      categoryLabel: 'Close-up',
      title: 'Still Glow',
      bn: 'স্নিগ্ধ আলো',
      alt: 'Intimate horizontal close-up of DOLA tucking her dark hair behind her ear',
      note: 'An unhurried close-up gesture with soft natural light gliding over dark waves and marigold silk.',
      focal: '64% 34%',
      kb: { s1: 1.03, s2: 1.12, x1: '-1.5%', y1: '0%', x2: '1.8%', y2: '-1.2%' }
    },
    {
      id: 'dola-05',
      num: '05',
      scene: 'SCENE V',
      src: 'assets/images/dola-05-warm-horizon.jpg',
      width: 2048,
      height: 1536,
      orientation: 'landscape',
      category: 'closeup',
      categoryLabel: 'Close-up',
      title: 'Warm Horizon',
      bn: 'উষ্ণ হাসি',
      alt: 'Warm horizontal portrait of DOLA smiling gently in a bright yellow Jamdani saree',
      note: 'Radiant warmth and flowing hair framed wide across golden pleats and crisp evening contrast.',
      focal: '58% 30%',
      kb: { s1: 1.1, s2: 1.01, x1: '1.5%', y1: '-1%', x2: '-1%', y2: '1%' }
    },
    {
      id: 'dola-06',
      num: '06',
      scene: 'SCENE VI',
      src: 'assets/images/dola-06-mirror-study.jpg',
      width: 1536,
      height: 2048,
      orientation: 'portrait',
      category: 'portrait',
      categoryLabel: 'Portrait',
      title: 'Mirror Study',
      bn: 'দর্পণ ছায়া',
      alt: 'Candid mirror selfie portrait of DOLA in a yellow and ivory Jamdani saree',
      note: 'A candid mirror frame catching a soft smile, shimmering bangle, and layered yellow folds.',
      focal: '56% 24%',
      kb: { s1: 1.02, s2: 1.11, x1: '0%', y1: '1.8%', x2: '-1%', y2: '-1.5%' }
    },
    {
      id: 'dola-07',
      num: '07',
      scene: 'FINALE',
      src: 'assets/images/dola-07-colors-together.jpg',
      width: 2048,
      height: 1536,
      orientation: 'landscape',
      category: 'group',
      categoryLabel: 'Group',
      title: 'Colors Together',
      bn: 'রঙিন মুহূর্ত',
      alt: 'Group photograph featuring four women in bright yellow, orange, crimson red, and royal blue sarees',
      note: 'A vibrant closing ensemble where marigold gold meets sunset orange, crimson, and royal blue.',
      focal: '48% 32%',
      isGroup: true,
      kb: { s1: 1.0, s2: 1.06, x1: '0%', y1: '0%', x2: '0%', y2: '-1%' }
    }
  ];

  const STORAGE_KEYS = {
    theme: 'dola_theme_v1',
    favs: 'dola_favs_v1',
    particles: 'dola_particles_v1'
  };

  const SPEED_PRESETS = [
    { label: 'Normal', ms: 5200 },
    { label: 'Slow', ms: 7200 },
    { label: 'Swift', ms: 3400 }
  ];

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchPointer = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  // State
  const state = {
    filter: 'all',
    view: 'editorial',
    favs: loadFavs(),
    particlesOn: loadParticles(),
    lightboxIdx: 0,
    lbScale: 1,
    lbTx: 0,
    lbTy: 0,
    deckOrder: PHOTOS.map((_, i) => i),
    toastTimer: null
  };

  function loadFavs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.favs);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  }

  function saveFavs() {
    try {
      localStorage.setItem(STORAGE_KEYS.favs, JSON.stringify([...state.favs]));
    } catch {
      // ignore storage errors
    }
  }

  function loadParticles() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.particles);
      return raw === null ? !prefersReducedMotion : raw === '1';
    } catch {
      return !prefersReducedMotion;
    }
  }

  function showToast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => el.classList.remove('is-show'), 2200);
  }

  function lockBodyScroll(lock) {
    document.body.classList.toggle('modal-open', lock);
    if (lock) {
      $('#customCursor')?.classList.remove('is-labeled');
    }
  }

  /* =========================================================
     BANGLA ROMANTIC MUSIC PLAYER
     Mode 1: Official YouTube Vocal Songs (Gaanchill / Live Tech / SVF)
     Mode 2: Offline Rabindra Sangeet Piano MP3s (CC BY 4.0)
     ========================================================= */

  const YT_TRACKS = [
    {
      id: 'RWnFowWtT78',
      bn: 'ঝুম — Minar Rahman',
      en: 'Gaanchill Music · Official YouTube'
    },
    {
      id: 'nAnHcdOLQ_8',
      bn: 'চলো নিরালায় — Poran',
      en: 'Ayon & Atiya · Live Tech Official'
    },
    {
      id: 'f6-FZFqmZgI',
      bn: 'ভালবাসার মরশুম — Arijit Singh',
      en: 'X=Prem · SVF Official YouTube'
    }
  ];

  const BANGLA_TRACKS = [
    {
      bn: 'আমারও পরাণ যাহা চায়',
      en: 'Amaro Porano Jaha Chay · Piano',
      src: 'assets/audio/amaro-porano-jaha-chay.mp3'
    },
    {
      bn: 'ফুলে ফুলে ঢলে ঢলে',
      en: 'Phule Phule Dhole Dhole · Piano',
      src: 'assets/audio/phule-phule-dhole-dhole.mp3'
    },
    {
      bn: 'প্রাণ চায় চক্ষু না চায়',
      en: 'Pran Chai Chokkhu Na Chay · Piano',
      src: 'assets/audio/pran-chai-chokkhu-na-chay.mp3'
    }
  ];

  const RomanticMusic = (() => {
    const audio = new Audio();
    audio.preload = 'metadata';
    audio.volume = 0.72;
    audio.src = BANGLA_TRACKS[0].src;

    let mode = 'piano'; // 'piano' (default) | 'youtube'
    let ytIdx = 0;
    let pianoIdx = 0;
    let ytActive = false;
    let pianoPlaying = false;
    let userClosed = false;
    let barOpen = false;

    const getEls = () => ({
      bar: $('#musicBar'),
      paneYt: $('#musicPaneYt'),
      panePiano: $('#musicPanePiano'),
      ytFrame: $('#ytPlayer'),
      ytBn: $('#ytTitleBn'),
      ytEn: $('#ytTitleEn'),
      ytLink: $('#musicYtLink'),
      bn: $('#musicTitleBn'),
      en: $('#musicTitleEn'),
      fill: $('#musicProgressFill'),
      playBtn: $('#musicPlayBtn')
    });

    function buildYtEmbed(videoId, autoplay = true) {
      return `https://www.youtube.com/embed/${videoId}?autoplay=${autoplay ? 1 : 0}&playsinline=1&rel=0&modestbranding=1&loop=1&playlist=${videoId}`;
    }

    function stopYoutube() {
      const { ytFrame } = getEls();
      if (ytFrame && ytFrame.getAttribute('src')) {
        ytFrame.setAttribute('src', 'about:blank');
      }
      ytActive = false;
    }

    function loadYtTrack(idx, autoplay = true) {
      ytIdx = ((idx % YT_TRACKS.length) + YT_TRACKS.length) % YT_TRACKS.length;
      const t = YT_TRACKS[ytIdx];
      mode = 'youtube';
      barOpen = true;
      userClosed = false;

      // Stop offline MP3 so two songs never clash
      audio.pause();
      pianoPlaying = false;

      const { ytFrame } = getEls();
      if (ytFrame) {
        ytFrame.setAttribute('src', buildYtEmbed(t.id, autoplay));
      }
      ytActive = true;
      syncUI();
      showToast(`♪ ${t.bn}`);
    }

    function loadPianoTrack(idx, autoPlay = true) {
      pianoIdx = ((idx % BANGLA_TRACKS.length) + BANGLA_TRACKS.length) % BANGLA_TRACKS.length;
      const t = BANGLA_TRACKS[pianoIdx];
      mode = 'piano';
      barOpen = true;
      userClosed = false;
      stopYoutube();

      audio.src = t.src;
      audio.currentTime = 0;
      syncUI();
      if (autoPlay) playPiano(true);
    }

    function playPiano(isUserAction = false) {
      if (isUserAction) userClosed = false;
      barOpen = true;
      stopYoutube();
      const p = audio.play();
      pianoPlaying = true;
      syncUI();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          pianoPlaying = false;
          syncUI();
          if (isUserAction) showToast('Tap play again to start audio');
        });
      }
    }

    function pausePiano(isUserAction = false) {
      if (isUserAction) userClosed = true;
      audio.pause();
      pianoPlaying = false;
      syncUI();
    }

    function switchMode(nextMode) {
      if (nextMode === 'youtube') {
        loadYtTrack(ytIdx, true);
      } else {
        loadPianoTrack(pianoIdx, true);
      }
    }

    function toggle() {
      if (mode === 'youtube') {
        if (barOpen && ytActive) {
          closePlayer();
          showToast('Song stopped');
        } else {
          loadYtTrack(ytIdx, true);
        }
        return;
      }
      if (pianoPlaying) {
        pausePiano(true);
        showToast('Song paused');
      } else {
        playPiano(true);
        showToast(`♪ ${BANGLA_TRACKS[pianoIdx].bn}`);
      }
    }

    function togglePianoPlay() {
      if (pianoPlaying) {
        pausePiano(true);
        showToast('Song paused');
      } else {
        playPiano(true);
        showToast(`♪ ${BANGLA_TRACKS[pianoIdx].bn}`);
      }
    }

    function closePlayer() {
      stopYoutube();
      audio.pause();
      pianoPlaying = false;
      barOpen = false;
      userClosed = true;
      syncUI();
    }

    function startIfNotMuted() {
      if (!userClosed && !ytActive && !pianoPlaying) {
        if (mode === 'youtube') loadYtTrack(ytIdx, true);
        else playPiano(false);
      }
    }

    function nextPiano() { loadPianoTrack(pianoIdx + 1, true); showToast(`♪ ${BANGLA_TRACKS[pianoIdx].bn}`); }
    function prevPiano() {
      if (audio.currentTime > 4) { audio.currentTime = 0; return; }
      loadPianoTrack(pianoIdx - 1, true);
      showToast(`♪ ${BANGLA_TRACKS[pianoIdx].bn}`);
    }

    function nextYt() { loadYtTrack(ytIdx + 1, true); }
    function prevYt() { loadYtTrack(ytIdx - 1, true); }

    function playChime() {}

    function syncUI() {
      const { bar, paneYt, panePiano, ytBn, ytEn, ytLink, bn, en, playBtn } = getEls();
      const yt = YT_TRACKS[ytIdx];
      const pt = BANGLA_TRACKS[pianoIdx];
      const isAnyPlaying = ytActive || pianoPlaying;

      ['#audioToggleBtn', '#modalAudioBtn'].forEach((sel) => {
        const btn = $(sel);
        if (!btn) return;
        btn.classList.toggle('is-playing', isAnyPlaying);
        btn.setAttribute('aria-pressed', String(isAnyPlaying));
      });

      if (bar) {
        bar.setAttribute('data-mode', mode);
        bar.classList.toggle('is-open', barOpen);
        bar.classList.toggle('is-playing', pianoPlaying);
        bar.setAttribute('aria-hidden', String(!barOpen));
      }
      if (paneYt) paneYt.hidden = mode !== 'youtube';
      if (panePiano) panePiano.hidden = mode !== 'piano';

      $$('.mode-tab').forEach((tab) => {
        const active = tab.dataset.musicMode === mode;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });

      if (ytBn) ytBn.textContent = yt.bn;
      if (ytEn) ytEn.textContent = yt.en;
      if (ytLink) ytLink.href = `https://www.youtube.com/watch?v=${yt.id}`;

      if (bn) bn.textContent = pt.bn;
      if (en) en.textContent = pt.en;
      if (playBtn) {
        playBtn.classList.toggle('is-paused', !pianoPlaying);
        playBtn.setAttribute('aria-label', pianoPlaying ? 'Pause song' : 'Play song');
      }

      $$('.track-chip[data-yt-idx]').forEach((chip) => {
        chip.classList.toggle('is-active', ytActive && Number(chip.dataset.ytIdx) === ytIdx);
      });
      $$('.track-chip[data-track-idx]').forEach((chip) => {
        chip.classList.toggle('is-active', pianoPlaying && Number(chip.dataset.trackIdx) === pianoIdx);
      });
    }

    function initControls() {
      audio.addEventListener('ended', () => loadPianoTrack(pianoIdx + 1, true));
      audio.addEventListener('timeupdate', () => {
        const { fill } = getEls();
        if (!fill || !audio.duration) return;
        fill.style.width = `${Math.min(100, (audio.currentTime / audio.duration) * 100)}%`;
      });
      audio.addEventListener('play', () => { pianoPlaying = true; syncUI(); });
      audio.addEventListener('pause', () => { pianoPlaying = false; syncUI(); });

      $$('.mode-tab').forEach((tab) => {
        tab.addEventListener('click', () => switchMode(tab.dataset.musicMode));
      });

      $('#heroSongBtn')?.addEventListener('click', () => {
        loadPianoTrack(0, true);
        showToast(`♪ ${BANGLA_TRACKS[0].bn}`);
      });
      $('#ytPrevBtn')?.addEventListener('click', prevYt);
      $('#ytNextBtn')?.addEventListener('click', nextYt);

      $('#musicPlayBtn')?.addEventListener('click', togglePianoPlay);
      $('#musicPrevBtn')?.addEventListener('click', prevPiano);
      $('#musicNextBtn')?.addEventListener('click', nextPiano);
      $('#musicCloseBtn')?.addEventListener('click', closePlayer);

      $('#musicProgress')?.addEventListener('click', (e) => {
        if (!audio.duration) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        audio.currentTime = ratio * audio.duration;
      });

      $$('.track-chip[data-yt-idx]').forEach((chip) => {
        chip.addEventListener('click', () => loadYtTrack(Number(chip.dataset.ytIdx), true));
      });
      $$('.track-chip[data-track-idx]').forEach((chip) => {
        chip.addEventListener('click', () => loadPianoTrack(Number(chip.dataset.trackIdx), true));
      });

      syncUI();
    }

    return { toggle, startIfNotMuted, playChime, initControls };
  })();

  /* =========================================================
     THEME TOGGLE
     ========================================================= */

  function initTheme() {
    let theme = 'dark';
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.theme);
      if (saved === 'light' || saved === 'dark') theme = saved;
    } catch {
      // default dark
    }
    applyTheme(theme, false);

    $('#themeToggleBtn')?.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = cur === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
    });
  }

  function applyTheme(theme, announce) {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = $('#themeColorMeta');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#faf4e7' : '#0f0c09');
    const btn = $('#themeToggleBtn');
    if (btn) btn.setAttribute('aria-pressed', String(theme === 'light'));
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // ignore
    }
    if (announce) {
      showToast(theme === 'light' ? 'Sunlit Ivory mode' : 'Golden Noir mode');
    }
  }

  /* =========================================================
     GOLDEN CURTAIN PRELOADER
     ========================================================= */

  function initPreloader() {
    const preloader = $('#preloader');
    const fill = $('#preloaderFill');
    const pct = $('#preloaderPct');
    if (!preloader) {
      document.body.classList.remove('is-loading');
      document.body.classList.add('is-ready');
      return;
    }

    let progress = 0;
    let dismissed = false;

    const finish = () => {
      if (dismissed) return;
      dismissed = true;
      progress = 100;
      if (fill) fill.style.width = '100%';
      if (pct) pct.textContent = '100%';
      setTimeout(() => {
        preloader.classList.add('is-done');
        document.body.classList.remove('is-loading');
        document.body.classList.add('is-ready');
        setTimeout(() => {
          preloader.style.display = 'none';
        }, 1050);
      }, 180);
    };

    const tick = setInterval(() => {
      if (dismissed) {
        clearInterval(tick);
        return;
      }
      progress = Math.min(92, progress + (progress < 50 ? 12 : 5));
      if (fill) fill.style.width = `${progress}%`;
      if (pct) pct.textContent = `${String(Math.round(progress)).padStart(2, '0')}%`;
    }, 90);

    const heroImg = $('.hero-card--front img');
    if (heroImg && heroImg.complete && heroImg.naturalWidth > 0) {
      setTimeout(finish, 480);
    } else {
      heroImg?.addEventListener('load', () => setTimeout(finish, 260), { once: true });
      heroImg?.addEventListener('error', finish, { once: true });
    }
    // Hard safety cap so slow networks never stall
    setTimeout(finish, 1800);
  }

  /* =========================================================
     FLOATING GOLDEN DUST PARTICLES (CANVAS)
     ========================================================= */

  function initParticles() {
    const canvas = $('#dustCanvas');
    const toggleBtn = $('#particlesToggleBtn');
    if (!canvas || !canvas.getContext) return;

    const ctx = canvas.getContext('2d');
    let w = 0;
    let h = 0;
    let dpr = 1;
    let dots = [];
    let rafId = null;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = w < 640 ? 22 : w < 1100 ? 34 : 46;
      dots = Array.from({ length: count }, () => createDot(true));
    }

    function createDot(randomY) {
      return {
        x: Math.random() * w,
        y: randomY ? Math.random() * h : h + 10,
        r: Math.random() * 1.9 + 0.6,
        vy: -(Math.random() * 0.28 + 0.08),
        vx: (Math.random() - 0.5) * 0.16,
        alpha: Math.random() * 0.48 + 0.16,
        phase: Math.random() * Math.PI * 2
      };
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const color = isLight ? '186, 124, 12' : '246, 198, 66';

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        d.x += d.vx + Math.sin(d.phase) * 0.12;
        d.y += d.vy;
        d.phase += 0.012;
        if (d.y < -12 || d.x < -12 || d.x > w + 12) {
          dots[i] = createDot(false);
          continue;
        }
        const twinkle = 0.72 + Math.sin(d.phase * 1.7) * 0.28;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, ${(d.alpha * twinkle).toFixed(3)})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    }

    function syncVisibility() {
      canvas.classList.toggle('is-hidden', !state.particlesOn);
      toggleBtn?.setAttribute('aria-pressed', String(state.particlesOn));
      if (state.particlesOn && !prefersReducedMotion && !rafId) {
        rafId = requestAnimationFrame(draw);
      } else if ((!state.particlesOn || prefersReducedMotion) && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    resize();
    syncVisibility();

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && state.particlesOn && !prefersReducedMotion && !rafId) {
        rafId = requestAnimationFrame(draw);
      }
    });

    toggleBtn?.addEventListener('click', () => {
      state.particlesOn = !state.particlesOn;
      try {
        localStorage.setItem(STORAGE_KEYS.particles, state.particlesOn ? '1' : '0');
      } catch {
        // ignore
      }
      syncVisibility();
      showToast(state.particlesOn ? 'Golden dust enabled' : 'Golden dust paused');
    });
  }

  /* =========================================================
     CUSTOM MAGNETIC CURSOR (Desktop Only)
     ========================================================= */

  function initCursor() {
    if (isTouchPointer) return;
    const cursor = $('#customCursor');
    const label = $('#cursorLabel');
    if (!cursor || !label) return;

    let tx = -100, ty = -100, cx = -100, cy = -100;
    let visible = false;

    const loop = () => {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);

    document.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        visible = true;
        cursor.classList.add('is-visible');
      }
      const target = e.target.closest('[data-cursor]');
      if (target) {
        label.textContent = target.dataset.cursor;
        cursor.classList.add('is-labeled');
      } else {
        cursor.classList.remove('is-labeled');
      }
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
      visible = false;
      cursor.classList.remove('is-visible', 'is-labeled');
    });
  }

  /* =========================================================
     SCROLL PROGRESS, HEADER, PARALLAX & ACTIVE DOCK
     ========================================================= */

  function initScrollFX() {
    const header = $('#siteHeader');
    const progress = $('#scrollProgress');
    const heroBack = $('.hero-card--back');
    const heroFront = $('.hero-card--front');

    const update = () => {
      const y = window.scrollY;
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (progress) progress.style.width = `${Math.min(100, (y / docH) * 100)}%`;
      header?.classList.toggle('is-scrolled', y > 28);

      if (!prefersReducedMotion && y < window.innerHeight * 1.15) {
        if (y > 2) {
          if (heroFront) {
            heroFront.style.transform = `translate3d(0, ${(y * 0.045).toFixed(1)}px, 0)`;
          }
          if (heroBack) {
            heroBack.style.transform = `translate3d(0, ${(y * 0.1).toFixed(1)}px, 0) rotate(${(7 - y * 0.008).toFixed(2)}deg)`;
          }
        } else {
          if (heroFront) heroFront.style.transform = '';
          if (heroBack) heroBack.style.transform = '';
        }
      }
    };

    // Interactive Hero Stage 3D tilt on desktop hover
    const heroStage = $('#heroStage');
    if (heroStage && !isTouchPointer && !prefersReducedMotion) {
      heroStage.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const rect = heroStage.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        heroStage.style.transform = `perspective(1200px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 7).toFixed(2)}deg)`;
      });
      heroStage.addEventListener('pointerleave', () => {
        heroStage.style.transform = '';
      });
    }

    window.addEventListener('scroll', update, { passive: true });
    update();

    // Intersection reveal
    const revealEls = $$('.reveal-up');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
      revealEls.forEach((el) => io.observe(el));

      // Active Mobile Dock tracker
      const dockItems = $$('.dock-item[data-section]');
      const secIO = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            dockItems.forEach((item) => {
              item.classList.toggle('is-active', item.dataset.section === id);
            });
          }
        });
      }, { threshold: 0.35 });
      ['cinema', 'gallery', 'deck'].forEach((id) => {
        const sec = document.getElementById(id);
        if (sec) secIO.observe(sec);
      });
    } else {
      revealEls.forEach((el) => el.classList.add('is-inview'));
    }

    // Hero cards click -> lightbox
    $$('[data-open-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = PHOTOS.findIndex((p) => p.id === btn.dataset.openId);
        if (idx >= 0) openLightbox(idx);
      });
    });

    // Palette copy swatches
    $$('.swatch').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const hex = btn.dataset.color;
        try {
          await navigator.clipboard.writeText(hex);
          showToast(`Copied ${hex}`);
        } catch {
          showToast(`Palette: ${hex}`);
        }
      });
    });

    // Global audio toggle
    $('#audioToggleBtn')?.addEventListener('click', () => RomanticMusic.toggle());
    $('#modalAudioBtn')?.addEventListener('click', () => RomanticMusic.toggle());
  }

  /* =========================================================
     CINEMA REEL ENGINE (Shared for Inline Preview & Theater Modal)
     ========================================================= */

  function createCinemaReel({
    slidesEl,
    segmentsEl,
    flareEl,
    titleEl,
    bnEl,
    chapterEl,
    timecodeEl,
    playBtn,
    captionBox,
    autoStart = false,
    onSlideChange = null
  }) {
    let index = 0;
    let playing = false;
    let speedIdx = 0;
    let elapsed = 0;
    let lastTs = 0;
    let rafId = null;

    // Build slides & progress segments once
    slidesEl.innerHTML = PHOTOS.map((p, i) => `
      <div class="cinema-slide ${p.isGroup ? 'is-group' : ''} ${i === 0 ? 'is-active' : ''}" data-idx="${i}"
           style="--focal:${p.focal};--kb-s1:${p.kb.s1};--kb-s2:${p.kb.s2};--kb-x1:${p.kb.x1};--kb-y1:${p.kb.y1};--kb-x2:${p.kb.x2};--kb-y2:${p.kb.y2};">
        <img class="cinema-slide__bg" src="${p.src}" alt="" loading="${i < 2 ? 'eager' : 'lazy'}" decoding="async" />
        <img class="cinema-slide__img" src="${p.src}" alt="${p.alt}" loading="${i < 2 ? 'eager' : 'lazy'}" decoding="async" />
      </div>
    `).join('');

    if (segmentsEl) {
      segmentsEl.innerHTML = PHOTOS.map((_, i) => `
        <div class="cinema-seg"><span class="cinema-seg__fill" data-seg="${i}"></span></div>
      `).join('');
    }

    const slideNodes = $$('.cinema-slide', slidesEl);
    const segFills = segmentsEl ? $$('.cinema-seg__fill', segmentsEl) : [];

    function duration() {
      return SPEED_PRESETS[speedIdx].ms;
    }

    function updateCaption(p) {
      if (captionBox) captionBox.classList.add('is-swap');
      setTimeout(() => {
        if (chapterEl) {
          chapterEl.textContent = timecodeEl ? p.scene : `${p.scene} · ${p.num} / 0${PHOTOS.length}`;
        }
        if (titleEl) titleEl.textContent = p.title;
        if (bnEl) bnEl.textContent = p.bn;
        if (timecodeEl) timecodeEl.textContent = `${p.num} / 0${PHOTOS.length}`;
        if (captionBox) captionBox.classList.remove('is-swap');
      }, 170);
    }

    function triggerFlare() {
      if (!flareEl || prefersReducedMotion) return;
      flareEl.classList.remove('is-flash');
      void flareEl.offsetWidth;
      flareEl.classList.add('is-flash');
    }

    function goTo(nextIdx, animateFlare = true) {
      const target = ((nextIdx % PHOTOS.length) + PHOTOS.length) % PHOTOS.length;
      const prevNode = slideNodes[index];
      const nextNode = slideNodes[target];

      if (prevNode && prevNode !== nextNode) {
        prevNode.classList.remove('is-active');
      }
      index = target;
      elapsed = 0;

      // Restart Ken Burns cleanly
      const img = nextNode.querySelector('.cinema-slide__img');
      nextNode.style.setProperty('--kb-dur', `${duration() + 900}ms`);
      nextNode.style.setProperty('--kb-state', playing ? 'running' : 'paused');
      if (img) {
        img.style.animation = 'none';
        void img.offsetWidth;
        img.style.animation = '';
      }
      nextNode.classList.add('is-active');

      if (animateFlare) {
        triggerFlare();
        RomanticMusic.playChime();
      }
      updateCaption(PHOTOS[index], index);
      paintProgress();
      onSlideChange?.(index);
    }

    function paintProgress() {
      const pct = Math.min(100, (elapsed / duration()) * 100);
      segFills.forEach((f, i) => {
        if (i < index) f.style.width = '100%';
        else if (i === index) f.style.width = `${pct}%`;
        else f.style.width = '0%';
      });
    }

    function step(ts) {
      if (!playing) return;
      if (!lastTs) lastTs = ts;
      const dt = Math.min(120, ts - lastTs);
      lastTs = ts;
      elapsed += dt;
      if (elapsed >= duration()) {
        goTo(index + 1, true);
      } else {
        paintProgress();
      }
      rafId = requestAnimationFrame(step);
    }

    function play() {
      if (playing) return;
      playing = true;
      lastTs = 0;
      slideNodes[index]?.style.setProperty('--kb-state', 'running');
      playBtn?.classList.remove('is-paused');
      playBtn?.setAttribute('aria-pressed', 'true');
      playBtn?.setAttribute('aria-label', 'Pause reel');
      rafId = requestAnimationFrame(step);
    }

    function pause() {
      playing = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      slideNodes[index]?.style.setProperty('--kb-state', 'paused');
      playBtn?.classList.add('is-paused');
      playBtn?.setAttribute('aria-pressed', 'false');
      playBtn?.setAttribute('aria-label', 'Play reel');
    }

    function toggle() {
      playing ? pause() : play();
    }

    function cycleSpeed() {
      speedIdx = (speedIdx + 1) % SPEED_PRESETS.length;
      slideNodes[index]?.style.setProperty('--kb-dur', `${duration() + 900}ms`);
      return SPEED_PRESETS[speedIdx];
    }

    // Set initial caption without flash
    updateCaption(PHOTOS[0], 0);
    if (autoStart) play();
    else pause();

    return {
      goTo,
      next: () => goTo(index + 1, true),
      prev: () => goTo(index - 1, true),
      play,
      pause,
      toggle,
      cycleSpeed,
      isPlaying: () => playing,
      getIndex: () => index
    };
  }

  let inlineReel = null;
  let modalReel = null;

  function initCinema() {
    const shell = $('#cinemaShell');
    const inlineStage = $('#cinemaStage');
    const modeTag = $('#inlineCinemaModeTag');

    inlineReel = createCinemaReel({
      slidesEl: $('#inlineCinemaSlides'),
      segmentsEl: $('#inlineCinemaSegments'),
      flareEl: $('#inlineCinemaFlare'),
      titleEl: $('#inlineCinemaTitle'),
      bnEl: $('#inlineCinemaBn'),
      chapterEl: $('#inlineCinemaChapter'),
      timecodeEl: $('#inlineCinemaTimecode'),
      playBtn: $('#inlinePlayBtn'),
      captionBox: $('.cinema-caption-overlay', inlineStage),
      autoStart: true
    });

    // Pause inline reel when off-screen for smooth battery life
    if ('IntersectionObserver' in window) {
      let userPausedInline = false;
      $('#inlinePlayBtn')?.addEventListener('click', () => {
        userPausedInline = inlineReel.isPlaying();
        inlineReel.toggle();
      });
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !userPausedInline && !$('#cinemaModal').classList.contains('is-open')) {
            inlineReel.play();
          } else if (!entry.isIntersecting) {
            inlineReel.pause();
          }
        });
      }, { threshold: 0.25 });
      io.observe(inlineStage);
    } else {
      $('#inlinePlayBtn')?.addEventListener('click', () => inlineReel.toggle());
    }

    $('#inlinePrevBtn')?.addEventListener('click', () => inlineReel.prev());
    $('#inlineNextBtn')?.addEventListener('click', () => inlineReel.next());

    // Aspect ratio switch (2.35:1 Scope / 16:9 Wide / 4:5 Portrait)
    $$('.ratio-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        $$('.ratio-pill').forEach((p) => p.classList.remove('is-active'));
        pill.classList.add('is-active');
        const ratio = pill.dataset.ratio;
        shell.setAttribute('data-ratio', ratio);
        if (modeTag) {
          modeTag.textContent = ratio === 'scope' ? 'CINEMA 2.35:1' : ratio === 'wide' ? 'WIDESCREEN 16:9' : 'PORTRAIT 4:5';
        }
      });
    });

    // Swipe on inline cinema stage
    attachHorizontalSwipe(inlineStage, () => inlineReel.next(), () => inlineReel.prev());
    inlineStage?.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      openCinemaModal(inlineReel.getIndex());
    });

    // Fullscreen Theater Modal
    const modal = $('#cinemaModal');
    const modalStage = $('#cinemaModalStage');
    const intro = $('#cinemaModalIntro');
    let hudTimer = null;

    modalReel = createCinemaReel({
      slidesEl: $('#modalCinemaSlides'),
      segmentsEl: $('#modalCinemaSegments'),
      flareEl: $('#modalCinemaFlare'),
      titleEl: $('#modalCinemaTitle'),
      bnEl: $('#modalCinemaBn'),
      chapterEl: $('#modalCinemaChapter'),
      timecodeEl: null,
      playBtn: $('#modalPlayBtn'),
      captionBox: $('.cinema-modal__title-block', modal),
      autoStart: false
    });

    const resetHudTimer = () => {
      modal.classList.remove('is-hud-hidden');
      clearTimeout(hudTimer);
      if (modal.classList.contains('is-open')) {
        hudTimer = setTimeout(() => modal.classList.add('is-hud-hidden'), 5500);
      }
    };

    modalStage.addEventListener('pointermove', resetHudTimer, { passive: true });
    modalStage.addEventListener('pointerdown', resetHudTimer, { passive: true });

    $('#modalTapPrev')?.addEventListener('click', () => {
      modalReel.prev();
      resetHudTimer();
    });
    $('#modalTapNext')?.addEventListener('click', () => {
      modalReel.next();
      resetHudTimer();
    });
    $('#modalTapToggle')?.addEventListener('click', () => {
      if (modal.classList.contains('is-hud-hidden')) {
        resetHudTimer();
      } else {
        modalReel.toggle();
        resetHudTimer();
      }
    });

    $('#modalPrevBtn')?.addEventListener('click', () => { modalReel.prev(); resetHudTimer(); });
    $('#modalNextBtn')?.addEventListener('click', () => { modalReel.next(); resetHudTimer(); });
    $('#modalPlayBtn')?.addEventListener('click', () => { modalReel.toggle(); resetHudTimer(); });

    const fitModes = ['scope', 'cover', 'contain'];
    const fitLabels = { scope: 'Scope', cover: 'Fill', contain: 'Fit' };
    let fitIdx = 0;
    modalStage.setAttribute('data-fit', 'scope');

    $('#modalFitToggle')?.addEventListener('click', (e) => {
      fitIdx = (fitIdx + 1) % fitModes.length;
      const mode = fitModes[fitIdx];
      modalStage.setAttribute('data-fit', mode);
      e.currentTarget.textContent = fitLabels[mode];
      showToast(`Cinema frame: ${fitLabels[mode]}`);
      resetHudTimer();
    });

    $('#modalSpeedToggle')?.addEventListener('click', (e) => {
      const preset = modalReel.cycleSpeed();
      e.currentTarget.textContent = preset.label;
      showToast(`Speed: ${preset.label}`);
      resetHudTimer();
    });

    attachHorizontalSwipe(modalStage, () => { modalReel.next(); resetHudTimer(); }, () => { modalReel.prev(); resetHudTimer(); });

    // Launch buttons across page
    ['#openCinemaBtn', '#heroCinemaBtn', '#inlineFullscreenBtn', '#footerCinemaBtn', '#dockPlayBtn'].forEach((sel) => {
      $(sel)?.addEventListener('click', () => openCinemaModal(0));
    });

    $('#closeCinemaModalBtn')?.addEventListener('click', closeCinemaModal);

    // Exposing for lightbox jump
    window.__openCinemaAt = openCinemaModal;

    function openCinemaModal(startIdx = 0) {
      inlineReel?.pause();
      closeLightbox(true);
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      lockBodyScroll(true);

      if (intro) {
        intro.classList.remove('is-playing');
        void intro.offsetWidth;
        intro.classList.add('is-playing');
      }

      modalReel.goTo(startIdx, false);
      RomanticMusic.startIfNotMuted();
      setTimeout(() => {
        if (modal.classList.contains('is-open')) modalReel.play();
      }, startIdx === 0 ? 900 : 120);
      clearTimeout(hudTimer);
      modal.classList.remove('is-hud-hidden');
      hudTimer = setTimeout(() => modal.classList.add('is-hud-hidden'), 6500);
    }

    function closeCinemaModal() {
      modal.classList.remove('is-open', 'is-hud-hidden');
      modal.setAttribute('aria-hidden', 'true');
      clearTimeout(hudTimer);
      modalReel.pause();
      lockBodyScroll(false);
    }

    window.__closeCinema = closeCinemaModal;
  }

  function attachHorizontalSwipe(el, onLeft, onRight) {
    if (!el) return;
    let startX = 0;
    let startY = 0;
    let active = false;

    el.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      startX = e.clientX;
      startY = e.clientY;
      active = true;
    }, { passive: true });

    el.addEventListener('pointerup', (e) => {
      if (!active) return;
      active = false;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) onLeft();
        else onRight();
      }
    }, { passive: true });

    el.addEventListener('pointercancel', () => { active = false; }, { passive: true });
  }

  /* =========================================================
     CURATED GALLERY, FILTER PILL, 3D TILT & FAVORITES
     ========================================================= */

  function getFilteredPhotos(filter = state.filter) {
    if (filter === 'all') return PHOTOS;
    if (filter === 'saved') return PHOTOS.filter((p) => state.favs.has(p.id));
    return PHOTOS.filter((p) => p.category === filter);
  }

  function updateFilterCounts() {
    const counts = {
      all: PHOTOS.length,
      closeup: PHOTOS.filter((p) => p.category === 'closeup').length,
      portrait: PHOTOS.filter((p) => p.category === 'portrait').length,
      group: PHOTOS.filter((p) => p.category === 'group').length,
      saved: state.favs.size
    };
    Object.entries(counts).forEach(([key, val]) => {
      const node = $(`[data-count-for="${key}"]`);
      if (node) node.textContent = String(val);
    });
  }

  function positionFilterThumb() {
    const bar = $('#filterBar');
    const thumb = $('#filterThumb');
    const active = $('.filter-btn.is-active', bar);
    if (!bar || !thumb || !active) return;
    thumb.style.width = `${active.offsetWidth}px`;
    thumb.style.transform = `translateX(${active.offsetLeft - 5}px)`;
  }

  function renderGallery() {
    const grid = $('#galleryGrid');
    const empty = $('#galleryEmpty');
    if (!grid) return;

    const list = getFilteredPhotos();
    grid.setAttribute('data-view', state.view);
    grid.classList.toggle('is-filtered', state.filter !== 'all');
    grid.setAttribute('data-count', String(list.length));

    if (list.length === 0) {
      grid.innerHTML = '';
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;

    grid.innerHTML = list.map((p, idx) => {
      const isFav = state.favs.has(p.id);
      const photoIdx = PHOTOS.indexOf(p);
      return `
        <article class="g-card ${p.orientation === 'landscape' ? 'is-landscape' : ''} ${p.isGroup ? 'is-group' : ''}" data-slot="${idx}" style="--i:${idx};--ratio:${p.width}/${p.height};--focal:${p.focal};">
          <div class="g-card__media">
            <button type="button" class="g-card__btn" data-lb-idx="${photoIdx}" data-cursor="VIEW" aria-label="Open ${p.title} (${p.bn})">
              ${p.isGroup ? `<img class="g-card__bg-blur" src="${p.src}" alt="" loading="lazy" decoding="async" aria-hidden="true" />` : ''}
              <img class="g-card__img" src="${p.src}" alt="${p.alt}" width="${p.width}" height="${p.height}" loading="lazy" decoding="async" />
              <span class="g-card__scrim" aria-hidden="true"></span>
              <span class="g-card__spotlight" aria-hidden="true"></span>
            </button>
            <div class="g-card__top">
              <span class="g-card__num">${p.num}</span>
              <button type="button" class="fav-btn ${isFav ? 'is-fav' : ''}" data-fav-id="${p.id}" aria-label="${isFav ? 'Remove from saved' : 'Save frame'}" aria-pressed="${isFav}">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 20.4l-1.3-1.2C5.4 14.3 2 11.2 2 7.4A4.9 4.9 0 0 1 7 2.5c1.7 0 3.3.8 4.4 2.1h1.2A5.7 5.7 0 0 1 17 2.5a4.9 4.9 0 0 1 5 4.9c0 3.8-3.4 6.9-8.7 11.8L12 20.4z"></path>
                </svg>
              </button>
            </div>
            <div class="g-card__info">
              <span class="g-card__cat">${p.categoryLabel}</span>
              <h3 class="g-card__title">${p.title}</h3>
              <p class="g-card__bn" lang="bn">${p.bn}</p>
            </div>
          </div>
        </article>
      `;
    }).join('');

    // Wire lightbox open
    $$('.g-card__btn', grid).forEach((btn) => {
      btn.addEventListener('click', () => openLightbox(Number(btn.dataset.lbIdx)));
    });

    // Wire favorite buttons
    $$('.fav-btn', grid).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(btn.dataset.favId, btn);
      });
    });

    // Desktop 3D tilt + golden cursor spotlight
    if (!isTouchPointer && !prefersReducedMotion) {
      $$('.g-card', grid).forEach((card) => {
        card.addEventListener('pointermove', (e) => {
          if (e.pointerType !== 'mouse') return;
          const rect = card.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width;
          const py = (e.clientY - rect.top) / rect.height;
          const rx = (0.5 - py) * 7.5;
          const ry = (px - 0.5) * 7.5;
          card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
          card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
          card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
        });
        card.addEventListener('pointerleave', () => {
          card.style.transform = '';
        });
      });
    }
  }

  function toggleFavorite(id, sourceBtn) {
    const adding = !state.favs.has(id);
    if (adding) state.favs.add(id);
    else state.favs.delete(id);
    saveFavs();
    updateFilterCounts();

    $$(`.fav-btn[data-fav-id="${id}"]`).forEach((btn) => {
      btn.classList.toggle('is-fav', adding);
      btn.setAttribute('aria-pressed', String(adding));
      btn.setAttribute('aria-label', adding ? 'Remove from saved' : 'Save frame');
    });

    if (sourceBtn) {
      sourceBtn.classList.remove('is-pop');
      void sourceBtn.offsetWidth;
      sourceBtn.classList.add('is-pop');
    }

    syncLightboxFav();
    showToast(adding ? 'Saved to favorites' : 'Removed from saved');

    if (state.filter === 'saved') {
      renderGallery();
    }
  }

  function initGallery() {
    updateFilterCounts();
    renderGallery();
    requestAnimationFrame(positionFilterThumb);
    window.addEventListener('resize', positionFilterThumb, { passive: true });

    $$('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('.filter-btn').forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');
        state.filter = btn.dataset.filter;
        positionFilterThumb();
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        renderGallery();
      });
    });

    $$('.view-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('.view-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        state.view = btn.dataset.view;
        renderGallery();
      });
    });

    $('#resetFilterBtn')?.addEventListener('click', () => {
      const allBtn = $('.filter-btn[data-filter="all"]');
      allBtn?.click();
    });
  }

  /* =========================================================
     INTERACTIVE 3D SWIPEABLE CARD DECK
     ========================================================= */

  function initDeck() {
    const stage = $('#deckStage');
    const dotsEl = $('#deckDots');
    const metaBox = $('#deckActiveMeta');
    if (!stage) return;

    function buildDots() {
      if (!dotsEl) return;
      dotsEl.innerHTML = PHOTOS.map((p, i) => `
        <button type="button" class="deck-dot ${state.deckOrder[0] === i ? 'is-active' : ''}" data-dot="${i}" aria-label="Show ${p.title}"></button>
      `).join('');
      $$('.deck-dot', dotsEl).forEach((dot) => {
        dot.addEventListener('click', () => {
          const target = Number(dot.dataset.dot);
          const pos = state.deckOrder.indexOf(target);
          if (pos > 0) {
            state.deckOrder = [...state.deckOrder.slice(pos), ...state.deckOrder.slice(0, pos)];
            renderDeck();
          }
        });
      });
    }

    function updateMeta() {
      const topIdx = state.deckOrder[0];
      const p = PHOTOS[topIdx];
      metaBox?.classList.add('is-swap');
      setTimeout(() => {
        $('#deckIndexCur').textContent = p.num;
        $('#deckCategoryPill').textContent = p.categoryLabel;
        $('#deckCardTitle').textContent = p.title;
        $('#deckCardBn').textContent = p.bn;
        $('#deckCardNote').textContent = p.note;
        metaBox?.classList.remove('is-swap');
      }, 150);

      $$('.deck-dot', dotsEl).forEach((d) => {
        d.classList.toggle('is-active', Number(d.dataset.dot) === topIdx);
      });
    }

    function renderDeck() {
      stage.innerHTML = '';
      // Show top 5 cards visually layered for crisp depth
      const visibleCount = Math.min(5, state.deckOrder.length);
      for (let pos = visibleCount - 1; pos >= 0; pos--) {
        const photoIdx = state.deckOrder[pos];
        const p = PHOTOS[photoIdx];
        const card = document.createElement('div');
        card.className = `deck-card ${p.isGroup ? 'is-group' : ''}`;
        card.style.setProperty('--focal', p.focal);
        card.style.zIndex = String(visibleCount - pos);

        const ty = pos * 11;
        const scale = 1 - pos * 0.055;
        const rot = pos === 0 ? 0 : (pos % 2 === 0 ? -3.4 : 3.2) * (0.65 + pos * 0.22);
        const opacity = 1 - pos * 0.14;
        card.style.transform = `translate3d(0, ${ty}px, 0) scale(${scale}) rotate(${rot}deg)`;
        card.style.opacity = String(opacity);
        if (pos > 0) card.style.filter = `brightness(${Math.max(0.62, 1 - pos * 0.12)})`;

        card.innerHTML = `
          ${p.isGroup ? `<img class="deck-card__bg" src="${p.src}" alt="" loading="lazy" decoding="async" aria-hidden="true" draggable="false" />` : ''}
          <img class="deck-card__main" src="${p.src}" alt="${p.alt}" loading="lazy" decoding="async" draggable="false" />
          <span class="deck-card__scrim" aria-hidden="true"></span>
          <div class="deck-card__foot">
            <h4>${p.title}</h4>
            <span>${p.num}</span>
          </div>
        `;

        if (pos === 0) attachDrag(card, photoIdx);
        stage.appendChild(card);
      }
      updateMeta();
    }

    function advance(dir = 1) {
      const topCard = stage.querySelector('.deck-card:last-child');
      if (topCard) {
        topCard.style.transition = 'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.38s ease';
        topCard.style.transform = `translate3d(${dir * -125}%, -20px, 0) rotate(${dir * -18}deg)`;
        topCard.style.opacity = '0';
      }
      setTimeout(() => {
        if (dir > 0) {
          const first = state.deckOrder.shift();
          state.deckOrder.push(first);
        } else {
          const last = state.deckOrder.pop();
          state.deckOrder.unshift(last);
        }
        renderDeck();
      }, 210);
    }

    function attachDrag(card, photoIdx) {
      let startX = 0;
      let startY = 0;
      let dx = 0;
      let dragging = false;
      let moved = false;

      const onDown = (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        startX = e.clientX;
        startY = e.clientY;
        dx = 0;
        moved = false;
        dragging = true;
        card.classList.add('is-dragging');
        card.setPointerCapture?.(e.pointerId);
      };

      const onMove = (e) => {
        if (!dragging) return;
        dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (Math.abs(dx) > 6 || Math.abs(dy) > 6) moved = true;
        const rot = dx * 0.055;
        card.style.transform = `translate3d(${dx}px, ${dy * 0.25}px, 0) rotate(${rot}deg)`;
      };

      const onUp = () => {
        if (!dragging) return;
        dragging = false;
        card.classList.remove('is-dragging');

        if (!moved) {
          openLightbox(photoIdx);
          return;
        }

        if (Math.abs(dx) > 84) {
          advance(dx < 0 ? 1 : -1);
        } else {
          card.style.transform = 'translate3d(0, 0, 0) rotate(0deg)';
        }
      };

      card.addEventListener('pointerdown', onDown);
      card.addEventListener('pointermove', onMove);
      card.addEventListener('pointerup', onUp);
      card.addEventListener('pointercancel', onUp);
    }

    $('#deckNextBtn')?.addEventListener('click', () => advance(1));
    $('#deckPrevBtn')?.addEventListener('click', () => advance(-1));
    $('#deckOpenBtn')?.addEventListener('click', () => openLightbox(state.deckOrder[0]));
    $('#deckShuffleBtn')?.addEventListener('click', () => {
      const arr = [...state.deckOrder];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      if (arr[0] === state.deckOrder[0]) arr.push(arr.shift());
      state.deckOrder = arr;
      renderDeck();
      showToast('Deck shuffled');
    });

    buildDots();
    renderDeck();
  }

  /* =========================================================
     FULLSCREEN INTERACTIVE LIGHTBOX (Zoom, Pinch, Swipe, Strip)
     ========================================================= */

  let lbElements = null;

  function initLightbox() {
    lbElements = {
      modal: $('#lightbox'),
      img: $('#lbImg'),
      stage: $('#lbStage'),
      strip: $('#lbFilmstrip'),
      idx: $('#lbIndex'),
      total: $('#lbTotal'),
      miniTitle: $('#lbTitleMini'),
      title: $('#lbCaptionTitle'),
      bn: $('#lbCaptionBn'),
      download: $('#lbDownloadBtn'),
      favBtn: $('#lbFavBtn'),
      zoomPct: $('#lbZoomPct')
    };

    if (!lbElements.modal) return;
    lbElements.total.textContent = String(PHOTOS.length).padStart(2, '0');

    // Build filmstrip thumbnails
    lbElements.strip.innerHTML = PHOTOS.map((p, i) => `
      <button type="button" class="thumb-item" data-thumb="${i}" style="--focal:${p.focal}" aria-label="Jump to ${p.title}">
        <img src="${p.src}" alt="" loading="lazy" decoding="async" />
      </button>
    `).join('');

    $$('.thumb-item', lbElements.strip).forEach((btn) => {
      btn.addEventListener('click', () => showLightboxSlide(Number(btn.dataset.thumb)));
    });

    $('#lbCloseBtn')?.addEventListener('click', () => closeLightbox(false));
    $('#lightboxBackdrop')?.addEventListener('click', () => closeLightbox(false));
    $('#lbPrevBtn')?.addEventListener('click', () => showLightboxSlide(state.lightboxIdx - 1));
    $('#lbNextBtn')?.addEventListener('click', () => showLightboxSlide(state.lightboxIdx + 1));

    lbElements.favBtn?.addEventListener('click', () => {
      toggleFavorite(PHOTOS[state.lightboxIdx].id, lbElements.favBtn);
    });

    $('#lbCinemaFromHereBtn')?.addEventListener('click', () => {
      window.__openCinemaAt?.(state.lightboxIdx);
    });

    $('#lbShareBtn')?.addEventListener('click', async () => {
      const p = PHOTOS[state.lightboxIdx];
      const shareData = { title: `DOLA — ${p.title}`, text: `${p.title} (${p.bn}) · DOLA Golden Cinema Gallery` };
      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch {
          // cancelled or unsupported
        }
      }
      try {
        await navigator.clipboard.writeText(shareData.text);
        showToast('Caption copied to share');
      } catch {
        showToast(p.title);
      }
    });

    // Zoom controls
    $('#lbZoomInBtn')?.addEventListener('click', () => setZoom(state.lbScale + 0.5));
    $('#lbZoomOutBtn')?.addEventListener('click', () => setZoom(state.lbScale - 0.5));

    // Wheel zoom (desktop)
    lbElements.stage.addEventListener('wheel', (e) => {
      if (!lbElements.modal.classList.contains('is-open')) return;
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.3 : -0.3;
      setZoom(state.lbScale + delta);
    }, { passive: false });

    // Double click / double tap zoom
    let lastTap = 0;
    lbElements.stage.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      const now = Date.now();
      if (now - lastTap < 300) {
        setZoom(state.lbScale > 1.05 ? 1 : 2.1);
      }
      lastTap = now;
    });

    // Touch pinch zoom + single-finger swipe / pan
    const pointers = new Map();
    let pinchStartDist = 0;
    let pinchStartScale = 1;
    let panStartX = 0;
    let panStartY = 0;
    let origTx = 0;
    let origTy = 0;

    lbElements.stage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      lbElements.img.classList.add('is-dragging');
      if (pointers.size === 1) {
        panStartX = e.clientX;
        panStartY = e.clientY;
        origTx = state.lbTx;
        origTy = state.lbTy;
      } else if (pointers.size === 2) {
        const pts = [...pointers.values()];
        pinchStartDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        pinchStartScale = state.lbScale;
      }
    });

    lbElements.stage.addEventListener('pointermove', (e) => {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (pointers.size === 2) {
        const pts = [...pointers.values()];
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (pinchStartDist > 0) {
          setZoom(pinchStartScale * (dist / pinchStartDist), true);
        }
      } else if (pointers.size === 1) {
        const dx = e.clientX - panStartX;
        const dy = e.clientY - panStartY;
        if (state.lbScale > 1.02) {
          state.lbTx = origTx + dx;
          state.lbTy = origTy + dy;
          applyLbTransform();
        } else {
          // Subtle drag feedback for horizontal swipe / vertical dismiss
          lbElements.img.style.transform = `translate3d(${dx * 0.6}px, ${Math.max(-60, dy * 0.55)}px, 0)`;
        }
      }
    });

    const endPointer = (e) => {
      if (!pointers.has(e.pointerId)) return;
      const startSize = pointers.size;
      pointers.delete(e.pointerId);
      lbElements.img.classList.remove('is-dragging');

      if (startSize === 1 && state.lbScale <= 1.02) {
        const dx = e.clientX - panStartX;
        const dy = e.clientY - panStartY;
        if (Math.abs(dx) > 64 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          showLightboxSlide(state.lightboxIdx + (dx < 0 ? 1 : -1));
        } else if (dy > 95 && Math.abs(dy) > Math.abs(dx) * 1.3) {
          closeLightbox(false);
        } else {
          applyLbTransform();
        }
      } else if (state.lbScale < 1.02) {
        setZoom(1);
      }
    };

    lbElements.stage.addEventListener('pointerup', endPointer);
    lbElements.stage.addEventListener('pointercancel', endPointer);

    // Keyboard shortcuts for Lightbox & Cinema
    document.addEventListener('keydown', (e) => {
      const cinemaOpen = $('#cinemaModal')?.classList.contains('is-open');
      const lbOpen = lbElements.modal.classList.contains('is-open');

      if (cinemaOpen) {
        if (e.key === 'Escape') window.__closeCinema?.();
        else if (e.key === 'ArrowRight') modalReel.next();
        else if (e.key === 'ArrowLeft') modalReel.prev();
        else if (e.key === ' ') { e.preventDefault(); modalReel.toggle(); }
        else if (e.key.toLowerCase() === 'm') RomanticMusic.toggle();
        return;
      }

      if (lbOpen) {
        if (e.key === 'Escape') closeLightbox(false);
        else if (e.key === 'ArrowRight') showLightboxSlide(state.lightboxIdx + 1);
        else if (e.key === 'ArrowLeft') showLightboxSlide(state.lightboxIdx - 1);
        else if (e.key === '+' || e.key === '=') setZoom(state.lbScale + 0.5);
        else if (e.key === '-') setZoom(state.lbScale - 0.5);
        else if (e.key === '0') setZoom(1);
      }
    });
  }

  function applyLbTransform() {
    if (!lbElements?.img) return;
    lbElements.img.style.transform = `translate3d(${state.lbTx}px, ${state.lbTy}px, 0) scale(${state.lbScale})`;
    if (lbElements.zoomPct) {
      lbElements.zoomPct.textContent = `${Math.round(state.lbScale * 100)}%`;
    }
  }

  function setZoom(val, keepOffset = false) {
    state.lbScale = Math.max(1, Math.min(3.2, val));
    if (state.lbScale <= 1.02 || !keepOffset) {
      if (state.lbScale <= 1.02) {
        state.lbTx = 0;
        state.lbTy = 0;
      }
    }
    applyLbTransform();
  }

  function syncLightboxFav() {
    if (!lbElements?.favBtn) return;
    const isFav = state.favs.has(PHOTOS[state.lightboxIdx].id);
    lbElements.favBtn.classList.toggle('is-fav', isFav);
    lbElements.favBtn.setAttribute('aria-pressed', String(isFav));
  }

  function showLightboxSlide(nextIdx) {
    const target = ((nextIdx % PHOTOS.length) + PHOTOS.length) % PHOTOS.length;
    state.lightboxIdx = target;
    state.lbScale = 1;
    state.lbTx = 0;
    state.lbTy = 0;

    const p = PHOTOS[target];
    lbElements.img.classList.add('is-swap');

    setTimeout(() => {
      lbElements.img.src = p.src;
      lbElements.img.alt = p.alt;
      lbElements.img.style.transform = 'translate3d(0,0,0) scale(1)';
      lbElements.img.classList.remove('is-swap');
      if (lbElements.zoomPct) lbElements.zoomPct.textContent = '100%';
    }, 110);

    lbElements.idx.textContent = p.num;
    lbElements.miniTitle.textContent = p.title;
    lbElements.title.textContent = p.title;
    lbElements.bn.textContent = p.bn;
    lbElements.download.setAttribute('href', p.src);
    lbElements.download.setAttribute('download', `DOLA-${p.num}-${p.title.toLowerCase().replace(/\s+/g, '-')}.jpg`);
    syncLightboxFav();

    $$('.thumb-item', lbElements.strip).forEach((t, i) => {
      t.classList.toggle('is-active', i === target);
      if (i === target) {
        t.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    });
  }

  function openLightbox(idx) {
    inlineReel?.pause();
    lbElements.modal.classList.add('is-open');
    lbElements.modal.setAttribute('aria-hidden', 'false');
    lockBodyScroll(true);
    showLightboxSlide(idx);
  }

  function closeLightbox(keepScrollLock) {
    if (!lbElements?.modal.classList.contains('is-open')) return;
    lbElements.modal.classList.remove('is-open');
    lbElements.modal.setAttribute('aria-hidden', 'true');
    if (!keepScrollLock) lockBodyScroll(false);
  }

  /* =========================================================
     BOOT
     ========================================================= */

  function boot() {
    initTheme();
    initPreloader();
    initParticles();
    initCursor();
    initScrollFX();
    RomanticMusic.initControls();
    initCinema();
    initGallery();
    initDeck();
    initLightbox();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
