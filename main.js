/* RECYCLING TEAM — KSU
   Motion: entrance handled in CSS, everything below is scroll-driven. */

(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- reveal on scroll ---------- */

  var items = document.querySelectorAll('[data-reveal]');

  if (reduce || !('IntersectionObserver' in window)) {
    for (var i = 0; i < items.length; i++) items[i].classList.add('is-in');
  } else {
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        var t = entries[i].target;
        if (entries[i].isIntersecting) {
          t.classList.add('is-in');
        } else if (entries[i].intersectionRatio === 0) {
          /* reveal again whichever direction he comes back from */
          t.classList.remove('is-in');
        }
      }
    }, { rootMargin: '0px 0px -6% 0px', threshold: [0, 0.01] });

    for (var j = 0; j < items.length; j++) io.observe(items[j]);
  }

  /* ---------- scroll-driven bits ---------- */

  var barFill = document.getElementById('bar-fill');
  var pathFill = document.getElementById('path-fill');
  var pathList = document.getElementById('path-list');
  var heroIn = document.querySelector('.hero-in');
  var heroFoot = document.querySelector('.hero-foot');
  var ticking = false;

  function frame() {
    ticking = false;
    /* safety net: the last elements of the page must never stay hidden */
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      var rest = document.querySelectorAll('[data-reveal]:not(.is-in)');
      for (var k = 0; k < rest.length; k++) rest[k].classList.add('is-in');
    }
    var y = window.scrollY || window.pageYOffset;
    var h = window.innerHeight;

    var max = document.documentElement.scrollHeight - h;
    var p = max > 0 ? Math.min(1, y / max) : 0;
    if (barFill) barFill.style.setProperty('--p', p.toFixed(4));

    if (pathFill && pathList) {
      var r = pathList.getBoundingClientRect();
      var raw = (h * 0.82 - r.top) / Math.max(1, r.height);
      var pp = Math.max(0, Math.min(1, raw));
      pathFill.style.setProperty('--p', pp.toFixed(4));
    }

    if (y < h * 1.2) {
      var k = Math.min(1, y / (h * 0.85));
      if (heroIn) {
        heroIn.style.transform = 'translate3d(0,' + (k * -60).toFixed(1) + 'px,0)';
        heroIn.style.opacity = (1 - k * 0.9).toFixed(3);
      }
      if (heroFoot) {
        heroFoot.style.transform = 'translate3d(0,' + (k * 34).toFixed(1) + 'px,0)';
      }
    }
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(frame);
    }
  }

  if (!reduce) {
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    frame();
  }

  /* ---------- video ---------- */

  var shell = document.querySelector('.video-shell');
  var film = document.getElementById('film');
  var vplay = document.getElementById('vplay');

  if (shell && film && vplay) {
    /* designed play button first; native controls take over once it starts */
    film.removeAttribute('controls');
    var start = function () {
      film.setAttribute('controls', '');
      shell.classList.add('playing');
      var go = film.play();
      if (go && go.catch) go.catch(function () { shell.classList.remove('playing'); });
    };
    vplay.addEventListener('click', start);
    film.addEventListener('play', function () { film.setAttribute('controls', ''); });
    film.addEventListener('pause', function () { shell.classList.remove('playing'); });
    film.addEventListener('ended', function () { shell.classList.remove('playing'); });
  }


  /* ---------- portfolio reader ---------- */

  var reader = document.getElementById('reader');
  var track = document.getElementById('rd-track');
  var counter = document.getElementById('rd-now');
  var openBtn = document.getElementById('open-reader');
  var closeBtn = document.getElementById('reader-close');
  var pages = track ? track.querySelectorAll('.rd-page') : [];
  var lastY = 0;

  function pageIndex() {
    if (!pages.length) return 1;
    var step = pages[0].getBoundingClientRect().width + 10;
    var i = Math.round(track.scrollLeft / step) + 1;
    return Math.max(1, Math.min(pages.length, i));
  }

  function openReader() {
    /* page images are only fetched when the reader is actually opened */
    var pending = track.querySelectorAll('img[data-src]');
    for (var q = 0; q < pending.length; q++) {
      pending[q].src = pending[q].getAttribute('data-src');
      pending[q].removeAttribute('data-src');
    }
    lastY = window.scrollY || 0;
    reader.hidden = false;
    reader.setAttribute('aria-hidden', 'false');
    document.body.classList.add('locked');
    document.body.style.top = (-lastY) + 'px';
    document.body.style.position = 'fixed';
    document.body.style.width = '100%';
    track.scrollLeft = 0;
    counter.textContent = '1';
    closeBtn.focus();
  }

  function closeReader() {
    reader.hidden = true;
    reader.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('locked');
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
    window.scrollTo(0, lastY);
    if (openBtn) openBtn.focus();
  }

  if (reader && track && openBtn) {
    openBtn.addEventListener('click', openReader);
    closeBtn.addEventListener('click', closeReader);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !reader.hidden) closeReader();
    });
    var rt = false;
    track.addEventListener('scroll', function () {
      if (rt) return;
      rt = true;
      window.requestAnimationFrame(function () {
        rt = false;
        counter.textContent = String(pageIndex());
      });
    }, { passive: true });
  }

  /* ---------- keep the top of the page at the top on reload ---------- */

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.addEventListener('load', function () {
    if (!location.hash) window.scrollTo(0, 0);
  });
})();
