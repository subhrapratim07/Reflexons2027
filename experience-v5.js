/* REFLEXONS V5 — navigation, hero, countdown and schedule controls.
   Existing data and section scripts are unchanged. */
const FEST_DATE = new Date(REFLEXONS.festDate);

(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)');
  const hero = $('home');
  const video = $('bgv');
  const videoButton = $('vbtn');

  // A single video avoids downloading/decoding a duplicate.
  // Preserve the previous project's final-five-second trim for long clips.
  let wantsVideo = !prefersReduced.matches;
  let heroVisible = true;
  let videoFailed = false;
  const TRIM_END = 5;
  const syncButton = () => {
    videoButton.textContent = video.paused ? 'Play video' : 'Pause video';
  };
  function syncVideo() {
    if (videoFailed) return;
    if (wantsVideo && heroVisible && !document.hidden) {
      video.play().catch(syncButton);
    } else video.pause();
    syncButton();
  }
  function failVideo() {
    videoFailed = true;
    video.hidden = true;
    videoButton.hidden = true;
  }
  video.addEventListener('error', failVideo);
  video.querySelector('source').addEventListener('error', failVideo);
  video.addEventListener('play', syncButton);
  video.addEventListener('pause', syncButton);
  video.addEventListener('timeupdate', () => {
    if (Number.isFinite(video.duration) && video.duration > 10 &&
        video.currentTime >= video.duration - TRIM_END) video.currentTime = 0;
  });
  video.addEventListener('ended', () => {
    video.currentTime = 0;
    syncVideo();
  });
  videoButton.addEventListener('click', () => {
    wantsVideo = video.paused;
    syncVideo();
  });
  document.addEventListener('visibilitychange', syncVideo);
  prefersReduced.addEventListener('change', event => {
    wantsVideo = !event.matches;
    syncVideo();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      heroVisible = entry.isIntersecting;
      syncVideo();
    }, {threshold: .1}).observe(hero);
  }
  syncVideo();

  // Countdown: label planning information honestly until dates are confirmed.
  const ready = Number.isFinite(FEST_DATE.getTime());
  const count = document.querySelector('.count');
  const cells = ['d', 'h', 'm', 's'].map($);
  const pad = n => String(n).padStart(2, '0');
  $('festTag').textContent = (REFLEXONS.edition ? REFLEXONS.edition + ' ' : '') +
    'Annual Tech Fest & Reunion';
  $('dateNote').textContent = ready && REFLEXONS.scheduleConfirmed
    ? 'Starts ' + new Intl.DateTimeFormat('en-IN', {
        dateStyle: 'long', timeStyle: 'short', timeZone: 'Asia/Kolkata'
      }).format(FEST_DATE) + ' IST'
    : ready ? 'Planning countdown · official dates to be confirmed'
      : 'Official dates to be announced';
  count.hidden = !ready;
  function tick() {
    if (!ready) return;
    const diff = Math.max(0, FEST_DATE.getTime() - Date.now());
    [Math.floor(diff / 864e5), Math.floor(diff / 36e5) % 24,
     Math.floor(diff / 6e4) % 60, Math.floor(diff / 1e3) % 60]
      .forEach((value, i) => { cells[i].textContent = pad(value); });
  }
  tick();
  if (ready) setInterval(tick, 1000);

  // Native anchors preserve keyboard access, the URL hash and browser history.
  // The sticky header occupies layout space; CSS supplies anchor clearance.
  const menu = $('siteMenu');
  const toggle = menu.querySelector('summary');
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.open = false;
  }));
  document.addEventListener('click', e => {
    if (menu.open && !menu.contains(e.target)) menu.open = false;
  });
  document.addEventListener('keydown', e => {
    if (menu.open && e.key === 'Escape') {
      e.preventDefault();
      menu.open = false;
      toggle.focus();
    }
  });

  const names = {
    home: 'Home', explore: 'About', events: 'Events', reunion: 'Reunion',
    schedule: 'Schedule', register: 'Registration', gallery: 'Gallery',
    committee: 'Committee', sponsors: 'Sponsors', faq: 'FAQ', contact: 'Contact'
  };
  const top = document.querySelector('.top');
  const links = [...document.querySelectorAll('#dock a, #siteMenu nav a')];
  let framePending = false;
  function spy() {
    framePending = false;
    const marker = Math.max(top.getBoundingClientRect().bottom + 28, innerHeight * .32);
    let active = 'home';
    Object.keys(names).forEach(id => {
      const section = $(id);
      if (section && section.getBoundingClientRect().top <= marker) active = id;
    });
    if (scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 3) active = 'contact';
    $('badge').textContent = names[active];
    top.classList.toggle('solid', scrollY > 12);
    links.forEach(a => {
      const on = a.getAttribute('href') === '#' + active;
      a.classList.toggle('on', on);
      if (on) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }
  function scheduleSpy() {
    if (!framePending) {
      framePending = true;
      requestAnimationFrame(spy);
    }
  }
  addEventListener('scroll', scheduleSpy, {passive: true});
  addEventListener('resize', scheduleSpy);
  spy();

  // Extend the existing schedule, without replacing schedule.js or the event data.
  // Arrow controls choose a date and reuse the original tab click logic.
  function initDates() {
    const tabs = $('dayTabs');
    const carousel = $('dayCarousel');
    const prev = $('dayPrev');
    const next = $('dayNext');
    function getDates() {
      const buttons = [...tabs.querySelectorAll('button[role="tab"]')];
      const active = buttons.findIndex(b => b.getAttribute('aria-selected') === 'true');
      return {buttons, index: active < 0 ? 0 : active};
    }
    function syncDates() {
      const {buttons, index} = getDates();
      const wasHidden = carousel.hidden;
      carousel.hidden = tabs.hidden || !buttons.length;
      if (wasHidden && !carousel.hidden && buttons[index]) {
        requestAnimationFrame(() => {
          const b = buttons[index];
          tabs.scrollTo({left: Math.max(0, b.getBoundingClientRect().left -
            tabs.getBoundingClientRect().left + tabs.scrollLeft -
            (tabs.clientWidth - b.clientWidth) / 2),
            behavior: prefersReduced.matches ? 'auto' : 'smooth'});
        });
      }
      prev.disabled = index <= 0;
      next.disabled = index >= buttons.length - 1;
    }
    function step(direction) {
      const {buttons, index} = getDates();
      buttons[index + direction]?.click();
      syncDates();
    }
    prev.addEventListener('click', () => step(-1));
    next.addEventListener('click', () => step(1));
    // MutationObserver responds to selection, keyboard navigation, and full-schedule mode.
    new MutationObserver(syncDates).observe(tabs, {
      attributes: true, attributeFilter: ['hidden', 'aria-selected'],
      childList: true, subtree: true
    });
    syncDates();
  }
  document.addEventListener('DOMContentLoaded', initDates, {once: true});
})();