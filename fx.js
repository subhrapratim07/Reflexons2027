/* REFLEXONS '27 — V22 independent wheel and mouse-pointer controller.
   The website's background pause switch controls the background, not input.
   OS reduced-motion preference remains respected. No external libraries. */
(function () {
  'use strict';
  if (window.ReflexonsMotionV22) return;

  function start() {
    const root = document.documentElement;
    const scroller = document.scrollingElement || root;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const max = () => Math.max(0, scroller.scrollHeight - scroller.clientHeight);
    const clamp = y => Math.max(0, Math.min(max(), y));

    const css = document.createElement('style');
    css.id = 'reflexons-motion-v22';
    css.textContent = `
      html.rx-smoothing, html.rx-smoothing body {
        scroll-behavior: auto !important;
      }
      @media (prefers-reduced-motion: reduce) {
        html { scroll-behavior: auto !important; }
      }
      #rx-cursor-v22 {
        position: fixed !important;
        left: 0 !important; top: 0 !important;
        width: 26px; height: 26px;
        pointer-events: none !important;
        z-index: 2147483000 !important;
        opacity: 0;
        transform: translate3d(-50px,-50px,0);
        will-change: transform;
        transition: opacity 120ms ease;
      }
      #rx-cursor-v22.is-visible { opacity: 1; }
      #rx-cursor-v22 .rx-cursor-core {
        position: absolute; left: 50%; top: 50%;
        width: 10px; height: 10px;
        border-radius: 50%;
        background: #f1d8ff;
        box-shadow: 0 0 6px #e2afff, 0 0 16px #bc78ff;
        transform: translate(-50%,-50%);
      }
      #rx-cursor-v22 .rx-cursor-ring {
        position: absolute; inset: 0;
        border: 1px solid #d6a5ff;
        border-radius: 50%;
        box-shadow: 0 0 10px #b87aff55;
        transform: scale(.88);
        transition: transform 160ms ease, opacity 160ms ease;
      }
      #rx-cursor-v22.is-link .rx-cursor-ring { transform: scale(1.45); }
      #rx-cursor-v22.is-down .rx-cursor-ring { transform: scale(.55); }
      @media (prefers-reduced-motion: reduce) {
        #rx-cursor-v22, #rx-cursor-v22 .rx-cursor-ring { transition: none; }
        #rx-cursor-v22 .rx-cursor-ring { display: none; }
      }
    `;
    document.head.appendChild(css);

    /* Scrolling ---------------------------------------------------------- */
    let wheelRAF = 0, target = scroller.scrollTop, y = target;
    let previous = 0, lastDirection = 0, handled = 0;
    function stop() {
      if (wheelRAF) cancelAnimationFrame(wheelRAF);
      wheelRAF = 0; previous = 0; lastDirection = 0;
      target = y = scroller.scrollTop;
      root.classList.remove('rx-smoothing');
    }
    function nested(e) {
      let el = e.target && e.target.nodeType === 1 ? e.target : e.target?.parentElement;
      while (el && el !== document.body && el !== root) {
        if (el.matches('textarea, select, input, [contenteditable="true"], dialog, .menu-panel')) return true;
        const oy = getComputedStyle(el).overflowY;
        if ((oy === 'auto' || oy === 'scroll') && el.scrollHeight > el.clientHeight + 2) return true;
        el = el.parentElement;
      }
      return false;
    }
    function animateWheel(now) {
      wheelRAF = 0;
      if (reduced.matches || document.body.classList.contains('loading') ||
          document.querySelector('dialog[open]')) { stop(); return; }
      const dt = previous ? Math.min(40, now - previous) : 16;
      previous = now;
      target = clamp(target);
      const remaining = target - y;
      if (Math.abs(remaining) < .75) {
        scroller.scrollTop = Math.round(target);
        stop();
        return;
      }
      // Frame-rate independent easing. Do not reset on layout/scroll events.
      y += remaining * (1 - Math.exp(-dt / 135));
      scroller.scrollTop = Math.round(clamp(y));
      wheelRAF = requestAnimationFrame(animateWheel);
    }
    function onWheel(e) {
      if (!e.cancelable || e.defaultPrevented || e.ctrlKey || e.metaKey ||
          e.shiftKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY) ||
          reduced.matches || document.body.classList.contains('loading') ||
          document.querySelector('dialog[open]') || nested(e)) {
        stop(); return;
      }
      const delta = e.deltaY * (e.deltaMode === 1 ? 16 :
        e.deltaMode === 2 ? window.innerHeight : 1);
      const direction = Math.sign(delta);
      if (!wheelRAF || direction !== lastDirection) {
        y = target = scroller.scrollTop;
        previous = 0;
      }
      const next = clamp(target + delta);
      if (!wheelRAF && Math.abs(next - y) < .5) return;
      e.preventDefault();
      handled++;
      root.classList.add('rx-smoothing');
      lastDirection = direction; target = next;
      if (!wheelRAF) wheelRAF = requestAnimationFrame(animateWheel);
    }
    // Capture at document level; explicit passive:false lets Chrome cancel
    // the default wheel jump. No virtual scrolling or transformed body.
    document.addEventListener('wheel', onWheel, {capture: true, passive: false});
    window.addEventListener('pointerdown', stop, {passive: true});
    window.addEventListener('touchstart', stop, {passive: true});
    window.addEventListener('keydown', stop);
    window.addEventListener('hashchange', stop);
    window.addEventListener('resize', stop, {passive: true});
    window.addEventListener('blur', stop);
    reduced.addEventListener?.('change', stop);

    /* Cursor ------------------------------------------------------------- */
    const cursor = document.createElement('div');
    cursor.id = 'rx-cursor-v22';
    cursor.setAttribute('aria-hidden', 'true');
    cursor.innerHTML = '<span class="rx-cursor-core"></span><span class="rx-cursor-ring"></span>';
    document.body.appendChild(cursor);
    let tx = 0, ty = 0, cx = 0, cy = 0, cursorRAF = 0, cursorTime = 0;
    let visible = false, moves = 0;

    function renderCursor() {
      // Center the follower below and to the right of the native arrow.
      cursor.style.transform = `translate3d(${cx + 7}px,${cy + 9}px,0)`;
    }
    function hide() {
      visible = false;
      cursor.classList.remove('is-visible', 'is-link', 'is-down');
      if (cursorRAF) cancelAnimationFrame(cursorRAF);
      cursorRAF = 0; cursorTime = 0;
    }
    function follow(now) {
      cursorRAF = 0;
      if (!visible) return;
      const dt = cursorTime ? Math.min(40, now - cursorTime) : 16;
      cursorTime = now;
      const dx = tx - cx, dy = ty - cy;
      if (reduced.matches || Math.hypot(dx, dy) < .25) {
        cx = tx; cy = ty; renderCursor(); cursorTime = 0; return;
      }
      const k = 1 - Math.exp(-dt / 58);
      cx += dx * k; cy += dy * k;
      renderCursor();
      cursorRAF = requestAnimationFrame(follow);
    }
    function pointer(e) {
      // Detect a real mouse/pen at runtime, not the device's primary pointer
      // capability (Windows laptops with a touch screen can report coarse).
      if (e.pointerType === 'touch') { hide(); return; }
      if (document.body.classList.contains('loading') ||
          document.querySelector('dialog[open]')) { hide(); return; }
      moves++;
      tx = e.clientX; ty = e.clientY;
      if (!visible) {
        cx = tx; cy = ty; visible = true;
        renderCursor(); cursor.classList.add('is-visible');
      }
      cursor.classList.toggle('is-link',
        !!e.target?.closest?.('a,button,input,summary,.ev,.gt,[role="button"]'));
      if (!cursorRAF) cursorRAF = requestAnimationFrame(follow);
    }
    window.addEventListener('pointermove', pointer, {passive: true});
    // Older browsers also get mousemove support.
    if (!('PointerEvent' in window)) window.addEventListener('mousemove', pointer, {passive: true});
    window.addEventListener('pointerdown', e => {
      if (e.pointerType === 'touch') hide();
      else cursor.classList.add('is-down');
    }, {passive:true});
    window.addEventListener('pointerup', () => cursor.classList.remove('is-down'), {passive:true});
    document.documentElement.addEventListener('pointerleave', hide);
    document.addEventListener('visibilitychange', () => { if (document.hidden) hide(); });
    window.addEventListener('blur', hide);

    // A useful diagnostic, not a visible debug panel on the site.
    window.ReflexonsMotionV22 = {
      status: () => ({
        version: '22', reducedMotion: reduced.matches,
        wheelEventsHandled: handled, pointerMoves: moves,
        cursorVisible: visible,
        pageScroll: scroller.scrollTop,
        loading: document.body.classList.contains('loading')
      })
    };
    console.info('[Reflexons] Motion V22 ready');
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, {once:true});
  } else start();
})();
(function () {
  // Turn effects on/off here
  const FX = {cursor: false, magnetic: false, spotlight: false, bands: true, bandMotion: false, progress: true};
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const $ = id => document.getElementById(id);
  const pad = n => String(n).padStart(2, '0');
  const MON = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
  // TEST TRICK: open index.html?today=2027-02-27 to pretend it is that day
  const NOW = () => { const p = new URLSearchParams(location.search).get('today'); return p ? new Date(p + 'T10:00:00+05:30') : new Date(); };

  /* 2. Scroll reveals */
  if (!reduce && 'IntersectionObserver' in window) {
    const sel = '.index li,.regGrid .rg,.reunion h2,.reunion .lead,.tm,#alumniBtn,.schedule h2,.schedule .lead,.dayTabs,.blk h2,.blk .lead,.sub,.gt,.cm,.spNow .plate,.faq details,.cForm,.cInfo,.map,.fRow>div';
    const els = [...new Set(document.querySelectorAll(sel))].filter(el => !el.hidden && !el.closest('[hidden]'));
    document.documentElement.classList.add('js');
    els.forEach(el => {
      el.classList.add('rv');
      const sibs = [...el.parentElement.children].filter(x => x.classList.contains('rv'));
      el.style.setProperty('--d', Math.min(sibs.indexOf(el), 8) * 70 + 'ms');
    });
    const rio = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target; el.classList.add('in'); rio.unobserve(el);
      setTimeout(() => { el.classList.remove('rv', 'in'); el.style.removeProperty('--d'); }, 1500);
    }), {threshold: .12, rootMargin: '0px 0px -6% 0px'});
    els.forEach(el => rio.observe(el));
  }

  /* 5. Live fest features */
  const YEAR = Number.isFinite(FEST_DATE.getTime()) ? FEST_DATE.getFullYear() : 2027;
  function range(e) {
    const m = e.d.match(/([A-Za-z]{3})\w*\s+(\d+)(?:\s*-\s*(\d+))?/); if (!m) return null;
    const mo = MON.indexOf(m[1].toLowerCase()); if (mo < 0) return null;
    const t = e.tm && e.tm.match(/(\d+):(\d+)\s*(AM|PM)/i);
    const startTime = t ? pad(+t[1] % 12 + (t[3].toUpperCase() === 'PM' ? 12 : 0)) + ':' + pad(+t[2]) : '00:00';
    const s = new Date(YEAR + '-' + pad(mo+1) + '-' + pad(+m[2]) + 'T' + startTime + ':00+05:30');
    const en = new Date(YEAR + '-' + pad(mo+1) + '-' + pad(+(m[3] || m[2])) + 'T23:59:59+05:30');
    return {s, en};
  }
  function status(e) {
    if (!REFLEXONS.scheduleConfirmed) return {k: '?'};
    const r = range(e); if (!r) return {k: '?'};
    const n = NOW();
    return n < r.s ? {k: 'up', ms: r.s - n, r} : n <= r.en ? {k: 'live', r} : {k: 'done', r};
  }

  // badges on event cards (TODAY / IN n DAYS / ENDED)
  const grid = $('grid');
  function decorate() {
    grid.querySelectorAll('.ev').forEach(c => {
      if (c.dataset.lv) return; c.dataset.lv = 1;
      const s = status(EVENTS[+c.dataset.i]); let t = '';
      if (s.k === 'live') t = '<span class="lv live">TODAY</span>';
      else if (s.k === 'done') { c.classList.add('past'); t = '<span class="lv done">ENDED</span>'; }
      else if (s.k === 'up' && s.ms < 7 * 864e5) { const d = Math.max(1, Math.ceil(s.ms / 864e5)); t = `<span class="lv soon">IN ${d} DAY${d > 1 ? 'S' : ''}</span>`; }
      if (t) c.insertAdjacentHTML('beforeend', t);
    });
  }
  new MutationObserver(decorate).observe(grid, {childList: true, subtree: true}); decorate();

  // "Next up" line in the hero
  function nextUp() {
    const el = $('nextUp'); if (!el) return;
    if (!REFLEXONS.scheduleConfirmed) { el.textContent = 'Programme and registrations will be announced here.'; return; }
    const list = EVENTS.map(e => ({e, s: status(e)})).filter(x => x.s.k === 'up' || x.s.k === 'live');
    const live = list.filter(x => x.s.k === 'live');
    if (live.length) { el.innerHTML = `<b class="dotlive"></b>On today’s schedule: <b>${live.map(x => x.e.t).join(', ')}</b>`; return; }
    list.sort((a, b) => a.s.r.s - b.s.r.s);
    const n = list[0]; if (!n) { el.style.display = 'none'; return; }
    const d = Math.ceil(n.s.ms / 864e5);
    el.innerHTML = `Next up: <b>${n.e.t}</b> · ${n.e.d} · ${d <= 1 ? 'within a day' : 'in ' + d + ' days'}`;
  }
  nextUp(); setInterval(nextUp, 60000);

  // countdown inside the event popup
  let cdT;
  const baseOpen = window.openEv;
  const openCore = function (i) {
    baseOpen(i);
    if (!REFLEXONS.scheduleConfirmed) return;
    const e = EVENTS[i], dl = document.querySelector('#evBody .mtxt dl'); if (!dl) return;
    dl.insertAdjacentHTML('afterend', '<div class="evcd" id="evcd"></div>');
    const upd = () => {
      const s = status(e), el = $('evcd'); if (!el) return;
      if (s.k === 'up') { const d = s.ms; el.innerHTML = `Starts in <b>${Math.floor(d / 864e5)}d ${pad(Math.floor(d / 36e5) % 24)}h ${pad(Math.floor(d / 6e4) % 60)}m ${pad(Math.floor(d / 1e3) % 60)}s</b>`; }
      else if (s.k === 'live') el.innerHTML = '<b class="dotlive"></b>Scheduled for today';
      else if (s.k === 'done') el.textContent = 'This event has ended';
      else el.remove();
    };
    clearInterval(cdT); upd(); cdT = setInterval(upd, 1000);
  };

  // card -> popup morph (View Transitions API; falls back to a plain open)
  const vt = document.startViewTransition ? fn => document.startViewTransition(fn) : null;
  let lastI = -1;
  window.openEv = function (i) {
    lastI = i;
    const pic = document.querySelector(`.ev[data-i="${i}"] .pic`);
    const run = () => {
      if (pic) pic.style.viewTransitionName = '';
      openCore(i);
      const mp = document.querySelector('#evBody .mpic'); if (mp && vt) mp.style.viewTransitionName = 'evpic';
    };
    if (vt && pic && !reduce) { pic.style.viewTransitionName = 'evpic'; vt(run); } else run();
  };
  function closeEv() {
    const m = $('evModal'); if (!m.open) return;
    const mp = document.querySelector('#evBody .mpic'), pic = document.querySelector(`.ev[data-i="${lastI}"] .pic`);
    if (vt && mp && pic && !reduce) {
      mp.style.viewTransitionName = 'evpic';
      const t = vt(() => { mp.style.viewTransitionName = ''; m.close(); pic.style.viewTransitionName = 'evpic'; });
      t.finished.finally(() => { pic.style.viewTransitionName = ''; });
    } else m.close();
  }
  $('evClose').onclick = closeEv;
  $('evModal').addEventListener('cancel', e => { e.preventDefault(); closeEv(); });
  $('evModal').addEventListener('click', e => { if (e.target === $('evModal')) { e.stopImmediatePropagation(); closeEv(); } }, true);
  $('evModal').addEventListener('close', () => clearInterval(cdT));

  // schedule: mark and open today's tab
  const tabs = $('dayTabs');
  if (tabs && REFLEXONS.scheduleConfirmed) {
    [...tabs.children].forEach(b => { const r = range({d: b.dataset.d}), n = NOW(); if (r && n >= r.s && n <= r.en) b.classList.add('today'); });
    const t = tabs.querySelector('.today'); if (t) t.click();
  }
  /* 6. Animated counters (stats strip) */
  if (!reduce && 'IntersectionObserver' in window) {
    document.querySelectorAll('.stats b').forEach(el => {
      const to = +el.textContent; el.textContent = '0';
      new IntersectionObserver((es, o) => {
        if (!es[0].isIntersecting) return; o.disconnect();
        const t0 = performance.now();
        (function f2(t) { const k = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f2); })(t0);
      }).observe(el);
    });
  }
  /* 7. Hero spotlight, scroll-linked text bands, progress bar */
  const hero = $('home'), spot = document.querySelector('.spot');
  if (fine && !reduce && FX.spotlight && spot) {
    spot.classList.add('on');
    hero.addEventListener('mousemove', e => { const r = hero.getBoundingClientRect(); spot.style.setProperty('--sx', e.clientX - r.left + 'px'); spot.style.setProperty('--sy', e.clientY - r.top + 'px'); });
  }
  const bands = [...document.querySelectorAll('.bb')], prog = document.createElement('div');
  prog.className = 'prog'; if (FX.progress) document.body.appendChild(prog);
  if (!FX.bands) document.querySelector('.bigband').remove();
  let ticking = false;
  function onScroll() {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    if (!reduce && FX.bands && FX.bandMotion) bands.forEach((b, k) => { const r = b.getBoundingClientRect(), p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; b.style.translate = `${p * innerWidth * .22 * (k % 2 ? -1 : 1)}px 0`; });
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, {passive: true});
  onScroll();
})();