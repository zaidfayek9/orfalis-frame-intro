(function () {
  'use strict';

  /* Mobile menu — §3.3 item 4 / §9.2 item 1 */
  var menuBtn = document.querySelector('.orf-menu-btn');
  var menu = document.getElementById('orf-menu');

  if (menuBtn && menu) {
    var menuLabel = menuBtn.textContent;
    var isOpen = function () { return menuBtn.getAttribute('aria-expanded') === 'true'; };
    var setMenu = function (open) {
      menuBtn.setAttribute('aria-expanded', String(open));
      menu.hidden = !open;
      menuBtn.textContent = open ? 'Close' : menuLabel;
      document.body.classList.toggle('is-menu-open', open);
      if (open) {
        var firstLink = menu.querySelector('a');
        if (firstLink) firstLink.focus();
      } else {
        menuBtn.focus();
      }
    };
    menuBtn.addEventListener('click', function () { setMenu(!isOpen()); });
    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (event) {
      if ((event.key === 'Escape' || event.key === 'Esc') && isOpen()) setMenu(false);
    });
  }

  /* Footer accordions start folded on mobile — §9.2 item 8 */
  var accs = Array.prototype.slice.call(document.querySelectorAll('.orf-acc'));
  var mqMobile = window.matchMedia('(max-width: 767px)');
  function syncAccordions() {
    accs.forEach(function (d) { d.open = !mqMobile.matches; });
  }
  if (accs.length) {
    syncAccordions();
    if (mqMobile.addEventListener) mqMobile.addEventListener('change', syncAccordions);
  }

  /* Featured slider — §5.2 Featured / §9.2 item 3 */
  var slider = document.getElementById('orf-slider');
  if (slider) {
    var slides = Array.prototype.slice.call(slider.querySelectorAll('.orf-slide'));
    var count = document.getElementById('orf-count');
    var index = 0;

    function show(next) {
      index = (next + slides.length) % slides.length;
      slides.forEach(function (slide, i) {
        var active = i === index;
        slide.classList.toggle('is-active', active);
        slide.hidden = !active;
      });
      if (count) count.textContent = String(index + 1);
    }

    slider.querySelectorAll('.orf-arrow').forEach(function (btn) {
      btn.addEventListener('click', function () {
        show(index + Number(btn.dataset.dir));
      });
    });

    slider.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') { show(index - 1); }
      if (event.key === 'ArrowRight') { show(index + 1); }
    });
  }
})();


/* Museum layout mode. 'horizontal' = B (approved): one pinned stage, the scenes pan sideways.
   'vertical' = A (the alternative kept as a switch): three stacked full-screen scenes.
   Append #museum=vertical (or #museum=a) to the URL to see A. */
var MUSEUM_MODE = (location.hash.indexOf('museum=vertical') >= 0 || location.hash.indexOf('museum=a') >= 0) ? 'vertical' : 'horizontal';

/* Hero: quiet 3-image crossfade. ORDER LIVES HERE — reorder these lines to change the hero. */
var HERO_SLIDES = [
  /* 1 - the butterfly comb in her hair, in the forest */
  { desktop: 'photos/hero-1-desktop.jpg', mobile: 'photos/hero-1-mobile.jpg', pos: '50% 50%' },
  /* 2 - four butterflies on the hand and lace */
  { desktop: 'photos/hero-2-desktop.jpg', mobile: 'photos/hero-2-mobile.jpg', pos: '50% 50%' },
  /* 3 - the opal necklace on an old book in the grass */
  { desktop: 'photos/hero-3-desktop.jpg', mobile: 'photos/hero-3-mobile.jpg', pos: '50% 50%' }
];

(function () {
  var hero = document.querySelector('[data-hero]');
  if (!hero) return;
  var media = hero.querySelector('.orf-hero__media');
  if (!media) return;

  /* build the stack from HERO_SLIDES so order is a one-line change */
  media.innerHTML = '';
  HERO_SLIDES.forEach(function (item, k) {
    var pic = document.createElement('picture');
    var src = document.createElement('source');
    src.media = '(min-width: 768px)';
    src.srcset = item.desktop;
    var img = document.createElement('img');
    img.className = 'orf-hero__slide' + (k === 0 ? ' is-active' : '');
    img.src = item.mobile;
    var heroData = (window.CONTENT && window.CONTENT.hero && window.CONTENT.hero.slides) || [];
    img.alt = (heroData[k] && heroData[k].alt) || item.alt || '';
    img.style.objectPosition = item.pos || '50% 50%';
    pic.appendChild(src);
    pic.appendChild(img);
    media.appendChild(pic);
  });

  var slides = [].slice.call(media.querySelectorAll('.orf-hero__slide'));
  hero.setAttribute('data-slide', '0');
  if (slides.length < 2) return;
  var i = 0, timer = null, paused = false;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var DWELL = 6500;

  function show(n) {
    slides.forEach(function (el, k) { el.classList.toggle('is-active', k === n); });
    /* the wordmark rides the first slide only (styles.css reads this) */
    hero.setAttribute('data-slide', String(n));
    i = n;
  }
  function start() {
    if (calm.matches || paused) return;
    stop();
    timer = setInterval(function () { show((i + 1) % slides.length); }, DWELL);
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }

  hero.addEventListener('mouseenter', stop);
  hero.addEventListener('mouseleave', function () { if (!paused) start(); });
  hero.addEventListener('focusin', stop);
  hero.addEventListener('focusout', function () { if (!paused) start(); });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop(); else if (!paused) start();
  });
  start();
})();


/* Museum mode + horizontal driver: eased pan, keyboard, current card */
(function () {
  var museum = document.querySelector('[data-museum]');
  if (!museum) return;
  museum.setAttribute('data-mode', MUSEUM_MODE);
  museum.setAttribute('data-js', 'on');

  var stage = museum.querySelector('.orf-museum__stage');
  var track = museum.querySelector('[data-museum-track]');
  var pager = museum.querySelector('[data-museum-pager]');
  if (!stage || !track) return;

  if (MUSEUM_MODE !== 'horizontal') {
    /* stacked scenes: nothing pans, so the track is not a tab stop */
    track.removeAttribute('tabindex');
    return;
  }

  var scenes = [].slice.call(track.querySelectorAll('[data-scene]'));
  if (!scenes.length) return;
  var wide = window.matchMedia('(min-width: 768px)');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var ticking = false;
  var target = 0;
  var current = 0;
  var easing = false;

  function travel() { return Math.max(0, track.scrollWidth - track.clientWidth); }

  function nearest() {
    var mid = track.scrollLeft + track.clientWidth / 2;
    var best = 0;
    var bestD = Infinity;
    for (var i = 0; i < scenes.length; i++) {
      var c = scenes[i].offsetLeft + scenes[i].offsetWidth / 2;
      var d = Math.abs(c - mid);
      if (d < bestD) { bestD = d; best = i; }
    }
    return best;
  }

  function markCurrent() {
    var best = nearest();
    for (var i = 0; i < scenes.length; i++) {
      scenes[i].classList.toggle('is-current', i === best);
    }
    if (pager) pager.textContent = (best + 1) + ' / ' + scenes.length;
  }

  /* page scroll sets a target; the track eases toward it, so the scenes pan instead of jump */
  function ease() {
    var diff = target - current;
    if (Math.abs(diff) < 0.5) {
      current = target;
      track.scrollLeft = current;
      easing = false;
      markCurrent();
      return;
    }
    current += diff * (calm.matches ? 1 : 0.16);
    track.scrollLeft = current;
    markCurrent();
    window.requestAnimationFrame(ease);
  }

  function panTo(v) {
    target = Math.max(0, Math.min(travel(), v));
    if (!easing) { easing = true; window.requestAnimationFrame(ease); }
  }

  function frame() {
    ticking = false;
    if (!wide.matches) { markCurrent(); return; }
    var rect = stage.getBoundingClientRect();
    var span = stage.offsetHeight - window.innerHeight;
    var p = span > 0 ? Math.max(0, Math.min(1, -rect.top / span)) : 0;
    panTo(p * travel());
  }

  function onScroll() {
    if (!ticking) { ticking = true; window.requestAnimationFrame(frame); }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () {
    current = target = track.scrollLeft;
    frame();
  });
  track.addEventListener('scroll', function () {
    if (!wide.matches) markCurrent();
  }, { passive: true });

  track.addEventListener('keydown', function (e) {
    var k = e.key;
    if (k !== 'ArrowRight' && k !== 'ArrowLeft' && k !== 'Home' && k !== 'End') return;
    e.preventDefault();
    var smooth = calm.matches ? 'auto' : 'smooth';

    if (wide.matches) {
      /* the pinned stage moves the pan through page scroll, so step the page */
      var span = Math.max(0, stage.offsetHeight - window.innerHeight);
      var stepPx = span / Math.max(1, scenes.length - 1);
      var top = window.scrollY + stage.getBoundingClientRect().top;
      var to;
      if (k === 'Home') to = top;
      else if (k === 'End') to = top + span;
      else to = window.scrollY + (k === 'ArrowRight' ? stepPx : -stepPx);
      window.scrollTo({ top: to, behavior: smooth });
      return;
    }

    var step = scenes.length > 1 ? scenes[1].offsetLeft - scenes[0].offsetLeft : scenes[0].offsetWidth;
    var idx = nearest();
    var left;
    if (k === 'Home') left = 0;
    else if (k === 'End') left = travel();
    else left = (idx + (k === 'ArrowRight' ? 1 : -1)) * step;
    track.scrollTo({ left: left, behavior: smooth });
  });

  frame();
  markCurrent();
})();

/* Museum scenes: slow zoom + light parallax, driven by scroll */
(function () {
  var scenes = [].slice.call(document.querySelectorAll('[data-scene]'));
  if (!scenes.length) return;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (calm.matches) return;

  var ticking = false;
  function frame() {
    ticking = false;
    var vh = window.innerHeight;
    scenes.forEach(function (scene) {
      var img = scene.querySelector('.orf-scene__img');
      if (!img) return;
      var r = scene.getBoundingClientRect();
      if (r.bottom < -vh * 0.4 || r.top > vh * 1.4) return;
      var p = (vh - r.top) / (vh + r.height); /* 0 entering -> 1 leaving */
      p = Math.max(0, Math.min(1, p));
      var scale = 1.04 + p * 0.10;
      var shift = (p - 0.5) * -26;
      img.style.transform = 'scale(' + scale.toFixed(4) + ') translate3d(0,' + shift.toFixed(2) + 'px,0)';
      var body = scene.querySelector('.orf-scene__body');
      if (body) body.style.transform = 'translate3d(0,' + ((0.5 - p) * 18).toFixed(2) + 'px,0)';
    });
  }
  function onScroll() { if (!ticking) { ticking = true; window.requestAnimationFrame(frame); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  frame();
})();

/* Video band: plays only while it is on screen, pauses when it leaves, detaches
   when it is far away, and never fights the visitor's own pause.
   The sound starts off: the film autoplays muted and the sound button turns it
   on. If the browser blocks that autoplay, the play button starts the film. */
(function () {
  var band = document.querySelector('[data-video]');
  if (!band) return;
  var C = (window.CONTENT && window.CONTENT.video) || {};
  var frame = band.querySelector('.orf-video__frame');
  var poster = band.querySelector('[data-video-poster]');
  var title = band.querySelector('[data-video-title]');
  var playBtn = band.querySelector('[data-video-play]');
  var muteBtn = band.querySelector('[data-video-mute]');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var wide = window.matchMedia('(min-width: 768px)');
  var labels = C.labels || {};

  if (title && C.title) title.textContent = C.title;
  if (poster && C.posterAlt) poster.alt = C.posterAlt;

  /* the film has a wide cut and a portrait cut; the still behind it follows the
     same rule, so a wide frame shows a wide still instead of a portrait strip */
  function syncPoster() {
    if (!poster) return;
    var next = wide.matches ? (C.posterWide || C.poster) : (C.poster || C.posterWide);
    if (next && poster.getAttribute('src') !== next) poster.src = next;
  }
  syncPoster();
  if (wide.addEventListener) wide.addEventListener('change', syncPoster);
  else if (wide.addListener) wide.addListener(syncPoster);

  function hideControls() {
    if (playBtn) playBtn.hidden = true;
    if (muteBtn) muteBtn.hidden = true;
  }

  var src = wide.matches ? C.desktop : C.mobile;
  if (!src) { hideControls(); return; }           /* no film file: the still alone */
  if (calm.matches) { hideControls(); return; }   /* reduced motion: still only */

  var video = null;
  var userPaused = false;

  function setPlaying(on) {
    if (playBtn) {
      playBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      playBtn.setAttribute('aria-label', on ? (labels.pause || 'Pause the film') : (labels.play || 'Play the film'));
    }
    band.classList.toggle('is-playing', on);
  }

  function setMuted(on) {
    if (!muteBtn) return;
    muteBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    muteBtn.setAttribute('aria-label', on ? (labels.unmute || 'Unmute the film') : (labels.mute || 'Mute the film'));
  }

  function attach() {
    if (video || !frame) return;
    video = document.createElement('video');
    video.className = 'orf-video__video';
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('aria-label', C.posterAlt || 'The Orfalis film');
    if (poster && poster.currentSrc) video.poster = poster.currentSrc;
    video.src = src;
    frame.insertBefore(video, frame.firstChild);
    /* the poster stays under the film: the video paints over it once it has
       frames, and if it never starts (data saver, blocked autoplay) the real
       photo shows instead of the blurred fill */
    video.addEventListener('play', function () { setPlaying(true); });
    video.addEventListener('pause', function () { setPlaying(false); });
    video.addEventListener('volumechange', function () { setMuted(video.muted); });
    video.addEventListener('error', function () { setPlaying(false); });
    setMuted(true);
  }

  function detach() {
    if (!video) return;
    video.pause();
    video.removeAttribute('src');
    video.load();
    video.remove();
    video = null;
    setPlaying(false);
  }

  function tryPlay() {
    if (!video || userPaused) return;
    var p = video.play();
    /* a blocked autoplay leaves the button reading "Play the film", and the
       button itself always starts it because a click is a user gesture */
    if (p && p.catch) p.catch(function () { setPlaying(false); });
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { attach(); tryPlay(); }
      else if (video) video.pause();
    });
  }, { threshold: 0.25 });
  io.observe(band);

  var far = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (!e.isIntersecting) detach(); });
  }, { rootMargin: '150% 0px' });
  far.observe(band);

  if (playBtn) playBtn.addEventListener('click', function () {
    if (!video) { userPaused = false; attach(); tryPlay(); return; }
    if (video.paused) { userPaused = false; tryPlay(); }
    else { userPaused = true; video.pause(); }
  });

  if (muteBtn) muteBtn.addEventListener('click', function () {
    if (!video) return;
    video.muted = !video.muted;
  });

  setPlaying(false);
  setMuted(true);
})();

/* Intro: the Orfalis frame draws itself in ivory line, the studio signature
   fades in, then it hands over to the hero. Once per session, skippable. */
(function () {
  var el = document.querySelector('[data-intro]');
  if (!el) return;
  var root = document.documentElement;
  if (!root.classList.contains('orf-intro-on')) { el.remove(); return; }

  var stage = el.querySelector('.orf-intro__stage');
  var skipBtn = el.querySelector('[data-intro-skip]');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var timers = [], over = false;

  try { sessionStorage.setItem('orfalis-intro-seen', '1'); } catch (e) {}

  function after(ms, fn) { timers.push(setTimeout(fn, ms)); }

  /* the logo box: 320 units square, sized off the screen so the frame reads
     the same on a phone and on a desktop */
  function layout() {
    if (!stage) return;
    var W = el.clientWidth, H = el.clientHeight;
    var side = Math.min(H * 0.80, W * 0.92);
    stage.style.width = Math.round(side) + 'px';
    stage.style.height = Math.round(side) + 'px';
  }
  layout();
  window.addEventListener('resize', layout);

  function finish() {
    if (over) return;
    over = true;
    timers.forEach(clearTimeout); timers = [];
    el.classList.add('is-out');
    setTimeout(function () {
      root.classList.remove('orf-intro-on');
      el.remove();
    }, calm ? 220 : 620);
  }

  var byLine = el.querySelector('.orf-logo__by');
  var estLine = el.querySelector('.orf-logo__est');

  if (calm) {
    after(1600, finish);
  } else {
    /* the pen: constant speed in viewBox units, so every stroke draws at the
       same pace no matter how long it is */
    var SPEED = 1250;      /* units per second */
    var STAGGER = 55;      /* ms between paths inside one group */
    var OVERLAP = 140;     /* ms the next group starts before the last ends */
    var PEN = 1200;        /* the whole drawing is squeezed into this */
    var groups = el.querySelectorAll('.orf-logo__g');
    var t = 150, end = 150;
    var plan = [];

    for (var gi = 0; gi < groups.length; gi++) {
      var paths = groups[gi].querySelectorAll('.orf-logo__line');
      var groupEnd = t;
      for (var pi = 0; pi < paths.length; pi++) {
        var p = paths[pi];
        var len = 0;
        try { len = p.getTotalLength(); } catch (e) { len = 200; }
        var dur = Math.max(120, (len / SPEED) * 1000);
        p.style.strokeDasharray = len + ' ' + len;
        p.style.strokeDashoffset = len;
        var start = t + pi * STAGGER;
        plan.push({ el: p, len: len, dur: dur, start: start });
        groupEnd = Math.max(groupEnd, start + dur);
      }
      t = groupEnd - OVERLAP;
      end = Math.max(end, groupEnd);
    }

    /* the frame, the signature, then the handover: about 2.5s end to end */
    var f = Math.min(1, PEN / end);
    for (var qi = 0; qi < plan.length; qi++) {
      var step = plan[qi];
      step.el.animate(
        [{ strokeDashoffset: step.len }, { strokeDashoffset: 0 }],
        { duration: step.dur * f, delay: step.start * f, easing: 'linear', fill: 'both' }
      );
    }
    var sign = end * f + 180;
    if (byLine) byLine.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 340, delay: sign, easing: 'ease', fill: 'both' });
    if (estLine) estLine.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 340, delay: sign + 220, easing: 'ease', fill: 'both' });
    after(sign + 220 + 340 + 280, finish);
  }

  if (skipBtn) skipBtn.addEventListener('click', finish);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') finish();
  });
})();
