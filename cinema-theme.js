/* REFLEXONS '27 | Crimson cinema theme
   Optional theme layer. Add this script before </head> in index.html.
   Remove that one script tag to restore the previous violet theme.
   No existing event data, links, media, layout or scrolling code is replaced. */
(function () {
  'use strict';
  if (document.getElementById('reflexons-crimson-cinema')) return;

  const css = document.createElement('style');
  css.id = 'reflexons-crimson-cinema';
  css.textContent = `
    html:root {
      --bg:#111113; --bg-deep:#09090b; --panel:#19191c;
      --panel-raised:#242428; --accent:#ff505e;
      --accent-strong:#d9233b; --accent-soft:#ffc4c8;
      --secondary:#f48b91; --text:#f7f5f4; --muted:#c2bdc0;
      --line:#ffffff22; --line-strong:#ff687864;
      --cinema-border:#ffffff22;
      --cinema-grain:
        radial-gradient(circle,#ffffff0c .45px,transparent .75px),
        radial-gradient(circle,#ffffff08 .5px,transparent .8px);
    }
    html body { background:var(--bg-deep); color:var(--text); }
    html body > .rh-aurora {
      background:#111113!important;
      border-color:#ffffff16;
    }
    /* Replace the existing purple aurora with a dark crimson light wash.
       Keep the same compositor-friendly motion and background controls. */
    html body > .rh-aurora::before {
      inset:-15%;
      background:
        radial-gradient(ellipse at 4% 42%,#ae142739 0%,#54091520 22%,transparent 47%),
        radial-gradient(ellipse at 96% 74%,#d9233b39 0%,#6a0a1928 20%,transparent 46%),
        radial-gradient(ellipse at 59% 0%,#5b171829,transparent 48%),
        linear-gradient(125deg,#09090b,#141417 52%,#0a0a0d);
      opacity:1;
      animation:rxCrimsonLight 12s ease-in-out infinite alternate!important;
    }
    html body > .rh-aurora::after {
      background-image:var(--cinema-grain),
        linear-gradient(180deg,#0a0a0c40,transparent 30%,transparent 74%,#08080b65);
      background-size:5px 7px,9px 11px,100% 100%;
      background-position:0 0,2px 3px,0 0;
      opacity:.9;
    }
    @keyframes rxCrimsonLight {
      from {transform:translate3d(-5%,-3%,0) rotate(-2deg) scale(1.04);}
      to {transform:translate3d(7%,5%,0) rotate(3deg) scale(1.12);}
    }
    html body.motion-paused > .rh-aurora::before {
      animation-play-state:paused!important;
    }
    html body h2 { color:var(--text); }
    html body h2[data-n]::before { color:var(--accent); }
    html body .opening-screen .top,
    html body .opening-screen .top.solid {
      background:rgba(12,12,15,.77); border-bottom:1px solid #ffffff20;
      box-shadow:0 6px 25px #0004;
    }
    html body .menu-panel { background:#18181b; border-color:#ff687860; }
    html body .dock { background:#141416ed; border-color:#ffffff30; }
    html body .dock.social a.social-link:hover { box-shadow:0 0 18px #e7354530; }
    html body .brand-v5 strong { background:var(--accent); color:#0c080a; }
    html body .reg, html body .cta:not(.ghost) {
      background:var(--accent); color:#10090a; border-color:transparent;
      box-shadow:none;
    }
    html body .reg:hover, html body .cta:not(.ghost):hover {
      background:#ffc4c8; color:#10090a;
    }
    html body .cta.ghost, html body .ghostBtn {
      color:#f7f5f4; border-color:#ffffff40; background:#19191b99;
    }
    html body .cta.ghost:hover, html body .ghostBtn:hover {
      border-color:var(--accent); background:#47161d;
    }
    html body .hero {
      background:radial-gradient(ellipse at 90% 30%,#54121e,#140c12 45%,#09090b 80%);
    }
    html body .hero .bgv.on { opacity:.88; filter:saturate(.78) contrast(1.07); }
    html body .hero .shade {
      background:
        linear-gradient(90deg,#09090bf5 0%,#111013c7 38%,#22101462 72%,#48101655 100%),
        linear-gradient(0deg,#09090b 0%,#09090b45 22%,transparent 62%);
    }
    /* Original Reflexons composition with an editorial red year accent. */
    html body .hero h1 #title {
      text-shadow:0 6px 36px #000b;
      color:#f9f7f5;
    }
    html body .hero h1 em {
      background:var(--accent); color:#0d090a;
      border-color:#0d090a; box-shadow:0 0 0 .025em var(--accent),.04em .05em 0 #72121e;
      transform:rotate(-1deg);
    }
    html body .hero .stripe {
      background:linear-gradient(90deg,#ff505e 0%,#d9233b 50%,transparent);
    }
    html body .hero .count>div {
      background:#101012d9; border-color:#ffffff28; border-top-color:#ff505e;
      box-shadow:0 5px 22px #0005;
    }
    html body .hero .count b { color:#fff; }
    html body .hero .tag { color:#ffc4c8; }
    html body .hero .vbtn { background:#171719dd; }
    html body .about-fest {
      background:linear-gradient(140deg,#1e1e21,#121214);
      border-color:#ffffff2a; box-shadow:0 14px 36px #0005;
    }
    html body .announcement { background:#131316; border-left-color:var(--accent); }
    html body .index a:hover { background:linear-gradient(90deg,#c927391d,transparent); }
    html body .marquee {
      background:#ff505e; color:#10090a;
    }
    html body .marquee .track em { color:#381016; }
    html body .stats b { color:var(--accent); }
    html body #search, html body .faqS,
    html body .cForm input:not([type="hidden"]), html body .cForm select,
    html body .cForm textarea {
      background:#151517;color:#f7f5f4;border-color:#ffffff35;
    }
    html body input::placeholder, html body textarea::placeholder { color:#aaa5a8; }
    html body .ev, html body .tl, html body .mtxt { --c:var(--accent)!important; }
    html body .grid .ev {
      background:#19191c; border-color:#ffffff30; border-radius:9px;
    }
    html body .grid .ev:hover, html body .grid .ev:focus-visible {
      border-color:var(--accent); box-shadow:0 10px 26px #9b112828;
    }
    html body .ev .pic, html body .ev.no-poster .pic {
      background:radial-gradient(ellipse at 100% 0%,#a8202e42,transparent 72%),
        linear-gradient(160deg,#242428,#111114);
    }
    html body .ev .pic img { filter:saturate(.88) contrast(1.04); }
    html body .ev .stub { background:#121214e8;border-color:#ffffff30;border-top-color:var(--accent); }
    html body .ev .info { background:linear-gradient(transparent,#111113df 42%,#111113); }
    html body .ev.no-poster .info { background:none; }
    html body .ev .info small { color:var(--accent-soft); }
    html body #evModal, html body #evClose {
      background:#1a1a1d; border-color:#ff687864;
    }
    html body #evModal::backdrop, html body #lb::backdrop { background:#050507e6; }
    /* Festival statement: crisp type, red emphasis, spacious but compact. */
    html body > .bigband { padding-block:clamp(28px,4.8vw,66px); }
    html body .bigband .b1 { color:#f7f5f4; }
    html body .bigband .b2 { color:var(--accent); opacity:1; }

    /* Reunion — old and upgraded layouts both supported. */
    html body #reunion .archive-panel.tm,
    html body #reunion .reunion-invite {
      background:linear-gradient(140deg,#222225,#111113);
      border-color:#ffffff32; box-shadow:0 14px 42px #0007;
    }
    html body #reunion .reunion-invite { border-top:2px solid var(--accent); }
    html body #reunion .yearBig {
      color:#ff6370; background:none; -webkit-background-clip:border-box;
      background-clip:border-box; text-shadow:none;
    }
    html body #reunion #yearRange { accent-color:var(--accent); }
    html body #reunion .memory { background:#19191c; }
    html body #reunion .ra-visual,
    html body #reunion .ra-image-frame,
    html body #reunion .ra-invite-photo { background:#111113; border-color:#ffffff29; }
    html body #reunion .ra-empty {
      background:radial-gradient(ellipse at 96% 100%,#a21b2b38,transparent 60%),#19191c;
    }
    html body #reunion .ra-empty::before { -webkit-text-stroke:1px #ff687840; }
    html body #reunion .ra-empty strong,
    html body #reunion .ra-invite-photo figcaption { color:var(--text); }
    html body #reunion .ra-empty p,
    html body #reunion .ra-photo-bar,
    html body #reunion .ra-dialog p { color:var(--muted); }
    html body #reunion .ra-photo-bar { border-color:#ffffff22; }
    html body #reunion .ra-invite-photo::after {
      background:linear-gradient(0deg,#101012db,transparent 45%);
    }
    html body #reunion .ra-btn { color:var(--text);background:#222225;border-color:#ffffff33; }
    html body #reunion .ra-btn:hover { background:#541820;border-color:var(--accent); }
    html body #reunion .ra-dialog { background:#131315;border-color:var(--accent); }
    html body #reunion .ra-dialog::backdrop { background:#080809ed; }

    /* Schedule: preserve every curve, loop and scroll-driven reveal. */
    html body #schedule .route-timeline .tcard {
      background:linear-gradient(135deg,#222225,#151518);
      border-color:#ffffff2e; border-top-color:var(--accent);
      box-shadow:0 10px 30px #0006;
    }
    html body #schedule .route-timeline.route-live .tl.route-reached .tcard {
      border-color:#ff68787a;box-shadow:0 10px 30px #0006,0 0 18px #a9203425;
    }
    html body #schedule .route-time span { border-color:#ffffff30;background:#ffffff0b; }
    html body #schedule .route-drawn {
      stroke:#ff6571;filter:drop-shadow(0 0 4px #d9233b);
    }
    html body #schedule .route-tip { fill:#fff1f0;filter:drop-shadow(0 0 6px #ff505e); }
    html body #schedule .route-node { background:#982939;border-color:#ff8790; }
    html body #schedule .route-node.reached {
      background:#fff1f0;box-shadow:0 0 0 4px #ff505e30,0 0 12px #ff505e;
    }
    html body #schedule .route-connector { border-top-color:#ff8790b0; }
    html body #schedule .dayTabs button.on { box-shadow:0 4px 14px #d9233b22; }

    /* Other site sections — registration, gallery, sponsors, FAQ, footer. */
    html body #register .registration-card.rg,
    html body #register .registration-card.alumni-register {
      background:radial-gradient(ellipse at 100% 0%,#b51c2b27,transparent 68%),#19191c;
      border-color:#ffffff33; border-top:2px solid var(--accent); box-shadow:0 12px 30px #0005;
    }
    html body .reg-state { background:#101012; }
    html body .reg-state.available { background:var(--accent);color:var(--bg-deep); }
    html body .gSoon, html body .empty-state,
    html body .contact-pending, html body .location-card {
      background:linear-gradient(140deg,#202023,#141416);
      border-color:#ffffff30;
    }
    html body #gallery .gt-caption { background:linear-gradient(transparent,#101012ee); }
    html body #gallery .rh-gallery-track .gt.is-loading,
    html body #gallery .rh-row .gt.is-loading {
      background:linear-gradient(120deg,#19191c,#382025,#19191c);
    }
    html body #sponsors .rh-row .plate, html body .sponsor-board .plate {
      background:linear-gradient(145deg,#262629,#171719); border-color:#ffffff35;
    }
    html body #gallery .rh-row, html body #sponsors .rh-row {
      scrollbar-color:#ff687880 #202023;
    }
    html body .rh-row-bar button {
      color:#f6f4f4; background:#212124; border-color:#ffffff44;
    }
    html body .rh-row-bar button:hover { border-color:var(--accent); }
    html body .rh-meter { background:#ffffff25; }
    html body .rh-meter span { background:var(--accent); }
    html body .team-avatar { background:#e6354520; }
    html body .foot .outline {
      color:#ffffff06; -webkit-text-stroke:1px #ff687863;
    }
    html body .prog { background:linear-gradient(90deg,#b71c33,#ff7983); }
    /* The latest cursor stays interactive but uses the crimson palette. */
    html body #rx-cursor-v22 .rx-cursor-core {
      background:#fff1f0;box-shadow:0 0 6px #ff7d89,0 0 17px #e92845;
    }
    html body #rx-cursor-v22 .rx-cursor-ring {
      border-color:#ff7783;box-shadow:0 0 10px #ff505e55;
    }
    html body .rx-pointer::before {
      background:#fff1f0;box-shadow:0 0 6px #ff7d89,0 0 16px #e92845;
    }
    html body .rx-pointer::after { border-color:#ff7783; }
    /* Existing terminal loader, now an original black/red film treatment. */
    html body #preloader {
      background:radial-gradient(ellipse at 85% 25%,#3c0f18,transparent 54%),#0b0b0d;
    }
    html body #preloader::before {
      background-image:var(--cinema-grain);
      background-size:5px 7px,9px 11px;
      mask-image:none;
    }
    html body #preloader .boot-card {
      background:#151518de; border-color:#ffffff2e;
      box-shadow:0 0 70px #c31b3020,0 20px 80px #0008;
    }
    html body #preloader .boot-terminal { background:#0d0d10; border-color:#ffffff22; }
    html body #preloader .yr span { color:#f9f7f5; text-shadow:0 0 35px #b91f353b; }
    html body #preloader .boot-progress span {
      background:linear-gradient(90deg,#b61a31,#ff535f); box-shadow:0 0 12px #ff505e75;
    }
    html body #bootPercent { color:#ff7882; }
    /* Original diagonal light sweep. Not the reference website's columns. */
    .rx-cinema-wipe {
      position:fixed; z-index:10000; top:-12vh; bottom:-12vh; left:-20vw;
      width:140vw; pointer-events:none;
      background:linear-gradient(105deg,#400910 0%,#d51e36 30%,#ff505e 63%,#6e0c1c 100%);
      transform:translateX(-120%) skewX(-14deg);
      animation:rxCinemaSweep .76s cubic-bezier(.76,0,.24,1) both;
    }
    @keyframes rxCinemaSweep {
      0% {transform:translateX(-120%) skewX(-14deg);}
      42% {transform:translateX(0) skewX(-14deg);}
      52% {transform:translateX(0) skewX(-14deg);}
      100% {transform:translateX(120%) skewX(-14deg);}
    }
    @media (max-width:900px) {
      html body .opening-screen .top,html body .opening-screen .top.solid {
        background:rgba(12,12,15,.94);
      }
    }
    @media (prefers-reduced-motion:reduce) {
      html body > .rh-aurora::before { animation:none!important; }
      .rx-cinema-wipe {display:none!important;animation:none!important;}
    }
    @media print {
      .rx-cinema-wipe {display:none!important;}
      html body > .rh-aurora::before,html body > .rh-aurora::after {display:none!important;}
    }
  `;
  document.head.appendChild(css);

  function setupEntrance() {
    const pre = document.getElementById('preloader');
    if (!pre || pre.hidden || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    let skip = false, played = false;
    const skipMotion = () => { skip=true; };
    document.getElementById('bootSkip')?.addEventListener('click',skipMotion,{capture:true,once:true});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')skip=true;});
    const observer = new MutationObserver(() => {
      if (!pre.classList.contains('done') || played) return;
      played=true; observer.disconnect();
      if (skip || document.body.classList.contains('motion-paused') ||
          matchMedia('(prefers-reduced-motion:reduce)').matches) return;
      const sweep=document.createElement('div');sweep.className='rx-cinema-wipe';
      sweep.setAttribute('aria-hidden','true');document.body.appendChild(sweep);
      const remove=()=>sweep.remove();
      sweep.addEventListener('animationend',remove,{once:true});
      setTimeout(remove,1000);
    });
    observer.observe(pre,{attributes:true,attributeFilter:['class']});
    // The original loader always controls when the page becomes usable.
    // This decorative sweep never holds or blocks the website.
    setTimeout(()=>observer.disconnect(),5000);
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',setupEntrance,{once:true});
  else setupEntrance();
})();