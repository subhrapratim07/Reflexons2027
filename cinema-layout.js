/* REFLEXONS '27 | Cinematic redesign (theme + editorial layout)
   Add this script before </head> in index.html, replacing cinema-theme.js.
   Removing that one script tag restores the previous layout.
   Event data, links and existing media are retained. */
(function () {
  'use strict';
  if (document.getElementById('reflexons-crimson-cinema')) return;

  const css = document.createElement('style');
  css.id = 'reflexons-crimson-cinema';
  css.textContent = `
    html:root {
      --bg:#111113; --bg-deep:#09090b; --panel:#19191c;
      --panel-raised:#242428; --accent:#df1926;
      --accent-strong:#b1101c; --accent-soft:#ffc8c6;
      --secondary:#e68d8f; --text:#f7f5f4; --muted:#c2bdc0;
      --line:#ffffff22; --line-strong:#bf283164;
      --cinema-border:#ffffff22;
      --cinema-grain:url('data:image/png;base64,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');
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
        radial-gradient(ellipse at 4% 42%,#8b101821 0%,#42090b10 22%,transparent 47%),
        radial-gradient(ellipse at 96% 74%,#a00d171d 0%,#48080b18 20%,transparent 46%),
        radial-gradient(ellipse at 59% 0%,#5b171829,transparent 48%),
        linear-gradient(125deg,#09090b,#111113 52%,#0a0a0d);
      opacity:1;
      animation:rxCrimsonLight 12s ease-in-out infinite alternate!important;
    }
    html body > .rh-aurora::after {
      background-image:var(--cinema-grain),
        linear-gradient(180deg,#0a0a0c40,transparent 30%,transparent 74%,#08080b65);
      background-size:512px 512px,100% 100%;
      background-position:0 0,0 0;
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
    html body .menu-panel { background:#18181b; border-color:#bf283160; }
    html body .dock { background:#141416ed; border-color:#ffffff30; }
    html body .dock.social a.social-link:hover { box-shadow:0 0 18px #e7354530; }
    html body .brand-v5 strong { background:var(--accent); color:#fff; }
    html body .reg, html body .cta:not(.ghost) {
      background:var(--accent); color:#fff; border-color:transparent;
      box-shadow:none;
    }
    html body .reg:hover, html body .cta:not(.ghost):hover {
      background:#ffc8c6; color:#10090a;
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
      background:linear-gradient(90deg,#df1926 0%,#b1101c 50%,transparent);
    }
    html body .hero .count>div {
      background:#101012d9; border-color:#ffffff28; border-top-color:#df1926;
      box-shadow:0 5px 22px #0005;
    }
    html body .hero .count b { color:#fff; }
    html body .hero .tag { color:#ffc8c6; }
    html body .hero .vbtn { background:#171719dd; }
    html body .about-fest {
      background:linear-gradient(140deg,#1e1e21,#121214);
      border-color:#ffffff2a; box-shadow:0 14px 36px #0005;
    }
    html body .announcement { background:#131316; border-left-color:var(--accent); }
    html body .index a:hover { background:linear-gradient(90deg,#c927391d,transparent); }
    html body .marquee {
      background:#b7101b; color:#fff;
    }
    html body .marquee .track em { color:#ffe2df; }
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
      background:#1a1a1d; border-color:#bf283164;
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
      color:#e3323a; background:none; -webkit-background-clip:border-box;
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
    html body #reunion .ra-empty::before { -webkit-text-stroke:1px #bf283140; }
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
      border-color:#bf28317a;box-shadow:0 10px 30px #0006,0 0 18px #a9203425;
    }
    html body #schedule .route-time span { border-color:#ffffff30;background:#ffffff0b; }
    html body #schedule .route-drawn {
      stroke:#e12c35;filter:drop-shadow(0 0 4px #b1101c);
    }
    html body #schedule .route-tip { fill:#fff1f0;filter:drop-shadow(0 0 6px #df1926); }
    html body #schedule .route-node { background:#982939;border-color:#ed656b; }
    html body #schedule .route-node.reached {
      background:#fff1f0;box-shadow:0 0 0 4px #df192630,0 0 12px #df1926;
    }
    html body #schedule .route-connector { border-top-color:#ed656bb0; }
    html body #schedule .dayTabs button.on { box-shadow:0 4px 14px #b1101c22; }

    /* Other site sections — registration, gallery, sponsors, FAQ, footer. */
    html body #register .registration-card.rg,
    html body #register .registration-card.alumni-register {
      background:radial-gradient(ellipse at 100% 0%,#b51c2b27,transparent 68%),#19191c;
      border-color:#ffffff33; border-top:2px solid var(--accent); box-shadow:0 12px 30px #0005;
    }
    html body .reg-state { background:#101012; }
    html body .reg-state.available { background:var(--accent);color:#fff; }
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
      scrollbar-color:#bf283180 #202023;
    }
    html body .rh-row-bar button {
      color:#f6f4f4; background:#212124; border-color:#ffffff44;
    }
    html body .rh-row-bar button:hover { border-color:var(--accent); }
    html body .rh-meter { background:#ffffff25; }
    html body .rh-meter span { background:var(--accent); }
    html body .team-avatar { background:#e6354520; }
    html body .foot .outline {
      color:#ffffff06; -webkit-text-stroke:1px #bf283163;
    }
    html body .prog { background:linear-gradient(90deg,#b71c33,#ef5259); }
    /* The latest cursor stays interactive but uses the crimson palette. */
    html body #rx-cursor-v22 .rx-cursor-core {
      background:#fff1f0;box-shadow:0 0 6px #ee454c,0 0 17px #c90c1b;
    }
    html body #rx-cursor-v22 .rx-cursor-ring {
      border-color:#ee454c;box-shadow:0 0 10px #df192655;
    }
    html body .rx-pointer::before {
      background:#fff1f0;box-shadow:0 0 6px #ee454c,0 0 16px #c90c1b;
    }
    html body .rx-pointer::after { border-color:#ee454c; }
    /* Existing terminal loader, now an original black/red film treatment. */
    html body #preloader {
      background:radial-gradient(ellipse at 85% 25%,#3c0f18,transparent 54%),#0b0b0d;
    }
    html body #preloader::before {
      background-image:var(--cinema-grain);
      background-size:512px 512px;
      mask-image:none;
    }
    html body #preloader .boot-card {
      background:#151518de; border-color:#ffffff2e;
      box-shadow:0 0 70px #c31b3020,0 20px 80px #0008;
    }
    html body #preloader .boot-terminal { background:#0d0d10; border-color:#ffffff22; }
    html body #preloader .yr span { color:#f9f7f5; text-shadow:0 0 35px #b91f353b; }
    html body #preloader .boot-progress span {
      background:linear-gradient(90deg,#b61a31,#df1926); box-shadow:0 0 12px #df192675;
    }
    html body #bootPercent { color:#e72c35; }
    /* Original diagonal light sweep. Not the reference website's columns. */
    .rx-cinema-wipe {
      position:fixed; z-index:10000; top:-12vh; bottom:-12vh; left:-20vw;
      width:140vw; pointer-events:none;
      background:linear-gradient(105deg,#400910 0%,#c8101c 30%,#df1926 63%,#650910 100%);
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


})();

/* REFLEXONS '27 — editorial cinema layout
   This file includes the crimson theme above. Load only this file before </head>.
   The original section IDs, countdown, data files and interactions stay intact. The hero video is moved to the film section. */
(function () {
  'use strict';
  if (document.getElementById('rx-editorial-layout')) return;
  const css = document.createElement('style');
  css.id = 'rx-editorial-layout';
  css.textContent = `
    html body.rx-editorial {
      --rx-ink:#0b0b0d;
      --rx-paper:#f6f4f0;
      --rx-red:#df1926;
      --rx-sans:Arial,Helvetica,sans-serif;
      background:var(--rx-ink);
    }
    html body.rx-editorial::before {
      background:radial-gradient(ellipse at 5% 15%,#55070b26,transparent 43%),
        radial-gradient(ellipse at 90% 80%,#59080d22,transparent 48%),
        #0b0b0d;
    }
    html body.rx-editorial .opening-screen .top {
      background:#0b0b0dc0;
      border-bottom-color:#ffffff1f;
    }
    html body.rx-editorial .brand-v5 {
      font-family:var(--rx-sans); font-weight:900; letter-spacing:-.06em;
    }
    html body.rx-editorial .opening-screen #home.hero {
      display:grid; align-items:center; min-height:calc(100svh - var(--nav-height,68px));
      padding:clamp(22px,3.5vh,46px) var(--side);
      background:radial-gradient(ellipse at 3% 55%,#450e1c63,transparent 47%),
        radial-gradient(ellipse at 96% 10%,#44111b38,transparent 40%),var(--rx-ink);
      isolation:isolate;
    }
    html body.rx-editorial #home .hero-in {
      width:100%;max-width:var(--content,1160px);container-type:inline-size;
      display:flex;flex-direction:column;gap:clamp(12px,2.2vh,24px);
      animation:none;transform:none;
    }
    .rx-hero-heading { min-width:0; }
    html body.rx-editorial #home .rx-hero-kicker {
      display:flex;justify-content:space-between;align-items:center;gap:12px;
      font:600 11px/1.4 var(--rx-sans);letter-spacing:.075em;
      text-transform:uppercase;color:#c6c2c2;
      padding-bottom:10px;border-bottom:1px solid #ffffff2b;
    }
    html body.rx-editorial #home .tag {
      font:600 11px/1.4 var(--rx-sans);letter-spacing:.075em;
      text-transform:uppercase;color:#e2dedc;margin:0;padding:0;background:none;
    }
    html body.rx-editorial #home h1 {
      display:flex; flex-wrap:nowrap;justify-content:space-between;align-items:baseline;
      gap:.12em; margin:12px 0 0; width:100%;
      font:900 clamp(2rem,10.2vw,9.7rem)/.88 var(--rx-sans);
      font-size:clamp(2rem,12.4cqw,10rem);
      letter-spacing:-.085em;text-transform:uppercase;white-space:nowrap;
    }
    html body.rx-editorial #home h1 #title {
      color:var(--rx-paper);text-shadow:none;filter:none;
      transform:none;letter-spacing:inherit;
    }
    html body.rx-editorial #home h1 em {
      color:var(--rx-red);background:none;border:0;padding:0;
      box-shadow:none;text-shadow:none;transform:none;filter:none;
      font:inherit;letter-spacing:-.09em;
    }
    .rx-hero-footer {
      display:grid;grid-template-columns:minmax(0,1fr) auto;
      align-items:center;gap:16px;padding:12px 0 0;border-top:1px solid #ffffff25;
    }
    .rx-time-block { min-width:0; }
    html body.rx-editorial #home .date-note {
      font:500 11px/1.4 var(--rx-sans);color:#c6c2c2;margin:0 0 6px;
    }
    html body.rx-editorial #home .count {
      display:flex;gap:clamp(10px,2vw,26px);margin:0;flex-wrap:nowrap;
    }
    html body.rx-editorial #home .count>div {
      background:none;border:0;border-radius:0;box-shadow:none;
      min-width:0;padding:0;text-align:left;
    }
    html body.rx-editorial #home .count b {
      font:800 clamp(1.35rem,2.5vw,2.25rem)/1 var(--rx-sans);
      color:var(--rx-paper);letter-spacing:-.05em;font-variant-numeric:tabular-nums;
    }
    html body.rx-editorial #home .count small { color:#aaa6a6;font-size:10px; }
    html body.rx-editorial #home .ctas { margin:0;gap:8px;justify-content:flex-end; }
    html body.rx-editorial #home .ctas .cta {
      min-height:42px;min-width:0;border-radius:2px;box-shadow:none;
      padding:10px 18px;font:700 .85rem/1.3 var(--rx-sans);
    }
    .rx-about-visual,.rx-band-visual {
      position:relative;overflow:hidden;min-width:0;margin:0;
      background:#17171a;border:1px solid #ffffff21;
    }
    .rx-about-visual img,.rx-band-visual img {
      display:block;width:100%;height:100%;object-fit:cover;
      filter:saturate(.82) contrast(1.06);
    }
    .rx-about-visual::after,.rx-band-visual::after {
      content:"";position:absolute;inset:0;pointer-events:none;
      background:linear-gradient(135deg,#af102215,transparent 55%,#09090b25);
    }
    html body.rx-editorial #explore .explore-layout {
      display:grid;grid-template-columns:minmax(0,1.08fr) minmax(0,1fr);
      align-items:center;gap:clamp(20px,4vw,64px);max-width:var(--content,1160px);
    }
    .rx-about-visual { aspect-ratio:4/3; }
    html body.rx-editorial #explore .about-fest {
      background:none;border:0;box-shadow:none;padding:0;border-radius:0;
    }
    html body.rx-editorial #explore .about-fest h2 {
      font:900 clamp(2rem,4.35vw,4.4rem)/.98 var(--rx-sans);
      letter-spacing:-.055em;text-transform:uppercase;margin:12px 0 18px;
    }
    html body.rx-editorial #explore .about-fest .eyebrow {color:var(--rx-red);}
    html body.rx-editorial #explore .index {
      grid-column:1/-1;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));
      gap:0;margin:0;padding:0;border-block:1px solid #ffffff24;
    }
    html body.rx-editorial #explore .index li { border:0;min-width:0; }
    html body.rx-editorial #explore .index a {
      display:flex;align-items:baseline;gap:9px;padding:20px 12px;
      border-right:1px solid #ffffff24;min-height:0;
    }
    html body.rx-editorial #explore .index li:last-child a {border-right:0;}
    html body.rx-editorial #explore .index .n,
    html body.rx-editorial #explore .index .m {display:none;}
    html body.rx-editorial #explore .index .t {
      font:800 clamp(.98rem,1.8vw,1.5rem)/1.15 var(--rx-sans);
      letter-spacing:-.035em;white-space:normal;
    }
    html body.rx-editorial #explore .index .ar {margin-left:auto;font-size:1rem;color:var(--rx-red);}
    html body.rx-editorial .rx-about-next {font-size:.78rem;color:var(--muted);margin:10px 0 0;}
    html body.rx-editorial > .bigband {
      padding:clamp(36px,6vw,92px) var(--side);
    }
    .rx-band-layout {
      display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.8fr);
      gap:clamp(24px,5vw,72px);align-items:center;
      max-width:var(--content,1160px);margin:auto;text-align:left;
    }
    .rx-band-visual {aspect-ratio:16/10;}
    html body.rx-editorial .bigband .bb {
      font:900 clamp(1.8rem,4.3vw,4.5rem)/1.03 var(--rx-sans);
      letter-spacing:-.055em;white-space:normal;
    }
    html body.rx-editorial .bigband .b2 {
      font-size:clamp(1.4rem,3.2vw,3.1rem);margin-top:12px;
    }
    /* Consistent editorial typography and restrained geometry throughout. */
    html body.rx-editorial section[id]:not(#explore) > h2 {
      font:900 clamp(2.1rem,5vw,4.9rem)/1 var(--rx-sans);
      letter-spacing:-.06em;text-align:left;text-transform:uppercase;
      max-width:var(--content,1160px);margin:0 auto clamp(20px,3vw,38px);
    }
    html body.rx-editorial section[id] > h2[data-n]::before {display:none;}
    html body.rx-editorial .grid .ev {border-radius:3px;}
    html body.rx-editorial .grid .ev:hover {transform:translateY(-3px);}
    html body.rx-editorial .reunion-invite h3,
    html body.rx-editorial #register h3 {
      font-family:var(--rx-sans);font-weight:900;letter-spacing:-.04em;
    }
    html body.rx-editorial .reg,html body.rx-editorial .menu-panel,html body.rx-editorial .cta {border-radius:3px;}
    .rx-visual-in {animation:rxVisualIn .8s cubic-bezier(.2,.7,.2,1) both;}
    .rx-text-in {animation:rxTextIn .65s cubic-bezier(.2,.7,.2,1) both;}
    @keyframes rxVisualIn {
      from {clip-path:inset(0 0 16% 0);transform:translateY(16px);opacity:.55;}
      to {clip-path:inset(0);transform:none;opacity:1;}
    }
    @keyframes rxTextIn {from {transform:translateY(14px);opacity:.55;}to {transform:none;opacity:1;}}
    @media(max-width:900px) {
      html body.rx-editorial #home .rx-hero-kicker {font-size:10px;}
      html body.rx-editorial .opening-screen #home.hero {
        padding-bottom:clamp(30px,5vh,70px);
      }

    }
    @media(max-width:650px) {
      html body.rx-editorial #home .hero-in {gap:14px;}
      html body.rx-editorial #home h1 {font-size:12.1cqw;letter-spacing:-.07em;}
      html body.rx-editorial #home .rx-hero-kicker {flex-wrap:wrap;gap:4px 10px;}
      html body.rx-editorial #home .tag {font-size:10px;}




      .rx-hero-footer {grid-template-columns:1fr;gap:10px;}
      html body.rx-editorial #home .ctas {justify-content:flex-start;}
      html body.rx-editorial #home .ctas .cta {padding:10px 14px;}
      html body.rx-editorial #explore .explore-layout,.rx-band-layout {grid-template-columns:1fr;}
      html body.rx-editorial #explore .index {grid-template-columns:repeat(2,minmax(0,1fr));}
      html body.rx-editorial #explore .index li:nth-child(2) a {border-right:0;}
      html body.rx-editorial #explore .index li:nth-child(-n+2) {border-bottom:1px solid #ffffff24;}
      .rx-about-visual {aspect-ratio:16/10;}
      .rx-band-visual {aspect-ratio:16/9;}
    }
    @media(prefers-reduced-motion:reduce) {


      .rx-visual-in,.rx-text-in {animation:none;}
    }
    body.motion-paused .rx-visual-in,body.motion-paused .rx-text-in {animation:none;}
    @media print {
      .rx-visual-in,.rx-text-in {animation:none!important;}


    }

    /* V2: typography-led hero and a quiet, original loading indicator. */
    html body #preloader {
      background:#0b0b0d; place-items:center; overflow:hidden;
    }
    html body #preloader::before {opacity:.6;}
    html body #preloader .boot-card {
      width:min(190px,75vw);height:116px;display:grid;place-items:center;
      padding:0;overflow:visible;background:transparent;border:0;
      box-shadow:none;border-radius:0;position:relative;
    }
    html body #preloader .boot-card::before {
      content:"";position:absolute;inset:0;pointer-events:none;
      border-top:1px solid #f8f5f0a0;border-bottom:1px solid #f8f5f0a0;
    }
    html body #preloader .boot-card::after {
      content:"";position:absolute;top:-4px;left:0;width:9px;height:9px;
      background:#df1926;border-radius:50%;box-shadow:0 0 18px #df192660;
    }
    html body #preloader .boot-title,html body #preloader .boot-layout {display:none;}
    html body #preloader .boot-footer {
      display:contents;
    }
    html body #preloader .boot-meter {
      width:100%;display:flex;flex-direction:column-reverse;align-items:center;
      gap:15px;
    }
    html body #preloader #bootPercent {
      font:900 2.1rem/1 Arial,Helvetica,sans-serif;
      color:#f6f4f0;letter-spacing:-.05em;text-align:center;
    }
    html body #preloader .boot-progress {
      height:2px;width:66%;background:#ffffff20;border-radius:0;
    }
    html body #preloader #bootSkip {
      position:absolute;top:calc(100% + 14px);left:50%;transform:translateX(-50%);
      border:0;color:#a7a4a4;background:transparent;white-space:nowrap;
      padding:4px 10px;font-size:.72rem;min-height:32px;
    }
    html body .rx-cinema-wipe {display:none!important;}
    html body.rx-editorial .opening-screen #home.hero {
      min-height:calc(100svh - var(--nav-height,68px));
      padding-block:clamp(50px,10vh,112px);
      background:
        radial-gradient(ellipse at 3% 54%,#620c1d55,transparent 37%),
        radial-gradient(ellipse at 96% 85%,#510b1a38,transparent 43%),#0b0b0d;
    }
    html body.rx-editorial #home .hero-in {gap:clamp(30px,7vh,72px);}
    html body.rx-editorial #home .rx-hero-heading {padding-block:clamp(12px,3vw,34px);}
    html body.rx-editorial #home h1 {margin-top:clamp(20px,4vw,48px);}
    html body.rx-editorial #home .rx-hero-footer {
      padding-top:22px;gap:20px;
    }
    html body.rx-editorial #home .bgv,html body.rx-editorial #home .shade {display:none;}
    html body.rx-editorial #explore .explore-layout {align-items:center;}
    html body.rx-editorial #explore .about-fest h2 {font-size:clamp(2rem,4.8vw,4.6rem);}
    .rx-about-visual,.rx-band-visual,.rx-interlude {isolation:isolate;}
    .rx-interlude {
      width:min(calc(100% - var(--side)*2),960px);
      margin:clamp(28px,5vw,64px) auto;
      aspect-ratio:16/8;overflow:hidden;position:relative;
      background:#161619;
    }
    .rx-interlude img {width:100%;height:100%;object-fit:cover;display:block;}
    .rx-about-visual img,.rx-band-visual img,.rx-interlude img {
      transition:transform .8s cubic-bezier(.2,.7,.2,1),filter .8s;
    }
    .rx-about-visual:hover img,.rx-band-visual:hover img,.rx-interlude:hover img {
      transform:scale(1.035);filter:saturate(1);
    }
    .rx-visual-in {animation:rxPhotoReveal 1.05s cubic-bezier(.2,.7,.2,1) both;}
    @keyframes rxPhotoReveal {
      from {clip-path:inset(0 48% 0 48%);transform:scale(.96);opacity:.25;}
      to {clip-path:inset(0);transform:none;opacity:1;}
    }
    .rx-text-in {animation:rxEditorialText .8s cubic-bezier(.2,.7,.2,1) both;}
    @keyframes rxEditorialText {
      from {clip-path:inset(0 0 100% 0);transform:translateY(22px);opacity:.4;}
      to {clip-path:inset(0);transform:none;opacity:1;}
    }
    html body.rx-editorial > .bigband .rx-band-layout {
      grid-template-columns:1fr;gap:clamp(22px,4vw,45px);text-align:center;
      max-width:min(100%,1040px);
    }
    html body.rx-editorial > .bigband .bb {
      font-size:clamp(2.2rem,6.4vw,6rem);line-height:1.04;
    }
    html body.rx-editorial > .bigband .b2 {font-size:clamp(1.65rem,5vw,4rem);}
    .rx-band-visual {width:min(100%,760px);margin-inline:auto;aspect-ratio:16/8;}
    @media(max-width:650px) {
      html body.rx-editorial .opening-screen #home.hero {min-height:calc(100svh - var(--nav-height,60px));}
      .rx-interlude {width:calc(100% - 36px);}
    }
    @media(prefers-reduced-motion:reduce) {
      .rx-visual-in,.rx-text-in,.rx-about-visual img,.rx-band-visual img,.rx-interlude img {
        animation:none!important;transition:none!important;
      }
    }
    body.motion-paused .rx-visual-in,body.motion-paused .rx-text-in {animation:none!important;}

    /* V3 — larger wordmark, layered photos, standalone film and unified grading. */
    html body.rx-editorial #home .hero-in {max-width:min(100%,1440px);gap:clamp(32px,8vh,90px);}
    html body.rx-editorial #home h1 {
      font-size:var(--rx-title-size,clamp(42px,14.5cqw,210px));
      justify-content:center;gap:.1em;letter-spacing:-.068em;line-height:.9;
      width:100%;max-width:none;overflow:visible;
    }
    html body.rx-editorial #home h1 #title,html body.rx-editorial #home h1 em {flex:none;}
    html body.rx-editorial #home h1 #title {color:#f6f4f0;}
    html body.rx-editorial #home h1 em {color:#df1926;}
    html body.rx-editorial .rx-feature-film {
      position:relative;padding:clamp(46px,8vw,104px) var(--side);
      background:radial-gradient(ellipse at 50% 50%,#4c101b38,transparent 70%),#0b0b0d;
      border-block:1px solid #ffffff18;overflow:hidden;
    }
    .rx-film-title {
      max-width:var(--content,1160px);margin:0 auto clamp(20px,4vw,46px);
      font:900 clamp(2rem,5.2vw,5rem)/1 var(--rx-sans);
      letter-spacing:-.055em;text-align:center;
    }
    .rx-film-stage {
      position:relative;max-width:1080px;margin:auto;aspect-ratio:16/9;
      background:#151416;overflow:hidden;box-shadow:0 0 72px #d92d3d18;
      border:1px solid #ffffff20;isolation:isolate;
    }
    html body.rx-editorial .rx-feature-video {
      position:static;display:block;width:100%;height:100%;max-width:none;max-height:none;
      object-fit:cover;opacity:1;pointer-events:none;
      filter:sepia(.18) hue-rotate(-23deg) saturate(.86) contrast(1.10) brightness(.91);
    }
    .rx-film-stage::after {
      content:"";position:absolute;inset:0;pointer-events:none;
      background:linear-gradient(90deg,#a00a1740,transparent 35%,transparent 65%,#a00a1740);mix-blend-mode:soft-light;
      box-shadow:inset 0 0 40px #0004;
    }
    html body.rx-editorial .rx-photo-stack {
      --rx-spread:1;position:relative;isolation:isolate;overflow:visible;
      margin-block:clamp(15px,3vw,35px);background:transparent;border:0;
    }
    html body.rx-editorial .rx-photo-stack::after {display:none;}
    .rx-stack-layer {
      position:absolute;inset:0;overflow:hidden;background:#181719;
      border:1px solid #ffffff25;box-shadow:0 12px 32px #0007;
      transform-origin:center;will-change:transform;
    }
    .rx-stack-layer img {width:100%;height:100%;object-fit:cover;display:block;}
    .rx-stack-0 {z-index:3;transform:scale(.92);}
    .rx-stack-1 {
      z-index:1;transform:translateX(calc(-9% * var(--rx-spread))) translateY(calc(3% * var(--rx-spread))) rotate(calc(-4deg * var(--rx-spread))) scale(.88);
      filter:brightness(.57);
    }
    .rx-stack-2 {
      z-index:2;transform:translateX(calc(9% * var(--rx-spread))) translateY(calc(-3% * var(--rx-spread))) rotate(calc(4deg * var(--rx-spread))) scale(.88);
      filter:brightness(.68);
    }
    html body.rx-editorial .rx-interlude.rx-photo-stack {
      width:min(calc(100% - var(--side)*2),850px);margin:clamp(36px,7vw,84px) auto;
    }
    /* Apply a warm crimson cinema grade. Do not recolor sponsor marks
       or logos, and leave the expanded lightbox original unfiltered. */
    html body.rx-editorial .rx-stack-layer img,
    html body.rx-editorial #gallery .gt img,
    html body.rx-editorial .ra-image-frame img,
    html body.rx-editorial .ra-invite-photo img,
    html body.rx-editorial .team-avatar img,
    html body.rx-editorial .ev .pic img {
      filter:sepia(.19) hue-rotate(-23deg) saturate(.83) contrast(1.10) brightness(.91);
    }
    html body.rx-editorial #gallery .gt:hover img {filter:sepia(.17) hue-rotate(-23deg) saturate(.93) contrast(1.06) brightness(1);}
    html body.rx-editorial .rx-stack-0::after {
      content:"";position:absolute;inset:0;pointer-events:none;
      background:linear-gradient(125deg,#aa101d27,transparent 56%,#35070835);mix-blend-mode:soft-light;
    }
    html body.rx-editorial .rx-photo-stack.rx-visual-in {
      animation:rxStackIn .85s cubic-bezier(.2,.7,.2,1) both;
    }
    @keyframes rxStackIn {from {opacity:.45;transform:translateY(22px) scale(.96);}to {opacity:1;transform:none;}}
    @media(max-width:650px) {
      html body.rx-editorial #home h1 {font-size:var(--rx-title-size,12.7cqw);gap:.08em;}
      html body.rx-editorial .rx-interlude.rx-photo-stack {width:calc(100% - 54px);}
      .rx-stack-1 {transform:translateX(calc(-6% * var(--rx-spread))) rotate(-3deg) scale(.88);}
      .rx-stack-2 {transform:translateX(calc(6% * var(--rx-spread))) rotate(3deg) scale(.88);}
    }
    @media(prefers-reduced-motion:reduce){.rx-stack-layer{will-change:auto;}}

    /* V4 — minimal viewfinder intro, open fullscreen typography, archive echoes. */
    html body #preloader {background:#0b0b0d;}
    html body #preloader .boot-card {
      width:min(204px,70vw);height:96px;padding:0!important;
      border:0!important;background:transparent!important;box-shadow:none!important;
    }
    html body #preloader .boot-card::before {
      content:"";position:absolute;inset:0;border:0;pointer-events:none;
      background:
        linear-gradient(#f6f4f0,#f6f4f0) left top/21px 4px no-repeat,
        linear-gradient(#f6f4f0,#f6f4f0) left top/4px 21px no-repeat,
        linear-gradient(#f6f4f0,#f6f4f0) left bottom/21px 4px no-repeat,
        linear-gradient(#f6f4f0,#f6f4f0) left bottom/4px 21px no-repeat,
        linear-gradient(#f6f4f0,#f6f4f0) right bottom/21px 4px no-repeat,
        linear-gradient(#f6f4f0,#f6f4f0) right bottom/4px 21px no-repeat,
        linear-gradient(#df1926,#df1926) right top/9px 3px no-repeat;
    }
    html body #preloader .boot-card::after {
      top:-2px;left:auto;right:13px;width:9px;height:9px;background:#df1926;
      box-shadow:0 0 12px #df192640;
    }
    html body #preloader .boot-meter {display:grid;place-items:center;gap:0;}
    html body #preloader .boot-progress {display:none;}
    html body #preloader #bootPercent {font-size:1.65rem;letter-spacing:-.055em;}
    html body #preloader #bootSkip {
      opacity:0;pointer-events:none;
    }
    html body #preloader #bootSkip:focus-visible {
      opacity:1;pointer-events:auto;outline:1px solid #f6f4f0;
    }
    html body.rx-editorial .opening-screen .top {border-bottom:0;box-shadow:none;}
    html body.rx-editorial .opening-screen #home.hero {
      min-height:calc(100svh - var(--nav-height,68px));
      padding:clamp(36px,7vh,95px) clamp(20px,6.4vw,104px);
      background:
        radial-gradient(ellipse at 1% 55%,#8513213b,transparent 28%),
        radial-gradient(ellipse at 100% 55%,#4d0b1730,transparent 27%),
        #0b0b0d;
      border:0;
    }
    html body.rx-editorial #home .hero-in {
      max-width:none;min-height:calc(100svh - var(--nav-height,68px) - clamp(72px,14vh,190px));
      display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto;align-items:center;
      gap:clamp(14px,3vh,36px);
    }
    html body.rx-editorial #home .rx-hero-heading {display:contents;}
    html body.rx-editorial #home .rx-hero-kicker {
      border:0!important;padding:0;justify-content:center;gap:12px 30px;
      letter-spacing:.1em;color:#ded9d9;text-align:center;flex-wrap:wrap;
    }
    html body.rx-editorial #home h1 {
      align-self:center;justify-content:center;min-width:0;font-size:var(--rx-title-size,13cqw);
      line-height:.94;letter-spacing:-.064em;margin:0;
    }
    html body.rx-editorial #home .rx-hero-footer {
      border:0!important;padding:0;margin:0;
    }
    html body.rx-editorial #home .rx-hero-footer::before,
    html body.rx-editorial #home .rx-hero-kicker::before,
    html body.rx-editorial #home .rx-hero-footer::after,
    html body.rx-editorial #home .rx-hero-kicker::after {display:none;}
    html body.rx-editorial #home h1.rx-text-in {animation:rxEditorialText .8s cubic-bezier(.2,.7,.2,1) both;}
    html body.rx-editorial #explore .about-fest h2 {
      font-size:clamp(2.2rem,4.55vw,4.7rem);line-height:.99;letter-spacing:-.055em;
    }
    .rx-about-line {display:block;overflow:hidden;}
    .rx-about-line + .rx-about-line {margin-top:.12em;}
    .rx-about-line em {font-style:normal;color:#df1926;}
    .rx-text-in .rx-about-line {animation:rxAboutWords .78s cubic-bezier(.18,.76,.2,1) both;}
    .rx-text-in .rx-about-line + .rx-about-line {animation-delay:.14s;}
    @keyframes rxAboutWords {from {opacity:.25;transform:translateY(24px);}to {opacity:1;transform:none;}}
    html body.rx-editorial .rx-stack-0 {transform:scale(.90);filter:none;}
    html body.rx-editorial .rx-stack-1 {
      transform:translateX(calc(-13% * var(--rx-spread))) scale(.83);
      filter:blur(5px) brightness(.42);opacity:.8;
    }
    html body.rx-editorial .rx-stack-2 {
      transform:translateX(calc(13% * var(--rx-spread))) scale(.83);
      filter:blur(5px) brightness(.5);opacity:.8;
    }
    @media(max-width:650px) {
      html body.rx-editorial #home .hero-in {gap:20px;}
      html body.rx-editorial #home .rx-hero-kicker {flex-direction:column;gap:6px;}
      html body.rx-editorial #home h1 {font-size:var(--rx-title-size,12.6cqw);}
      html body.rx-editorial #home .rx-hero-footer {justify-items:center;text-align:center;}
      html body.rx-editorial #home .ctas {justify-content:center;}
      html body.rx-editorial .rx-stack-1 {transform:translateX(calc(-8% * var(--rx-spread))) scale(.85);}
      html body.rx-editorial .rx-stack-2 {transform:translateX(calc(8% * var(--rx-spread))) scale(.85);}
    }
    @media(prefers-reduced-motion:reduce) {.rx-text-in .rx-about-line {animation:none!important;}}

    /* V5 — analog film grain, crimson edge light, theme cleanup, wider navigation. */
    /* The paper is anchored to the document, not the viewport.
       Native scrolling moves it with the content without a JS scroll loop. */
    html body.rx-editorial {position:relative;}
    html body.rx-editorial::after {
      content:"";position:absolute;inset:0;z-index:51;pointer-events:none;
      background-image:var(--cinema-grain);
      background-size:512px 512px;background-repeat:repeat;
      background-position:0 0;opacity:.92;
    }
    html body > .rh-aurora::after {
      background-image:linear-gradient(180deg,#09090b38,transparent 35%,transparent 78%,#09090b48);
      background-size:100% 100%;opacity:.7;
    }
    html body #preloader::before {background-size:512px 512px;opacity:.9;}
    html body.rx-editorial .opening-screen #home.hero {
      background:
        radial-gradient(ellipse 19% 78% at 0% 50%,#ef101ec9 0%,#a60912a8 24%,#57060755 54%,transparent 100%),
        radial-gradient(ellipse 19% 78% at 100% 50%,#ef101ec9 0%,#a60912a8 24%,#57060755 54%,transparent 100%),
        linear-gradient(90deg,#a00a10a0 0%,#48060855 4%,transparent 17%,transparent 83%,#48060855 96%,#a00a10a0 100%),
        #0b0b0d;
    }
    html body.rx-editorial .opening-screen .top,
    html body.rx-editorial .opening-screen .top.solid {
      background:rgba(12,12,14,.80);border-bottom:0;
    }
    @media(min-width:1081px) {
      html body.rx-editorial .opening-screen .top {
        grid-template-columns:max-content minmax(0,1fr) max-content;
        column-gap:clamp(25px,4.5vw,74px);
        padding-inline:clamp(24px,3.4vw,58px);
      }
      html body.rx-editorial .main-links {
        width:100%;max-width:none;display:flex;
        justify-content:space-around;gap:clamp(14px,2vw,34px);
      }
      html body.rx-editorial .main-links a {
        text-transform:uppercase;font-size:.79rem;letter-spacing:.035em;
        border:0;color:#e3e0df;
      }
      html body.rx-editorial .main-links a:hover,
      html body.rx-editorial .main-links a.on {color:#df1926;}
    }
    /* The earlier purple backgrounds had section-specific selectors. */
    html body.rx-editorial #committee .empty-state,
    html body.rx-editorial #sponsors .empty-state,
    html body.rx-editorial #register .registration-card,
    html body.rx-editorial #gallery.nogal .gSoon,
    html body.rx-editorial #committee .team-card {
      background:linear-gradient(145deg,#231c20,#151517 80%)!important;
      border-color:#ffffff28!important;border-left-color:#df1926!important;
      box-shadow:0 12px 32px #0005;
    }
    html body.rx-editorial #register .registration-card {border-top-color:#df1926!important;}
    html body.rx-editorial #sponsors .plate,
    html body.rx-editorial #sponsors .rh-row .plate {
      background:#1c1b1e!important;border-color:#ffffff29!important;
    }
    html body.rx-editorial #committee .team-avatar {background:#351c23!important;border-color:#df19264a!important;}
    html body.rx-editorial #committee .empty-state h3,
    html body.rx-editorial #sponsors .empty-state h3,
    html body.rx-editorial #committee .cmGrp {color:#ff9296;}
    html body.rx-editorial #committee .empty-state p,
    html body.rx-editorial #sponsors .empty-state p {color:#c7c2c4;}
    html body.rx-editorial #register .cta.ghost {background:#1a191c;color:#f6f4f0;border-color:#fff2;}
    html body.rx-editorial #register .cta.ghost:hover {background:#b1101c;color:#fff;}

    /* Layered archive stills — each echo is the SAME image, not another photo. */
    html body.rx-editorial .rx-photo-stack {--rx-spread:1;isolation:isolate;overflow:visible;}
    html body.rx-editorial .rx-photo-stack .rx-stack-0 {
      z-index:8;filter:none;transform:scale(.91);
    }
    html body.rx-editorial .rx-photo-stack .rx-stack-echo {
      transform:translateX(var(--rx-offset)) scale(var(--rx-origin-scale));
      filter:blur(var(--rx-echo-blur)) brightness(.65);
      opacity:var(--rx-echo-opacity);will-change:auto;
      border:0;box-shadow:none;
    }
    html body.rx-editorial .rx-stack-trailing .rx-stack-0 {transform:translateX(-3%) scale(.91);}
    html body.rx-editorial .rx-stack-trailing .rx-stack-echo {
      filter:blur(calc(var(--rx-echo-blur)*.65)) brightness(.72);
    }
    html body.rx-editorial .rx-stack-symmetric {
      width:min(80%,860px);margin-inline:auto;
    }
    html body.rx-editorial .rx-interlude.rx-stack-symmetric {
      width:min(calc(100% - var(--side)*2),780px);
    }
    html body.rx-editorial .rx-photo-stack.rx-visual-in .rx-stack-echo {
      animation:rxEchoEntrance 1.1s cubic-bezier(.17,.72,.22,1) both;
      animation-delay:var(--rx-echo-delay);
    }
    @keyframes rxEchoEntrance {
      from {transform:translateX(0) scale(.87);opacity:0;}
      to {transform:translateX(var(--rx-offset)) scale(var(--rx-origin-scale));opacity:var(--rx-echo-opacity);}
    }

    /* Main title and controls appear in a deliberate stagger after intro release. */
    html body.rx-intro-played #home h1 #title {animation:rxTitleEnter .9s cubic-bezier(.19,.7,.25,1) both;}
    html body.rx-intro-played #home h1 em {animation:rxTitleEnter .9s .15s cubic-bezier(.19,.7,.25,1) both;}
    html body.rx-intro-played #home .rx-hero-kicker {animation:rxEditorialText .7s .08s ease both;}
    html body.rx-intro-played #home .rx-hero-footer {animation:rxEditorialText .8s .33s ease both;}
    html body.rx-intro-played .opening-screen .brand-v5 {animation:rxNavEnter .6s .05s ease both;}
    html body.rx-intro-played .opening-screen .main-links a {animation:rxNavEnter .6s .2s ease both;}
    html body.rx-intro-played .opening-screen .main-links a:nth-child(2) {animation-delay:.26s;}
    html body.rx-intro-played .opening-screen .main-links a:nth-child(3) {animation-delay:.32s;}
    html body.rx-intro-played .opening-screen .main-links a:nth-child(4) {animation-delay:.38s;}
    html body.rx-intro-played .opening-screen .header-actions {animation:rxNavEnter .6s .45s ease both;}
    @keyframes rxTitleEnter {
      from {opacity:0;clip-path:inset(100% 0 0 0);transform:translateY(28px);}
      to {opacity:1;clip-path:inset(0);transform:none;}
    }
    @keyframes rxNavEnter {from {opacity:0;transform:translateY(-10px);}to {opacity:1;transform:none;}}
    @media(max-width:650px) {
      html body.rx-editorial .rx-interlude.rx-stack-symmetric {width:calc(100% - 84px);}
      html body.rx-editorial .rx-stack-symmetric {width:78%;}
    }
    @media(prefers-reduced-motion:reduce) {
      html body.rx-intro-played #home h1 #title,html body.rx-intro-played #home h1 em,
      html body.rx-intro-played #home .rx-hero-kicker,html body.rx-intro-played #home .rx-hero-footer,
      html body.rx-intro-played .opening-screen .brand-v5,html body.rx-intro-played .opening-screen .main-links a,
      html body.rx-intro-played .opening-screen .header-actions,
      html body.rx-editorial .rx-photo-stack.rx-visual-in .rx-stack-echo {animation:none!important;}
    }
    body.motion-paused .rx-photo-stack.rx-visual-in .rx-stack-echo,
    body.motion-paused #home h1 #title,body.motion-paused #home h1 em,
    body.motion-paused #home .rx-hero-kicker,body.motion-paused #home .rx-hero-footer {animation:none!important;}
    /* Color wash on the displayed photos, with original image files untouched. */
    html body.rx-editorial .ev .pic::after,
    html body.rx-editorial #gallery #gGrid .gt::after {
      content:"";position:absolute;inset:0;pointer-events:none;
      background:linear-gradient(135deg,#b20c1d2c,transparent 52%,#73091035);
      mix-blend-mode:soft-light;
    }
    html body.rx-editorial #reunion .ra-image-frame {position:relative;isolation:isolate;}
    html body.rx-editorial #reunion .ra-image-frame::after {
      content:"";position:absolute;inset:0;pointer-events:none;
      background:linear-gradient(130deg,#a90e1a36,transparent 57%,#61090d22);
      mix-blend-mode:soft-light;
    }
    html body.rx-editorial #gallery #gGrid.rx-depth-track .gt:hover,
    html body.rx-editorial #gallery #gGrid.rx-depth-track .gt:focus-visible {
      border-color:var(--accent);
    }
    /* Deep red buttons need light text rather than the older black labels. */
    html body.rx-editorial .filters button.on,
    html body.rx-editorial .sChips button.on,
    html body.rx-editorial .ticks button.on,
    html body.rx-editorial .schedule-switch button.on,
    html body.rx-editorial .chip.open,
    html body.rx-editorial .pills a:not(.cal),
    html body.rx-editorial .dayTabs button.on,
    html body.rx-editorial .dock a.on,
    html body.rx-editorial .dock a.active,
    html body.rx-editorial .reg-state.available {color:#fff;}
    @media print {html body.rx-editorial::after {display:none;}}

    /* Section rhythm: give each chapter a breathing interval without changing
       its content, columns, gallery movement or hero wordmark. */
    html body.rx-editorial > :is(#explore,#events,#reunion,#schedule,#register,#gallery,#committee,#sponsors,#faq,#contact),
    html body.rx-editorial > :is(.rx-feature-film,.bigband,.foot) {
      --rx-section-space:clamp(72px,9vw,142px);
      padding-block:var(--rx-section-space);
      border-top:1px solid transparent;
      border-image:linear-gradient(90deg,transparent 2%,#ffffff20 22%,#a50e254d 50%,#ffffff20 78%,transparent 98%) 1;
    }
    /* Keep the red event ticker at the section boundary. */
    html body.rx-editorial > #events {padding-top:0;}
    html body.rx-editorial > #events > h2 {
      margin-top:clamp(54px,6.5vw,100px);
    }
    html body.rx-editorial > :is(#committee,#sponsors,#faq,#contact) {
      --rx-section-space:clamp(64px,7.5vw,116px);
    }
    html body.rx-editorial > .foot {
      padding-block:clamp(60px,7vw,104px) clamp(28px,4vw,54px);
    }
    html body.rx-editorial > .rx-feature-film,
    html body.rx-editorial > .bigband {
      border-bottom:0;
    }
    html body.rx-editorial section[id]:not(#explore) > h2 {
      margin-bottom:clamp(28px,3.8vw,56px);
    }
    html body.rx-editorial .rx-interlude.rx-photo-stack {
      margin-block:clamp(56px,8vw,116px);
    }
    html body.rx-editorial #explore .explore-layout {
      row-gap:clamp(32px,5vw,72px);
    }
    @media(max-width:680px) {
      html body.rx-editorial > :is(#explore,#events,#reunion,#schedule,#register,#gallery,#committee,#sponsors,#faq,#contact),
      html body.rx-editorial > :is(.rx-feature-film,.bigband) {
        --rx-section-space:clamp(60px,11vw,84px);
      }
      html body.rx-editorial > #events > h2 {margin-top:46px;}
      html body.rx-editorial .rx-interlude.rx-photo-stack {margin-block:60px;}
    }

    /* V40 — keep the first mobile frame above the actual fixed dock.
       Stable svh avoids relayout as Chrome's address bar collapses. */
    @media(max-width:900px) {
      html body.rx-editorial {
        --rx-mobile-dock:calc(65px + env(safe-area-inset-bottom,0px));
      }
      html body.rx-editorial .opening-screen {
        min-height:calc(100svh - var(--rx-mobile-dock));
      }
      html body.rx-editorial .opening-screen #home.hero {
        min-height:calc(100svh - var(--nav-height,60px) - var(--rx-mobile-dock));
        padding:clamp(20px,4svh,36px) clamp(16px,5vw,38px) clamp(18px,3.5svh,30px);
        align-items:stretch;
      }
      html body.rx-editorial #home .hero-in {
        min-height:0;align-self:stretch;
        grid-template-rows:auto minmax(min-content,1fr) auto;
        gap:clamp(12px,2.5svh,22px);
      }
      html body.rx-editorial #home .rx-hero-kicker {
        flex-direction:column;gap:5px;
      }
      html body.rx-editorial #home h1 {align-self:center;margin:0;}
      html body.rx-editorial #home .rx-hero-footer {
        grid-template-columns:1fr;gap:clamp(12px,2.4svh,18px);
        justify-items:center;text-align:center;
      }
      html body.rx-editorial #home .rx-time-block {width:min(100%,340px);}
      html body.rx-editorial #home .count {justify-content:space-between;gap:8px;}
      html body.rx-editorial #home .count > div {text-align:center;flex:1;max-width:none;}
      html body.rx-editorial #home .date-note {font-size:clamp(10px,2.9vw,12px);line-height:1.3;}
      html body.rx-editorial #home .ctas {
        justify-content:center;flex-wrap:nowrap;gap:8px;width:min(100%,350px);
      }
      html body.rx-editorial #home .ctas .cta {
        flex:1 1 auto;min-width:0;min-height:40px;
        padding:9px clamp(8px,2.7vw,16px);
        font-size:clamp(.74rem,3vw,.86rem);white-space:nowrap;
      }
    }
    @media(max-width:900px) and (max-height:550px) {
      html body.rx-editorial .opening-screen #home.hero {padding-block:14px 18px;}
      html body.rx-editorial #home .hero-in {gap:10px;}
      html body.rx-editorial #home .rx-hero-footer {gap:9px;}
      html body.rx-editorial #home .count b {font-size:1.35rem;}
    }

    /* Grain belongs to individual backgrounds, not a transparent layer
       covering the entire long document. It still travels with the page. */
    html body.rx-editorial::after {display:none;}
    html body.rx-editorial > .rh-aurora::after {
      background-image:var(--cinema-grain),linear-gradient(180deg,#09090b38,transparent 35%,transparent 78%,#09090b48);
      background-repeat:repeat,no-repeat;
      background-size:512px 512px,100% 100%;opacity:.88;
    }
    html body.rx-editorial .opening-screen #home.hero {
      background-image:var(--cinema-grain),
        radial-gradient(ellipse 19% 78% at 0% 50%,#ef101ec9 0%,#a60912a8 24%,#57060755 54%,transparent 100%),
        radial-gradient(ellipse 19% 78% at 100% 50%,#ef101ec9 0%,#a60912a8 24%,#57060755 54%,transparent 100%),
        linear-gradient(90deg,#a00a10a0 0%,#48060855 4%,transparent 17%,transparent 83%,#48060855 96%,#a00a10a0 100%);
      background-size:512px 512px,100% 100%,100% 100%,100% 100%;
    }
    html body.rx-editorial .rx-feature-film {
      background-image:var(--cinema-grain),radial-gradient(ellipse at 50% 50%,#4c101b38,transparent 70%);
      background-size:512px 512px,100% 100%;
    }
    /* Keep fixed chrome inexpensive while the content moves beneath it. */
    html body.rx-editorial .opening-screen .top,
    html body.rx-editorial .opening-screen .top.solid,
    html body.rx-editorial .dock {
      backdrop-filter:none;-webkit-backdrop-filter:none;
      background:#101012f5;
    }
    @media(max-width:900px) and (pointer:coarse) {
      html body.rx-editorial > .rh-aurora::before {
        animation:none!important;transform:none;
      }
      html body.rx-editorial .rx-photo-stack .rx-stack-echo {
        filter:blur(2px) brightness(.65);
      }
    }

    /* A physical-looking matte shutter slides away from each event card.
       The card itself is never translated, masked or hidden, preserving
       hover tilt, hit targets, lazy posters, layout, and the details popup. */
    html body.rx-editorial #events #grid .ev.rx-card-enter::after {
      content:"";position:absolute;inset:0;z-index:12;pointer-events:none;
      background:linear-gradient(155deg,#23191d 0%,#191719 52%,#35151b 100%);
      border-bottom:2px solid #df1926;
      transform:translate3d(0,-105%,0);
      animation:rxEventShutter .72s cubic-bezier(.65,.05,.22,1) backwards;
      animation-delay:var(--rx-card-delay,0ms);
    }
    html body.rx-editorial #events #grid .ev.rx-card-enter .info {
      animation:rxEventInfo .62s cubic-bezier(.16,1,.3,1) backwards;
      animation-delay:calc(var(--rx-card-delay,0ms) + 100ms);
    }
    @keyframes rxEventShutter {
      from {transform:translate3d(0,0,0);}
      to {transform:translate3d(0,-105%,0);}
    }
    @keyframes rxEventInfo {
      from {transform:translate3d(0,13px,0);opacity:.35;}
      to {transform:translate3d(0,0,0);opacity:1;}
    }
    /* Keyboard users may interact before the shutter finishes. */
    html body.rx-editorial #events #grid .ev.rx-card-enter:focus-visible::after,
    body.motion-paused #events #grid .ev.rx-card-enter::after {
      display:none!important;animation:none!important;
    }
    html body.rx-editorial #events #grid .ev.rx-card-enter:focus-visible .info,
    body.motion-paused #events #grid .ev.rx-card-enter .info {
      animation:none!important;
    }
    @media(prefers-reduced-motion:reduce), print {
      html body.rx-editorial #events #grid .ev.rx-card-enter::after {
        display:none!important;animation:none!important;
      }
      html body.rx-editorial #events #grid .ev.rx-card-enter .info {
        animation:none!important;
      }
    }

    /* V45 — full-bleed cinematic opener. All photos cover the viewport,
       with identical grading and clean, overlapping strip transitions. */
    html:has(body.rx-opening-active),body.rx-opening-active {overflow:hidden;}
    #rx-opening-montage[hidden] {display:none!important;}
    #rx-opening-montage {
      position:fixed;inset:0;z-index:110;display:block;
      overflow:hidden;isolation:isolate;touch-action:none;overscroll-behavior:none;
      background:#0b0b0d;opacity:1;transition:opacity .52s cubic-bezier(.22,.61,.36,1);
    }
    #rx-opening-montage::before {
      content:"";position:absolute;inset:0;pointer-events:none;z-index:5;
      background:var(--cinema-grain) 0 0/512px 512px;opacity:.42;
    }
    #rx-opening-montage::after {
      content:"";position:absolute;inset:0;z-index:4;pointer-events:none;
      background:linear-gradient(180deg,#08080b46 0%,transparent 29%,transparent 64%,#0b0b0dd4 100%),
        radial-gradient(ellipse at center,transparent 40%,#08080b60 100%),
        linear-gradient(105deg,#6b111916,transparent 48%,#46101425);
    }
    #rx-opening-montage.rx-montage-exit {opacity:0;pointer-events:none;}
    .rx-montage-stage {
      position:absolute;inset:0;width:100%;height:100%;z-index:2;isolation:isolate;overflow:hidden;
    }
    .rx-montage-shot {
      position:absolute;inset:0;margin:0;overflow:hidden;background:transparent;
      filter:saturate(.84) contrast(1.06) brightness(.86);
    }
    .rx-montage-slice {
      position:absolute;inset:0;background-position:center center;background-size:cover;
      background-repeat:no-repeat;
      clip-path:inset(var(--strip-top) 0 var(--strip-bottom) 0);
      animation:rxMontageStrip .42s cubic-bezier(.2,.7,.2,1) both;
      animation-delay:var(--strip-delay);
    }
    .rx-montage-shot.rx-montage-first .rx-montage-slice {
      animation-name:rxMontageFirst;animation-duration:.48s;
    }
    @keyframes rxMontageFirst {
      from {transform:scale(1.035);opacity:0;}
      to {transform:scale(1);opacity:1;}
    }
    @keyframes rxMontageStrip {
      from {transform:translate3d(var(--strip-x),0,0);opacity:.04;}
      to {transform:translate3d(0,0,0);opacity:1;}
    }
    .rx-montage-spread {
      position:absolute;inset:0;z-index:3;pointer-events:none;
      display:grid;grid-template-columns:repeat(var(--fan-cols,3),minmax(0,1fr));
      grid-auto-rows:minmax(0,1fr);gap:3px;padding:0;background:#0b0b0d;
      animation:rxMontageMosaic .30s ease both;
    }
    .rx-montage-spread figure {
      position:relative;min-width:0;min-height:0;overflow:hidden;margin:0;
      background:#181316;animation:rxMontageFan .64s cubic-bezier(.16,1,.3,1) both;
      animation-delay:var(--fan-delay);
    }
    .rx-montage-spread img {
      width:100%;height:100%;display:block;object-fit:cover;object-position:center;
      filter:saturate(.84) contrast(1.06) brightness(.86);
    }
    .rx-montage-spread[data-count="5"] figure:last-child {grid-column:span 2;}
    @keyframes rxMontageMosaic {from {opacity:0;}to {opacity:1;}}
    @keyframes rxMontageFan {
      from {transform:translate3d(var(--fan-x),var(--fan-y),0) scale(1.035);opacity:.18;}
      to {transform:translate3d(0,0,0) scale(1);opacity:1;}
    }
    .rx-montage-stage.rx-montage-dissolve {opacity:.10;transition:opacity .66s cubic-bezier(.16,1,.3,1);}
    @media(max-width:650px){
      .rx-montage-spread {grid-template-columns:repeat(2,minmax(0,1fr));}
      .rx-montage-spread[data-count="3"] figure:last-child {grid-column:span 2;}
    }
    .rx-montage-wait {
      position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
      z-index:6;display:grid;justify-items:center;gap:15px;
      color:#eee9e7;font:600 .77rem/1.4 Arial,sans-serif;
    }
    .rx-montage-wait[hidden] {display:none!important;}
    .rx-montage-wait::before {
      content:"";width:32px;height:32px;border:2px solid #ffffff25;
      border-top-color:#df1926;border-radius:100%;
      animation:rxMontageWait .8s linear infinite;
    }
    @keyframes rxMontageWait {to {transform:rotate(360deg);}}
    .rx-montage-skip {
      position:absolute;bottom:max(22px,calc(env(safe-area-inset-bottom,0px) + 14px));
      right:clamp(18px,4vw,60px);z-index:6;
      min-height:42px;padding:9px 16px;border:1px solid #ffffff52;border-radius:3px;
      background:#101012;color:#f6f4f0;font:600 .78rem/1.2 Arial,sans-serif;cursor:pointer;
    }
    .rx-montage-skip:hover,.rx-montage-skip:focus-visible {border-color:#df1926;outline:1px solid #df1926;}
    @media(prefers-reduced-motion:reduce) {
      #rx-opening-montage:not(.rx-intro-opt-in) {display:none!important;}
      /* An explicit ?intro=1 request opts into this opener only. */
      #rx-opening-montage.rx-intro-opt-in {transition-duration:.52s!important;}
      #rx-opening-montage.rx-intro-opt-in .rx-montage-slice {animation-duration:.42s!important;}
      #rx-opening-montage.rx-intro-opt-in .rx-montage-first .rx-montage-slice {animation-duration:.48s!important;}
      #rx-opening-montage.rx-intro-opt-in .rx-montage-spread {animation-duration:.3s!important;}
      #rx-opening-montage.rx-intro-opt-in .rx-montage-spread figure {animation-duration:.64s!important;}
      #rx-opening-montage.rx-intro-opt-in .rx-montage-stage {transition-duration:.66s!important;}
    }
    @media print {#rx-opening-montage {display:none!important;}}

    /* Chapter titles remain readable by default. Start the entrance just
       before they reach the viewport; never hide headings awaiting JS. */
    .rx-scroll-title.rx-title-enter:not(.rx-title-group),
    .rx-scroll-title.rx-title-enter.rx-title-group > :is(.rx-about-line,.bb) {
      animation:rxChapterTitle .92s cubic-bezier(.16,1,.3,1) backwards;
    }
    .rx-scroll-title.rx-title-enter.rx-title-group > :is(.rx-about-line,.bb) + :is(.rx-about-line,.bb) {
      animation-delay:.13s;
    }
    @keyframes rxChapterTitle {
      from {opacity:0;transform:translate3d(0,24px,0);clip-path:inset(0 -8px 100%);}
      to {opacity:1;transform:translate3d(0,0,0);clip-path:inset(-12px -12px -12px);}
    }
    @media(prefers-reduced-motion:reduce), print {
      .rx-scroll-title.rx-title-enter,
      .rx-scroll-title.rx-title-enter > :is(.rx-about-line,.bb) {
        animation:none!important;
      }
    }
    body.motion-paused .rx-scroll-title.rx-title-enter,
    body.motion-paused .rx-scroll-title.rx-title-enter > :is(.rx-about-line,.bb) {
      animation:none!important;
    }
  `;
  document.head.appendChild(css);

  // Only archive assets are used outside the Gallery.
  const archive = {about:'assets/reunion/2005.jpg',invite:'assets/reunion/2023.jpg',band:'assets/reunion/2019.jpg',interlude:'assets/reunion/2018.jpg'};
  const make = (tag, cls) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    return node;
  };
  const image = (src, alt, eager=false) => {
    const img = make('img');
    img.alt=alt;
    img.loading=eager?'eager':'lazy';
    img.decoding='async';
    if(eager) img.fetchPriority='low';
    img.src=src;
    return img;
  };
  function figure(cls, src, alt) {
    const node = make('figure',cls);
    const img = image(src,alt);
    img.addEventListener('error',()=>node.remove(),{once:true});
    node.append(img);
    return node;
  }
  function stack(cls, source) {
    const isAbout=cls==='rx-about-visual';
    const group=make('figure',cls+' rx-photo-stack '+(isAbout?'rx-stack-trailing':'rx-stack-symmetric'));
    // About: two echoes on the right. Other spreads: three echoes on each side.
    const echoes=isAbout?[1,2]:[-3,-2,-1,1,2,3];
    for(const index of [0,...echoes]){
      const layer=make('div','rx-stack-layer '+(index===0?'rx-stack-0':'rx-stack-echo'));
      const img=image(source,index===0?'Photo from the Reflexons reunion archive':'');
      if(index!==0){
        const level=Math.abs(index);
        const offset=(isAbout?index*5:index*6);
        layer.setAttribute('aria-hidden','true');
        layer.style.setProperty('--rx-offset',offset+'%');
        layer.style.setProperty('--rx-origin-scale',String(.94-level*.062));
        layer.style.setProperty('--rx-echo-opacity',String(.76-level*.16));
        layer.style.setProperty('--rx-echo-blur',(level*1.6)+'px');
        layer.style.setProperty('--rx-echo-delay',(level*90)+'ms');
        layer.style.zIndex=String(5-level);
      }
      img.addEventListener('error',()=>{if(index===0)group.remove();else layer.remove();},{once:true});
      layer.append(img);group.append(layer);
    }
    return group;
  }
  function setupEventShutters(){
    const grid=document.getElementById('grid');
    if(!grid||!('IntersectionObserver' in window))return;
    const reduced=matchMedia('(prefers-reduced-motion:reduce)');
    const armed=new Set();
    const observed=new WeakSet();
    const enabled=()=>!reduced.matches&&!document.body.classList.contains('motion-paused');
    function clear(card){
      card.classList.remove('rx-card-enter');
      card.style.removeProperty('--rx-card-delay');
    }
    const watcher=new IntersectionObserver(entries=>{
      // Process a visible row together with a bounded left-to-right stagger.
      const visible=entries.filter(e=>e.isIntersecting&&grid.contains(e.target))
        .sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top||
          a.boundingClientRect.left-b.boundingClientRect.left);
      let rowTop=null,column=0;
      visible.forEach(entry=>{
        const card=entry.target;
        if(!armed.has(card))return;
        armed.delete(card);watcher.unobserve(card);
        const top=entry.boundingClientRect.top;
        if(rowTop===null||Math.abs(top-rowTop)>12){rowTop=top;column=0;}
        if(enabled()){
          card.style.setProperty('--rx-card-delay',Math.min(column*60,180)+'ms');
          card.classList.add('rx-card-enter');
        }
        column++;
      });
    },{rootMargin:'0px 0px 36px 0px',threshold:.04});
    function sync(){
      // Filters and search replace grid children; unobserve detached cards.
      armed.forEach(card=>{
        if(!grid.contains(card)){watcher.unobserve(card);armed.delete(card);}
      });
      grid.querySelectorAll('.ev').forEach(card=>{
        if(observed.has(card))return;
        observed.add(card);armed.add(card);watcher.observe(card);
      });
    }
    grid.addEventListener('animationend',e=>{
      if(e.animationName==='rxEventInfo'&&e.target.closest('.ev')){
        clear(e.target.closest('.ev'));
      }
    });
    reduced.addEventListener?.('change',()=>{
      if(reduced.matches)grid.querySelectorAll('.rx-card-enter').forEach(clear);
    });
    if('MutationObserver' in window)new MutationObserver(sync).observe(grid,{childList:true});
    sync();
  }

  // V44: start requests in the head, before the DOM and the percentage loader.
  // The montage no longer depends on all assets being ready at a single instant.
  // Explicit opt-in is useful when Windows disables animation on every browser.
  // Other visitors' reduced-motion preferences are still honored normally.
  const introOptIn=new URLSearchParams(location.search||'').get('intro')==='1';
  const introPhotoPool=(()=>{
    const records=[],listeners=new Set(),urls=new Set();let disposed=false;
    const notify=()=>listeners.forEach(fn=>fn());
    const normalize=(img,item,done)=>{
      // Resize only the temporary playback image, not the original WebP.
      // Preserve the source aspect ratio; CSS cover performs viewport cropping.
      try {
        const w=img.naturalWidth,h=img.naturalHeight;
        const cap=innerWidth<=650?1280:1920,scale=Math.min(1,cap/Math.max(w,h));
        if(!w||!h||scale>=1||!document.createElement){done();return;}
        const canvas=document.createElement('canvas');
        canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale));
        const ctx=canvas.getContext('2d',{alpha:false});
        if(!ctx||!canvas.toBlob){done();return;}
        ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
        ctx.drawImage(img,0,0,canvas.width,canvas.height);
        canvas.toBlob(blob=>{
          canvas.width=canvas.height=1;
          if(disposed)return;
          if(blob&&URL.createObjectURL){
            const url=URL.createObjectURL(blob);urls.add(url);item.src=url;item.normalized=true;
          }
          done();
        },'image/webp',.86);
      }catch(_){done();}
    };
    if((introOptIn||!matchMedia('(prefers-reduced-motion:reduce)').matches)&&
      (introOptIn||!location.hash||location.hash==='#home'||location.hash==='#')){
      for(let i=1;i<=8;i++){
        const img=new Image(),path='assets/intro/'+String(i).padStart(2,'0')+'.webp';
        const item={i,path,src:path,state:'loading',img,normalized:false};records.push(item);
        const settle=ok=>{
          if(disposed||item.state!=='loading')return;
          item.src=img.src||path;
          if(!ok){item.state='missing';notify();return;}
          item.state='processing';
          // Image is already usable while downsampling; late transforms never
          // turn a valid photograph into a missing one.
          normalize(img,item,()=>{if(disposed)return;item.state='ready';notify();});
          notify();
        };
        img.decoding='async';img.fetchPriority=i<=2?'high':'auto';
        img.onload=()=>settle(img.naturalWidth>0);
        img.onerror=()=>settle(false);
        img.src=path;
        if(img.complete&&img.naturalWidth>0)settle(true);
      }
    }
    return {records,listeners,dispose(){
      disposed=true;listeners.clear();
      records.forEach(p=>{p.img.onload=null;p.img.onerror=null;p.img=null;});
      urls.forEach(url=>URL.revokeObjectURL(url));urls.clear();
    }};
  })();

  function setupOpeningMontage(playHero){
    const body=document.body,loader=document.getElementById('preloader');
    const reduced=matchMedia('(prefers-reduced-motion:reduce)');
    const pool=introPhotoPool, timers=new Set();
    let overlay=null,stage=null,waitLabel=null,started=false,finished=false,skipped=false,
        ownsLock=false,observer=null,released=false,deadline=false,reason='preloading';
    const inerted=[];let previousFocus=null;
    const ready=()=>pool.records.filter(p=>p.state==='ready'||p.state==='processing');
    const status=()=>({version:45,phase:reason,loaded:ready().length,optimized:pool.records.filter(p=>p.normalized).length,introOptIn,
      pending:pool.records.filter(p=>p.state==='loading'||p.state==='processing').map(p=>p.path),
      missing:pool.records.filter(p=>p.state==='missing').map(p=>p.path),
      reducedMotion:reduced.matches,hash:location.hash});
    window.ReflexonsIntro={status};
    const later=(fn,ms)=>{const id=setTimeout(()=>{timers.delete(id);fn();},ms);timers.add(id);return id;};
    function cleanup(){
      timers.forEach(clearTimeout);timers.clear();observer?.disconnect();
      pool.listeners.delete(maybeStart);
      document.removeEventListener('reflexons:intro-complete',release);
      document.removeEventListener('keydown',onKey,true);
      document.removeEventListener('click',onBootSkip,true);
      document.removeEventListener('visibilitychange',onVisibility);
      reduced.removeEventListener?.('change',onReduced);
    }
    function finish(immediate=false,why='completed'){
      if(finished)return;
      finished=true;reason=why;cleanup();playHero();
      const remove=()=>{
        overlay?.remove();pool.dispose();body.classList.remove('rx-opening-active');
        if(ownsLock)body.classList.remove('loading');
        inerted.forEach(el=>{el.inert=false;});
        if(previousFocus?.isConnected&&!previousFocus.closest?.('#preloader'))previousFocus.focus?.({preventScroll:true});
      };
      if(overlay&&!immediate){
        overlay.classList.add('rx-montage-exit');setTimeout(remove,560);
      }else remove();
    }
    function onKey(e){
      if(e.key!=='Escape')return;
      skipped=true;
      if(released){e.preventDefault();finish(true,'skipped');}
    }
    function onBootSkip(e){if(e.target.closest?.('#bootSkip')){skipped=true;if(released)finish(true,'skipped');}}
    function onVisibility(){
      if(document.hidden&&started)finish(true,'tab-hidden-during-animation');
      else if(!document.hidden)maybeStart();
    }
    function onReduced(){if(reduced.matches&&!introOptIn){skipped=true;if(released)finish(true,'reduced-motion');}}
    if((reduced.matches&&!introOptIn)||body.classList.contains('motion-paused')){
      finish(true,'reduced-or-paused-motion');return;
    }
    if(!introOptIn&&location.hash&&location.hash!=='#home'&&location.hash!=='#'){
      finish(true,'direct-section-link');return;
    }
    document.addEventListener('keydown',onKey,true);
    document.addEventListener('click',onBootSkip,true);
    document.addEventListener('visibilitychange',onVisibility);
    reduced.addEventListener?.('change',onReduced);
    pool.listeners.add(maybeStart);

    function prepare(){
      if(overlay||finished||skipped||(reduced.matches&&!introOptIn))return;
      overlay=make('div');overlay.id='rx-opening-montage';
      if(introOptIn)overlay.classList.add('rx-intro-opt-in');
      overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');
      overlay.setAttribute('aria-label','Reflexons opening photo montage');
      stage=make('div','rx-montage-stage');stage.setAttribute('aria-hidden','true');
      waitLabel=make('div','rx-montage-wait');waitLabel.setAttribute('role','status');
      waitLabel.textContent='Preparing highlights';
      const skip=make('button','rx-montage-skip');skip.type='button';skip.textContent='Skip intro';
      skip.addEventListener('click',()=>finish(true,'skipped'));
      overlay.append(stage,waitLabel,skip);body.append(overlay);
      body.classList.add('rx-opening-active');
    }
    function lock(){
      if(ownsLock)return;
      ownsLock=true;body.classList.add('loading');
      previousFocus=document.activeElement;
      Array.from(body.children).forEach(el=>{
        if(el===overlay||el===loader||el.matches('script,style,link')||el.inert)return;
        el.inert=true;inerted.push(el);
      });
      overlay.querySelector('button')?.focus({preventScroll:true});
    }
    function addShot(photo,index){
      if(finished||!stage)return;
      // Keep at most three full-screen layers. Older layers stay still while
      // the next frame reveals, so there are no gaps or flashing black cards.
      const old=Array.from(stage.children);
      old.forEach((el,i)=>{if(i<old.length-2)el.remove();});
      const frame=make('figure','rx-montage-shot');
      if(index===0)frame.classList.add('rx-montage-first');
      for(let k=0;k<4;k++){
        const strip=make('div','rx-montage-slice');
        strip.style.backgroundImage='url("'+photo.src.replace(/"/g,'%22')+'")';
        strip.style.setProperty('--strip-top',Math.max(0,k*25-.12)+'%');
        strip.style.setProperty('--strip-bottom',Math.max(0,(3-k)*25-.12)+'%');
        strip.style.setProperty('--strip-delay',(index===0?0:k*38)+'ms');
        strip.style.setProperty('--strip-x',k%2===0?'-14%':'14%');
        frame.append(strip);
      }
      stage.append(frame);
    }
    function spread(photos){
      if(finished||!overlay||photos.length<2)return;
      const fan=make('div','rx-montage-spread');fan.setAttribute('aria-hidden','true');
      const count=Math.min(photos.length,6);fan.setAttribute('data-count',count);
      fan.style.setProperty('--fan-cols',count>=5?3:count===4?2:count);
      photos.slice(-count).forEach((photo,i)=>{
        const f=make('figure'),img=make('img');
        img.alt='';img.src=photo.src;img.decoding='async';
        f.style.setProperty('--fan-x',i%2===0?'-18%':'18%');
        f.style.setProperty('--fan-y',i<Math.ceil(count/2)?'-12%':'12%');
        f.style.setProperty('--fan-delay',(i*46)+'ms');
        f.append(img);fan.append(f);
      });
      overlay.append(fan);stage.classList.add('rx-montage-dissolve');
    }
    function maybeStart(){
      if(!released||started||finished)return;
      if(skipped||(reduced.matches&&!introOptIn)||body.classList.contains('motion-paused')){
        finish(true,skipped?'skipped':'reduced-or-paused-motion');return;
      }
      // Wait for the document to be visible (e.g. Live Server opens a background
      // browser tab). Do not silently abandon the intro just because it was hidden.
      if(document.hidden){
        if(deadline&&!ready().length){finish(true,'no-photos-loaded');return;}
        reason='waiting-for-visible-tab';return;
      }
      const photos=ready().slice().sort((a,b)=>a.i-b.i);
      const pending=pool.records.some(p=>p.state==='loading'||p.state==='processing');
      if(pending&&!deadline){reason='waiting-for-photos';return;}
      if(!photos.length){finish(true,'no-photos-loaded');return;}
      prepare();if(!overlay){finish(true,'overlay-unavailable');return;}
      lock();started=true;reason='playing';waitLabel.hidden=true;
      const cadence=photos.length>=6?410:470;
      photos.forEach((photo,i)=>later(()=>addShot(photo,i),i*cadence));
      const fanAt=(photos.length-1)*cadence+540;
      later(()=>spread(photos),fanAt);
      later(()=>finish(false),fanAt+880);
    }
    function release(){
      if(released||finished)return;
      released=true;observer?.disconnect();
      if(introOptIn&&location.hash&&location.hash!=='#home')window.scrollTo?.(0,0);
      if(skipped){finish(true,'skipped');return;}
      prepare();if(!overlay){finish(true,'overlay-unavailable');return;}
      lock();
      // Wait at most 4 seconds after boot, then animate every ready photo.
      // Even a single successful image works; missing files do not block.
      later(()=>{deadline=true;maybeStart();},4000);
      maybeStart();
    }
    // Wait for the loader's real release, but never permanently skip because
    // the event was missed or the script loaded after the original loader.
    if(loader&&!loader.hidden&&!loader.classList.contains('done')){
      if('MutationObserver' in window){
        observer=new MutationObserver(()=>{
          if(loader.classList.contains('done')){
            if(!skipped)prepare();
            later(release,450);
          }
        });
        observer.observe(loader,{attributes:true,attributeFilter:['class']});
      }
      document.addEventListener('reflexons:intro-complete',release,{once:true});
      later(()=>{
        if(loader.hidden||loader.classList.contains('done'))release();
        else finish(true,'loader-timeout');
      },6500);
    }else release();
  }

  function init() {
    const home=document.getElementById('home');
    const inner=home?.querySelector('.hero-in');
    const video=document.getElementById('bgv');
    const title=inner?.querySelector('h1');
    const tag=document.getElementById('festTag');
    const count=inner?.querySelector('.count');
    const note=document.getElementById('dateNote');
    const ctas=inner?.querySelector('.ctas');
    if (!inner || !video || !title || !tag || !count || !note || !ctas) return;
    document.body.classList.add('rx-editorial');
    setupEventShutters();
    const mobileDock=document.getElementById('dock');
    if(mobileDock){
      const syncDock=()=>{
        if(!matchMedia('(max-width:900px)').matches){
          document.body.style.removeProperty('--rx-mobile-dock');return;
        }
        const height=Math.ceil(mobileDock.getBoundingClientRect().height);
        if(height>0)document.body.style.setProperty('--rx-mobile-dock',height+'px');
      };
      syncDock();
      if('ResizeObserver' in window)new ResizeObserver(syncDock).observe(mobileDock);
      addEventListener('resize',syncDock,{passive:true});
    }


    // Move, rather than clone, all functional elements so existing listeners
    // and the countdown's element references continue to work.
    const heading=make('div','rx-hero-heading');
    const kicker=make('div','rx-hero-kicker');
    const uni=make('span');
    uni.textContent='University of Calcutta · CSE';
    kicker.append(uni,tag);
    heading.append(kicker,title);

    // Move the original video node (including its existing playback listeners)
    // into a dedicated full-width film section below Events.
    const film=make('section','rx-feature-film');
    film.setAttribute('aria-label','Reflexons festival film');
    const filmTitle=make('h2','rx-film-title');
    filmTitle.textContent='THE REFLEXONS EXPERIENCE';
    const filmFrame=make('div','rx-film-stage');
    video.classList.remove('bgv','on');
    video.classList.add('rx-feature-video');
    video.muted=true;video.defaultMuted=true;video.loop=true;
    video.playsInline=true;video.autoplay=true;
    video.removeAttribute('aria-hidden');
    video.setAttribute('aria-label','Reflexons festival footage');
    filmFrame.append(video);
    film.append(filmTitle,filmFrame);
    const events=document.getElementById('events');
    if(events)events.after(film);
    else document.getElementById('explore')?.after(film);
    if(!document.body.classList.contains('motion-paused')) {
      try {video.play()?.catch(()=>{});}catch(_){}
    }

    const footer=make('div','rx-hero-footer');
    const time=make('div','rx-time-block');
    time.append(note,count);
    const next=document.getElementById('nextUp');
    const about=document.querySelector('#explore .about-fest');
    if(next && about) {next.classList.add('rx-about-next');about.append(next);}
    // Remove the repeated department/location prose and decorative old stripe
    // by replacing the hero's child arrangement. About and Contact retain them.
    inner.replaceChildren(heading,footer);
    footer.append(time,ctas);
    home.querySelector('.shade')?.remove();
    // Keep the spotlight element for older effects scripts, but do not render it.
    const spot=home.querySelector('.spot');
    if(spot) spot.style.setProperty('display','none','important');

    // Scale the original brand wordmark to fill the available line exactly.
    function fitHeadline() {
      title.style.removeProperty('--rx-title-size');
      const available=title.clientWidth;
      const parts=Array.from(title.children);
      if(!available||!parts.length)return;
      const style=getComputedStyle(title);
      const base=parseFloat(style.fontSize);
      const gap=parseFloat(style.columnGap)||0;
      const used=parts.reduce((n,part)=>n+part.getBoundingClientRect().width,0)+gap*(parts.length-1);
      if(used>0 && base>0)title.style.setProperty('--rx-title-size',Math.floor(base*available/used*.91)+'px');
    }
    fitHeadline();
    document.fonts?.ready.then(fitHeadline);
    if('ResizeObserver' in window){
      let lastWidth=0;
      new ResizeObserver(()=>{const w=inner.clientWidth;if(w!==lastWidth){lastWidth=w;fitHeadline();}}).observe(inner);
    } else addEventListener('resize',fitHeadline,{passive:true});

    // Existing About section becomes an image/text spread and clean jump menu.
    const layout=document.querySelector('#explore .explore-layout');
    const visuals=[filmFrame],texts=[];
    if(layout && about) {
      const photo=stack('rx-about-visual',archive.about);
      layout.insertBefore(photo,about);
      visuals.push(photo);
      const aboutTitle=about.querySelector('h2');
      if(aboutTitle){
        aboutTitle.innerHTML='<span class="rx-about-line">ONE <em>DEPARTMENT.</em></span><span class="rx-about-line">MANY <em>GENERATIONS.</em></span>';
        aboutTitle.classList.add('rx-title-group');
      }
    }

    // Reuse the existing statement, not a new standalone showcase section.
    const band=document.querySelector('.bigband');
    if(band) {
      const words=make('div','rx-band-words');
      const rows=Array.from(band.querySelectorAll('.bb'));
      const spread=make('div','rx-band-layout');
      const photo=stack('rx-band-visual',archive.band);
      words.append(...rows);
      spread.append(words,photo);
      band.replaceChildren(spread);
      visuals.push(photo);words.classList.add('rx-title-group');
    }
    const reunion=document.getElementById('reunion');
    if(reunion) {
      // Preserve archive data and year controls. Redirect only the old invitation
      // image if it still points to the gallery in the previous reunion script.
      const invite=reunion.querySelector('.ra-invite-photo img');
      if(invite && /assets\/gallery\//i.test(invite.getAttribute('src')||'')){
        invite.src=archive.invite;
        invite.alt='Reflexons reunion archive photograph';
        const cap=invite.closest('figure')?.querySelector('figcaption');
        if(cap)cap.textContent='From the reunion archive';
      }
      const still=stack('rx-interlude',archive.interlude);
      reunion.after(still);visuals.push(still);
    }
    // Start the hero only after the existing loader releases the page.
    function playIntro(){
      if(document.body.classList.contains('rx-intro-played'))return;
      document.body.classList.add('rx-intro-played');
    }
    setupOpeningMontage(playIntro);
    // Main section headings and meaningful introduction text enter as they scroll into view.
    texts.push(...document.querySelectorAll('#explore .about-fest > p, #explore .about-fest .fest-facts, #events .section-note, #reunion .reunion-invite > p, #register .registration-card > p'));
    // Do not hide unfinished content: the animation plays only on entry.
    if('IntersectionObserver' in window) {
      const watcher=new IntersectionObserver(entries=>{
        entries.forEach(entry=>{
          if(!entry.isIntersecting)return;
          if(!document.body.classList.contains('motion-paused') &&
             !matchMedia('(prefers-reduced-motion:reduce)').matches) {
            entry.target.classList.add(visuals.includes(entry.target)?'rx-visual-in':'rx-text-in');
          }
          watcher.unobserve(entry.target);
        });
      },{threshold:.12});
      [...visuals,...texts].filter(Boolean).forEach(el=>watcher.observe(el));

      // Animate the editorial headlines independently of card/photo reveals.
      // The hero h1 is intentionally excluded: its approved cutout and intro
      // are managed separately by the original effects script.
      const titleWatcher=new IntersectionObserver(entries=>{
        entries.forEach(entry=>{
          if(!entry.isIntersecting)return;
          if(!document.body.classList.contains('motion-paused') &&
             !matchMedia('(prefers-reduced-motion:reduce)').matches) {
            entry.target.classList.add('rx-title-enter');
          }
          titleWatcher.unobserve(entry.target);
        });
      },{rootMargin:'0px 0px 24px 0px',threshold:0});
      const headingSelector=[
        'section[id] > h2', '.rx-film-title', '.rx-band-words',
        '#explore .about-fest h2', '#reunion .rx-overview-heading',
        '#reunion .reunion-invite h3', '#register .registration-card h3',
        '#contact h3'
      ].join(',');
      document.querySelectorAll(headingSelector).forEach(el=>{
        if(el.closest('#home'))return;
        el.classList.add('rx-scroll-title');
        titleWatcher.observe(el);
      });
    }

  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();