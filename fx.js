/* REFLEXONS '27 — V40 bounded smooth scrolling + hero text cutout.
   The website's background pause switch controls the background, not input.
   OS reduced-motion preference remains respected. No external libraries. */
(function () {
  'use strict';
  if (window.ReflexonsMotionV22) return;
  const updateTabTheme=()=>{
    const markup='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="9" fill="#df1926"/><text x="32" y="48" font-size="46" font-weight="900" text-anchor="middle" fill="#fff" font-family="Arial Black,Arial,sans-serif">R</text></svg>';
    const icon=document.querySelector('link[rel="icon"]')||document.createElement('link');
    icon.rel='icon';icon.type='image/svg+xml';
    icon.href='data:image/svg+xml,'+encodeURIComponent(markup);
    if(!icon.isConnected)document.head.appendChild(icon);
    const theme=document.querySelector('meta[name="theme-color"]');
    if(theme)theme.content='#0b0b0d';
  };
  updateTabTheme();

  function start() {
    const root = document.documentElement;
    const scroller = document.scrollingElement || root;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let scrollMax=0;
    const measureMax=()=>{scrollMax=Math.max(0,scroller.scrollHeight-scroller.clientHeight);};
    measureMax();
    const max = () => scrollMax;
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
      #rx-cursor-v22, .rx-pointer {display:none!important;}
      /* A true alpha cutout: only the heading's glyphs are masked.
         No circle element, border, overlay, glow or cursor follower. */
      html body #home h1.rx-hero-cutout.rx-hero-cutout-on {
        --rx-cutout-radius:clamp(10px,1.25vw,19px);
        --rx-cutout-mask:radial-gradient(circle at var(--rx-cutout-x,-200px) var(--rx-cutout-y,-200px),
          transparent 0,
          transparent calc(var(--rx-cutout-radius) - .65px),
          #000 var(--rx-cutout-radius));
        -webkit-mask-image:var(--rx-cutout-mask);
        mask-image:var(--rx-cutout-mask);
        -webkit-mask-repeat:no-repeat;
        mask-repeat:no-repeat;
        -webkit-mask-size:100% 100%;
        mask-size:100% 100%;
        mask-mode:alpha;
      }
      @media print {
        html body #home h1.rx-hero-cutout {-webkit-mask-image:none!important;mask-image:none!important;}
      }
    `;
    document.head.appendChild(css);

    /* Scrolling ---------------------------------------------------------- */
    // Stable, time-based easing: wheel distance is conserved, and a burst
    // never restarts an ease curve from zero velocity every few milliseconds.
    let wheelRAF=0,target=scroller.scrollTop,position=target,lastFrame=0;
    let lastInput=0,lastDirection=0,handled=0,tail=220,tau=55;
    function stop(){
      if(wheelRAF)cancelAnimationFrame(wheelRAF);
      wheelRAF=0;lastFrame=0;lastDirection=0;
      target=position=scroller.scrollTop;
      root.classList.remove('rx-smoothing');
    }
    function nested(e){
      let el=e.target&&e.target.nodeType===1?e.target:e.target?.parentElement;
      while(el&&el!==document.body&&el!==root){
        if(el.matches('textarea,select,input,[contenteditable="true"],dialog,.menu-panel'))return true;
        if(el.scrollHeight>el.clientHeight+2){
          const oy=getComputedStyle(el).overflowY;
          if(oy==='auto'||oy==='scroll')return true;
        }
        el=el.parentElement;
      }
      return false;
    }
    function animateWheel(now){
      wheelRAF=0;
      if(reduced.matches||document.body.classList.contains('loading')){stop();return;}
      const dt=Math.max(1,Math.min(50,lastFrame?now-lastFrame:16));
      lastFrame=now;
      target=clamp(target);
      // Exact finite stop: no extra travel after the wheel distance.
      if(now-lastInput>=tail||Math.abs(target-position)<.6){
        scroller.scrollTop=Math.round(target);stop();return;
      }
      position+=(target-position)*(1-Math.exp(-dt/tau));
      scroller.scrollTop=Math.round(clamp(position));
      wheelRAF=requestAnimationFrame(animateWheel);
    }
    function onWheel(e){
      if(!e.cancelable||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||
         !e.deltaY||Math.abs(e.deltaX)>=Math.abs(e.deltaY)||
         reduced.matches||document.body.classList.contains('loading')||
         document.querySelector('dialog[open]')||nested(e)){stop();return;}
      const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?window.innerHeight:1);
      if(!Number.isFinite(delta))return;
      const direction=Math.sign(delta),running=!!wheelRAF;
      if(!running||direction!==lastDirection){
        measureMax();target=position=scroller.scrollTop;
      }
      const next=clamp(target+delta);
      if(!running&&Math.abs(next-position)<.5)return;
      e.preventDefault();handled++;
      if(!running){
        root.classList.add('rx-smoothing');lastFrame=0;
      }
      target=next;lastDirection=direction;lastInput=performance.now();
      // Precision touchpads already send a stream of small deltas;
      // use a shorter tail to avoid artificial lag.
      const precise=e.deltaMode===0&&Math.abs(delta)<55;
      tau=precise?32:55;tail=precise?130:230;
      if(!running)wheelRAF=requestAnimationFrame(animateWheel);
    }
    // Capture at document level; explicit passive:false lets Chrome cancel
    // the default wheel jump. No virtual scrolling or transformed body.
    document.addEventListener('wheel', onWheel, {capture: true, passive: false});
    window.addEventListener('pointerdown', stop, {passive: true});
    window.addEventListener('touchstart', stop, {passive: true});
    window.addEventListener('keydown', stop);
    window.addEventListener('hashchange', stop);
    window.addEventListener('resize',()=>{measureMax();stop();},{passive:true});
    if('ResizeObserver' in window)new ResizeObserver(measureMax).observe(document.body);
    window.addEventListener('blur', stop);
    reduced.addEventListener?.('change', stop);

    // Keep the browser's normal arrow and link cursor; no animated follower.
    document.querySelectorAll('#rx-cursor-v22,.rx-pointer').forEach(el=>el.remove?.());
    function setupHeroCutout(){
      const title=document.querySelector('#home h1');
      if(!title)return;
      title.classList.add('rx-hero-cutout');
      let x=0,y=0,tx=0,ty=0,frame=0,last=0,active=false;
      function paint(){
        title.style.setProperty('--rx-cutout-x',x.toFixed(2)+'px');
        title.style.setProperty('--rx-cutout-y',y.toFixed(2)+'px');
      }
      function follow(now){
        frame=0;if(!active)return;
        const dt=last?Math.min(40,now-last):16;last=now;
        const dx=tx-x,dy=ty-y;
        if(reduced.matches||Math.hypot(dx,dy)<.45){x=tx;y=ty;paint();last=0;return;}
        const k=1-Math.exp(-dt/24);
        x+=dx*k;y+=dy*k;paint();frame=requestAnimationFrame(follow);
      }
      function move(e){
        if(e.pointerType==='touch'||document.body.classList.contains('loading')){leave();return;}
        const r=title.getBoundingClientRect();
        tx=e.clientX-r.left;ty=e.clientY-r.top;
        if(!active){active=true;x=tx;y=ty;paint();title.classList.add('rx-hero-cutout-on');}
        else if(reduced.matches){x=tx;y=ty;paint();}
        else if(!frame)frame=requestAnimationFrame(follow);
      }
      function leave(){
        active=false;last=0;if(frame)cancelAnimationFrame(frame);frame=0;
        title.classList.remove('rx-hero-cutout-on');
      }
      title.addEventListener('pointerenter',move,{passive:true});
      title.addEventListener('pointermove',move,{passive:true});
      title.addEventListener('pointerleave',leave,{passive:true});
      title.addEventListener('pointercancel',leave,{passive:true});
      if(!('PointerEvent' in window)){
        title.addEventListener('mouseenter',move,{passive:true});
        title.addEventListener('mousemove',move,{passive:true});
        title.addEventListener('mouseleave',leave,{passive:true});
      }
      window.addEventListener('scroll',leave,{passive:true});
      window.addEventListener('blur',leave);
      document.addEventListener('visibilitychange',()=>{if(document.hidden)leave();});
    }
    setupHeroCutout();
    window.ReflexonsMotionV22 = {
      status: () => ({
        version: '40', reducedMotion: reduced.matches,
        wheelEventsHandled: handled, pointerMoves: 0, cursorVisible: false,
        pageScroll: scroller.scrollTop,
        loading: document.body.classList.contains('loading')
      })
    };
    console.info('[Reflexons] Smooth scroll and hero cutout V40 ready');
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
    const sel = '.index li,.regGrid .rg,.tm,#alumniBtn,.dayTabs,.sub,.cm,.spNow .plate,.faq details,.cForm,.cInfo,.map,.fRow>div';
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
  let progressMax=0;
  function measureProgress() {
    progressMax=Math.max(0,document.documentElement.scrollHeight-innerHeight);
  }
  measureProgress();
  if('ResizeObserver' in window)new ResizeObserver(measureProgress).observe(document.body);
  addEventListener('resize',measureProgress,{passive:true});
  function onScroll() {
    ticking = false;
    const max = progressMax;
    prog.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    if (!reduce && FX.bands && FX.bandMotion) bands.forEach((b, k) => { const r = b.getBoundingClientRect(), p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; b.style.translate = `${p * innerWidth * .22 * (k % 2 ? -1 : 1)}px 0`; });
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, {passive: true});
  onScroll();
})();