(function () {
  /* ===== EDIT REAL INFORMATION HERE ===== */
  // Add genuine photos to assets/gallery/. Missing files are automatically omitted. Optional: caption:'Event name', alt:'Description', src:'assets/gallery/photo.jpg'.
  const GALLERY = [
    {s:'1',c:'Highlights'},{s:'2',c:'Highlights'},
    {s:'3',c:'Highlights'},{s:'4',c:'Highlights'},
    {s:'5',c:'Highlights'},{s:'6',c:'Highlights'},
    {s:'7',c:'Highlights'},{s:'8',c:'Highlights'}
  ];
  // Committee intentionally empty until the official member list is supplied.
  const COMMITTEE = [
    
  ];
  // Uploaded logo inventory. Set status to 'past' or 'current' only after
  // the organising team verifies the actual sponsorship relationship.
  // All 16 uploaded logos were confirmed as past partners. New sponsors: status:'current'.
  const SPONSOR_LOGOS = [
    {n:'91.9 FM',img:'assets/sponsors/919fm.png',status:'past'},
    {n:'AMD',img:'assets/sponsors/amd.png',status:'past'},
    {n:'Apollo',img:'assets/sponsors/apollo.png',status:'past'},
    {n:'Calcutta Times',img:'assets/sponsors/Calcutta_times.png',status:'past'},
    {n:'EILM',img:'assets/sponsors/Eilm.png',status:'past'},
    {n:'MD Computers',img:'assets/sponsors/mdcomputers.png',status:'past'},
    {n:'Mio Amore',img:'assets/sponsors/mioamore.png',status:'past'},
    {n:'Nimbus',img:'assets/sponsors/nimbus.png',status:'past'},
    {n:'Red Bull',img:'assets/sponsors/redbull.png',status:'past'},
    {n:'Red FM 93.5',img:'assets/sponsors/Redfm.png',status:'past'},
    {n:'Rene',img:'assets/sponsors/Rene.png',status:'past'},
    {n:'Rice Education',img:'assets/sponsors/RiceEdu.png',status:'past'},
    {n:'Sangbad Pratidin',img:'assets/sponsors/Sangbad_Pratidin.png',status:'past'},
    {n:'SUSE',img:'assets/sponsors/SUSE.png',status:'past'},
    {n:'The Telegraph',img:'assets/sponsors/The_Telegraph.png',status:'past'},
    {n:'Zen Mobile',img:'assets/sponsors/ZenMobile.png',status:'past'}
  ];
  const SPONSORS_NOW = SPONSOR_LOGOS.filter(s=>s.status==='current');
  const SPONSORS_PAST = SPONSOR_LOGOS.filter(s=>s.status==='past');
  const SPONSORS_PREVIEW = SPONSOR_LOGOS.filter(s=>s.status==='pending');
  const LOCAL_PREVIEW = /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/.test(location.hostname)||location.protocol==='file:';
  const SPONSOR_BROCHURE = ''; // official public HTTPS link when approved
  const CONTACT = {
    email:'reflexonscucse.tech@gmail.com', // last year's email; confirm before publishing
    emailConfirmed:false,
    address:'JD-2, Sector 3, Salt Lake City, Calcutta University (Technology Campus), Kolkata - 700098, West Bengal, India',
    people:[
      {role:'Event enquiries',name:'',tel:''},
      {role:'PR enquiries',name:'',tel:''}
    ],
    // Paste the official URL next to each platform. Empty links remain visible but inactive.
    social:[
      ['Instagram','https://www.instagram.com/reflexons4u?knvt=endnNjdxcGc5Mjdu'],
      ['Facebook','https://www.facebook.com/share/1HhwyvwhkU/'],
      ['YouTube','https://youtube.com/@reflexonscucse?si=oB5ry2H2RIF3vcLU'],
      ['LinkedIn',''],
      ['WhatsApp','']
    ]
  };
  // Replace pending answers after the organising committee confirms them.
  const FAQ = [
    ['What is Reflexons?', 'The annual tech fest and reunion of the Department of Computer Science and Engineering, University of Calcutta.'],
    ['When is Reflexons 2027?', REFLEXONS.scheduleConfirmed ? 'See the Schedule section for the confirmed programme.' : 'The official dates will be announced when the programme is finalised.'],
    ['Where is it held?', 'Technology Campus, Salt Lake, Kolkata. Check the final schedule for event-specific venues.'],
    ['Who can participate?', 'Eligibility criteria will be announced with the event rules.'],
    ['Is there a registration fee?', 'Any fees will be announced on the official registration forms.'],
    ['I am an alumnus. How do I join the reunion?', 'See the Reunion and Register sections for the alumni registration form.'],
    ['Will certificates be provided?', 'Certificate details will be announced by the organising team.']
  ];
  /* ======================================== */

  const $ = id => document.getElementById(id);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const filled = v => !!String(v ?? '').trim() && !/\[EDIT\]/i.test(v);
  const link = v => { try { const u=new URL(v); return ['https:','http:'].includes(u.protocol)?u.href:''; } catch { return ''; } };
  const empty = (title,body) => `<div class="empty-state"><h3>${esc(title)}</h3><p>${esc(body)}</p></div>`;
  const emailReady = CONTACT.emailConfirmed && filled(CONTACT.email);

  // Programme update and navigation summaries.
  $('announcement').innerHTML = REFLEXONS.scheduleConfirmed
    ? '<small class="eyebrow">Programme update</small><p>Explore the confirmed <a href="#schedule">event schedule →</a></p>'
    : '<small class="eyebrow">2027 programme</small><p>Final dates and registrations will be announced soon. <a href="#events">View the planned events →</a></p>';
  $('pcEvents').textContent = EVENTS.length + (REFLEXONS.scheduleConfirmed?' events':' planned events');
  $('pcSched').textContent = REFLEXONS.scheduleConfirmed ? 'Programme' : 'Draft programme';

  // Shared registration settings are in index.html; reunion.js uses the same alumni link.
  const registerCard = (kind,title,copy,url,detailsHref,detailsText,extraClass='') => {
    const open=link(url);
    return `<article class="rg registration-card ${extraClass}">
      <div class="registration-head"><small>${esc(kind)}</small><span class="reg-state${open?' available':''}">${open?'Form available':'Form pending'}</span></div>
      <h3>${esc(title)}</h3><p>${esc(copy)}</p>
      ${open?`<a class="cta" href="${esc(open)}" target="_blank" rel="noopener">Open registration ↗</a>`:`<a class="cta ghost" href="${detailsHref}">${detailsText} →</a>`}
    </article>`;
  };
  $('regGrid').innerHTML =
    registerCard('Participants','Event registration','View the competitions and check their details before registering.',REFLEXONS.participantsForm,'#events','Explore events')+
    registerCard('Alumni','Alumni registration','Join the reunion when the official alumni form becomes available.',REFLEXONS.alumniForm,'#reunion','Explore the reunion','alumni-register');

  // Gallery: create tiles immediately, let each photo appear independently.
  // Optional thumb: 'assets/gallery/thumbs/1.webp' for a smaller grid image.
  // Full-size original (src or numbered JPG) is used in the lightbox.
  const galEl=$('gGrid'), chipsEl=$('gChips'), lb=$('lb'), lbImg=$('lbImg');
  const gallery=$('gallery'), galleryTop=$('galleryTop'), galleryStatus=$('galleryStatus');
  const src=g=>g.src||`assets/gallery/${g.s}.jpg`;
  const photos=GALLERY.map(g=>({g,state:'loading',tile:null}));
  let gcat='All', gList=[], gi=0;
  const matches=p=>gcat==='All'||p.g.c===gcat;

  function syncGallery(){
    const usable=photos.filter(p=>p.state!=='error');
    const visible=usable.filter(matches);
    const ready=visible.filter(p=>p.state==='ready').length;
    const pending=visible.length-ready;
    photos.forEach(p=>{if(p.tile)p.tile.hidden=p.state==='error'||!matches(p);});
    gallery.classList.toggle('nogal',!usable.length);
    galleryTop.hidden=!usable.length;
    galleryStatus.hidden=!!usable.length;
    if(!usable.length)galleryStatus.innerHTML='<h3>Memories from Reflexons</h3><p>Gallery photographs are currently unavailable.</p>';
    $('galleryCount').textContent=pending
      ? `${ready} / ${visible.length} photos loaded`
      : `${ready} photo${ready===1?'':'s'}`;
    [...chipsEl.children].forEach(b=>{
      const on=b.dataset.c===gcat;
      b.classList.toggle('on',on);
      b.setAttribute('aria-pressed',String(on));
      b.hidden=b.dataset.c!=='All'&&!usable.some(p=>p.g.c===b.dataset.c);
    });
    if(gcat!=='All'&&!visible.length){gcat='All';syncGallery();}
  }

  chipsEl.hidden=false;
  chipsEl.innerHTML=['All',...new Set(GALLERY.map(g=>g.c))].map(c=>`<button type="button" data-c="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join('');
  galEl.innerHTML=photos.map(({g},i)=>`<button type="button" class="gt is-loading" data-i="${i}" disabled aria-label="View ${esc(g.caption||g.c)} photo ${i+1}"><img alt="${esc(g.alt||g.caption||g.c+' at Reflexons')}" loading="eager" decoding="async" fetchpriority="low"><span class="gt-caption"><small>${esc(g.c)}</small>${filled(g.caption)?`<strong>${esc(g.caption)}</strong>`:''}</span></button>`).join('');
  photos.forEach((p,i)=>{
    const tile=p.tile=galEl.children[i], im=tile.querySelector('img');
    const done=()=>{
      if(p.state!=='loading')return;
      p.state='ready';
      tile.disabled=false;
      tile.classList.remove('is-loading');
      syncGallery();
    };
    let useThumb=!!p.g.thumb;
    im.onload=done;
    im.onerror=()=>{
      if(useThumb){useThumb=false;im.src=src(p.g);return;}
      p.state='error';
      syncGallery();
    };
    im.src=p.g.thumb||src(p.g);
    if(im.complete&&im.naturalWidth>0)done();
  });
  syncGallery();
  chipsEl.onclick=e=>{
    const b=e.target.closest('button');
    if(b){gcat=b.dataset.c;syncGallery();}
  };
  function showLb(n){
    if(!gList.length)return;
    gi=(n+gList.length)%gList.length;
    lbImg.src=src(gList[gi]); lbImg.alt=gList[gi].alt||gList[gi].c+' at Reflexons';
    $('lbPrev').disabled=$('lbNext').disabled=gList.length<2;
    $('lbCaption').textContent=(gList[gi].caption||gList[gi].c)+' · '+(gi+1)+' / '+gList.length;
  }
  galEl.onclick=e=>{
    const b=e.target.closest('.gt');
    if(!b||b.disabled)return;
    const selected=photos[+b.dataset.i];
    gList=photos.filter(p=>p.state==='ready'&&matches(p)).map(p=>p.g);
    const n=gList.indexOf(selected.g);
    if(n>=0){showLb(n);lb.showModal();}
  };
  $('lbClose').onclick=()=>lb.close();
  $('lbPrev').onclick=()=>showLb(gi-1);$('lbNext').onclick=()=>showLb(gi+1);
  lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();showLb(gi-1);} if(e.key==='ArrowRight'){e.preventDefault();showLb(gi+1);}});
  lbImg.onerror=()=>{if(lb.open)lb.close();};
  lb.onclick=e=>{if(e.target===lb)lb.close();};

  // Committee: search real names/roles, show initials if a profile photograph is unavailable.
  const people=COMMITTEE.filter(p=>filled(p.name));
  const teamGrid=$('cmGrid'), teamSearch=$('teamSearch');
  const initials=name=>String(name).trim().split(/\s+/).slice(0,2).map(x=>x[0].toUpperCase()).join('');
  function teamCard(p){
    const phone=String(p.tel||'').replace(/[^+0-9]/g,'');
    return `<article class="team-card">
      <div class="team-avatar" aria-hidden="true"><span>${esc(initials(p.name))}</span>${filled(p.img)?`<img src="${esc(p.img)}" alt="" loading="lazy">`:''}</div>
      <h3>${esc(p.name)}</h3><p>${esc(p.role)}</p>
      ${filled(p.tel)&&phone?`<a href="tel:${esc(phone)}">Call ${esc(p.tel)}</a>`:''}
    </article>`;
  }
  function drawTeam(){
    if(!people.length){
      teamGrid.innerHTML=empty('Committee announcement pending','The confirmed committee members and event coordinators will be introduced here.');
      $('teamTools').hidden=true;
      return;
    }
    $('teamTools').hidden=false;
    const query=teamSearch.value.trim().toLowerCase();
    const filtered=people.filter(p=>[p.name,p.role,p.g||''].some(x=>String(x||'').toLowerCase().includes(query)));
    $('teamCount').textContent=filtered.length+' of '+people.length+' members';
    const groups=[...new Set(filtered.map(p=>p.g||'Organising committee'))];
    teamGrid.innerHTML=groups.length?groups.map(g=>`<section class="team-group"><h3 class="cmGrp">${esc(g)}</h3><div class="team-cards">${filtered.filter(p=>(p.g||'Organising committee')===g).map(teamCard).join('')}</div></section>`).join(''):
      empty('No matching members','Try another name or position.');
  }
  teamSearch.addEventListener('input',drawTeam);
  teamGrid.addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.remove();},true);
  drawTeam();

  // Sponsors: group confirmed partners by their real tier, never fabricate sponsors.
  const plate = s => {
    const o=typeof s==='string'?{n:s}:s;
    const website=link(o.url);
    const inner=(o.img?`<img src="${esc(o.img)}" alt="${esc(o.n)}" loading="eager" decoding="async" fetchpriority="low">`:`<span>${esc(o.n)}</span>`)+(filled(o.tier)?`<small>${esc(o.tier)}</small>`: '');
    return website?`<a class="plate" href="${esc(website)}" target="_blank" rel="noopener">${inner}</a>`:`<div class="plate">${inner}</div>`;
  };
  const realSponsors=SPONSORS_NOW.filter(s=>filled(typeof s==='string'?s:s.n)).map(s=>typeof s==='string'?{n:s}:s);
  // Show all current sponsors in one row, with individual verified tier labels.
  $('spNow').innerHTML=realSponsors.length?`<div class="sponsor-board" id="currentSponsorRow">${realSponsors.map(plate).join('')}</div>`:
    empty('2027 partnerships','Confirmed sponsor names and logos will appear here once approved.');
  function logoFallback(e){if(e.target.tagName==='IMG'){const name=document.createElement('span');name.textContent=e.target.alt;e.target.replaceWith(name);}}
  $('spNow').addEventListener('error',logoFallback,true);
  $('spPast').addEventListener('error',logoFallback,true);
  $('pastBlock').hidden=!SPONSORS_PAST.length;
  $('spPast').innerHTML=SPONSORS_PAST.map(plate).join('');
  if(LOCAL_PREVIEW && SPONSORS_PREVIEW.length){
    const preview=document.createElement('div');
    preview.id='sponsorPreview';
    preview.innerHTML=`<h3 class="sub">Unclassified logos · local preview only</h3><div id="pendingSponsorRow" class="sponsor-board">${SPONSORS_PREVIEW.map(plate).join('')}</div>`;
    preview.addEventListener('error',logoFallback,true);
    $('sponsors').appendChild(preview);
  }
  const brochure=link(SPONSOR_BROCHURE);
  $('spBrochure').hidden=!brochure;
  if(brochure)$('spBrochure').href=brochure;


  // V15: compact, smooth scroll-linked rails without artificial vertical space.
  const style=document.createElement('style');
  style.id='reflexons-v15-motion';
  style.textContent=`
/* Per-section auroras: visible even in a full-page screenshot. */
body { background:#130a24; isolation:isolate; }
body::before { display:none !important; animation:none !important; }
body > .rh-aurora {
  position:relative; isolation:isolate; overflow:clip;
  background:#150b29 !important;
  border-color:#c5a3ff2b;
}
body > .rh-aurora::before {
  content:""; position:absolute; z-index:-1; pointer-events:none;
  inset:-19%;
  background:
    radial-gradient(ellipse at 19% 22%,#7536c8 0%,#48218a 17%,transparent 43%),
    radial-gradient(ellipse at 80% 74%,#8d48c9 0%,#54278c 17%,transparent 45%),
    radial-gradient(ellipse at 66% 14%,#4b2a9a 0%,transparent 43%),
    linear-gradient(135deg,#180a31 0%,#261048 46%,#10091e 100%);
  opacity:.94;
  animation:rhVioletWave 11s ease-in-out infinite alternate !important;
  animation-delay:var(--rh-delay,0s) !important;
  transform:translate3d(-6%,2%,0) scale(1.05);
}
body > .rh-aurora::after {
  content:""; position:absolute; inset:0; z-index:-1; pointer-events:none;
  background:linear-gradient(180deg,#0c051c50,transparent 30%,transparent 70%,#10071f60);
}
@keyframes rhVioletWave {
  0% { transform:translate3d(-12%,-8%,0) rotate(-6deg) scale(1.02); }
  50% { transform:translate3d(9%,8%,0) rotate(6deg) scale(1.16); }
  100% { transform:translate3d(-5%,11%,0) rotate(-2deg) scale(1.09); }
}
body.motion-paused > .rh-aurora::before { animation-play-state:paused !important; }

#gallery .rh-row, #sponsors .rh-row {
  display:flex !important; align-items:stretch; flex-wrap:nowrap;
  gap:14px; width:100%; max-width:var(--content,1160px);
  margin-inline:auto; overflow-x:auto; overflow-y:hidden;
  padding:6px 4px 13px;
  scroll-behavior:auto !important; scroll-snap-type:none !important;
  scrollbar-width:thin; scrollbar-color:#b99aff80 #21152f;
  overscroll-behavior-x:contain;
}
#gallery.nogal .rh-row, .rh-row[hidden] { display:none !important; }
#gallery .rh-row .gt {
  flex:0 0 clamp(232px,30vw,370px); height:clamp(155px,33vh,250px);
  aspect-ratio:auto; min-width:0; border:1px solid #d2b6ff55;
}
#gallery .rh-row .gt img { object-fit:cover; }
#gallery .rh-row .gt.is-loading { background:linear-gradient(120deg,#201333,#3b2357,#201333); }
#sponsors .rh-row .plate {
  flex:0 0 clamp(140px,16vw,190px); min-width:0; min-height:88px;
  height:88px; padding:10px 15px; border:1px solid #d1b1ff55;
  border-radius:11px; background:linear-gradient(145deg,#35234c,#1a122c);
}
#sponsors .rh-row .plate img { width:100%; max-width:100%; max-height:56px; object-fit:contain; }
#sponsors .rh-row .plate small { font-size:.68rem; }
.rh-row-bar { display:flex; align-items:center; justify-content:center; gap:12px; margin:8px auto 0; }
.rh-row-bar button { width:32px; height:32px; padding:0; display:grid; place-items:center; color:#ead8ff; background:#23183d; border:1px solid #b99aff65; border-radius:50%; font-size:1.2rem; }
.rh-meter { height:3px; width:min(180px,45%); border-radius:4px; background:#bea0ff32; overflow:hidden; }
.rh-meter span { display:block; width:100%; height:100%; background:#d6baff; transform:scaleX(0); transform-origin:left; }
@media(max-width:640px) {
  #gallery .rh-row .gt { flex-basis:min(78vw,320px); height:190px; }
  #sponsors .rh-row .plate { flex-basis:138px; }
}
@media print { body > .rh-aurora::before,body > .rh-aurora::after,.rh-row-bar { display:none!important; } }
/* Gallery only: compositor-friendly picture strip, no scrollLeft animation. */
#gallery .rh-gallery-window {
  width:100%; max-width:var(--content,1160px); margin-inline:auto;
  position:relative; overflow:clip; touch-action:pan-y;
}
#gallery.nogal .rh-gallery-window { display:none!important; }
#gallery #gGrid.rh-gallery-track {
  display:flex!important; flex-wrap:nowrap; align-items:stretch; gap:14px;
  width:max-content; max-width:none; margin:0; padding:5px 4px 9px;
  overflow:visible; will-change:transform; transform:translate3d(0,0,0);
}
#gallery .rh-gallery-track .gt {
  flex:0 0 clamp(230px,27vw,340px); width:clamp(230px,27vw,340px);
  height:clamp(160px,32vh,246px); aspect-ratio:auto; min-width:0;
  border:1px solid #d2b6ff55;
}
#gallery .rh-gallery-track .gt img { object-fit:cover; }
#gallery .rh-gallery-track .gt.is-loading { background:linear-gradient(120deg,#201333,#3b2357,#201333); }
@media(max-width:640px) {
  #gallery .rh-gallery-track .gt { flex-basis:min(78vw,310px);width:min(78vw,310px);height:190px; }
}
@media print { #gallery .rh-gallery-window { overflow:visible; } #gallery #gGrid.rh-gallery-track { display:flex!important;flex-wrap:wrap;width:auto;transform:none!important; } }

`;
  document.head.appendChild(style);
  document.querySelectorAll('body > .explore,body > .events,body > .reunion,body > .schedule,body > .blk,body > .bigband,body > .foot').forEach((el,i)=>{
    el.classList.add('rh-aurora');
    el.style.setProperty('--rh-delay',(-i*1.4)+'s');
  });
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=n=>Math.max(0,Math.min(1,n));
  function makeRail(el,direction,label){
    if(!el)return null;
    el.classList.add('rh-row');
    el.setAttribute('role','region');el.setAttribute('aria-label',label);el.tabIndex=0;
    const controls=document.createElement('div'); controls.className='rh-row-bar';
    controls.innerHTML='<button type="button" aria-label="Previous items">‹</button><div class="rh-meter" aria-hidden="true"><span></span></div><button type="button" aria-label="Next items">›</button>';
    el.after(controls);
    const meter=controls.querySelector('.rh-meter span'), buttons=controls.querySelectorAll('button');
    const r={el,direction,controls,meter,buttons,max:0,target:0,value:0,manual:false,initialized:false};
    function manual(){r.manual=true;}
    el.addEventListener('pointerdown',manual,{passive:true});
    el.addEventListener('keydown',manual);
    el.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY))manual();},{passive:true});
    el.addEventListener('focusin',manual);
    el.addEventListener('scroll',()=>{
      if(r.manual){r.value=el.scrollLeft;r.target=r.value;paintMeter(r);}
    },{passive:true});
    buttons.forEach((btn,i)=>btn.addEventListener('click',()=>{
      manual();el.scrollTo({left:el.scrollLeft+(i?1:-1)*Math.max(150,el.clientWidth*.75),behavior:reduced.matches?'auto':'smooth'});
    }));
    return r;
  }
  const rails=[
    makeRail($('currentSponsorRow'),'right','Current sponsor logos'),
    makeRail($('spPast'),'left','Past sponsor logos'),
    makeRail($('pendingSponsorRow'),'left','Unclassified logos')
  ].filter(Boolean);
  const motionOff=()=>document.body.classList.contains('motion-paused');
  function paintMeter(r){
    r.meter.style.transform='scaleX('+(r.max?clamp(r.el.scrollLeft/r.max):0)+')';
    r.buttons[0].disabled=r.el.scrollLeft<=1;
    r.buttons[1].disabled=r.el.scrollLeft>=r.max-1;
  }
  function measure(){
    rails.forEach(r=>{
      r.max=r.el.getClientRects().length?Math.max(0,r.el.scrollWidth-r.el.clientWidth):0;
      r.controls.hidden=r.max<=2;
      if(!r.initialized&&r.max>2){
        r.initialized=true;
        r.value=r.target=motionOff()?r.el.scrollLeft:(r.direction==='right'?r.max:0);
        r.el.scrollLeft=r.value;
      }
      r.value=Math.max(0,Math.min(r.max,r.value));
      paintMeter(r);
    });
  }
  let raf=0,last=0;
  function tick(now){
    raf=0;
    const dt=last?Math.min(50,now-last):16;last=now;
    const nav=document.querySelector('.top');
    const top=(nav?nav.getBoundingClientRect().height:68)+12;
    let moving=false;
    rails.forEach(r=>{
      if(r.max<=2||r.manual||motionOff())return;
      const rect=r.el.getBoundingClientRect();
      // Across the natural vertical viewport passage, traverse the full row.
      const start=innerHeight-rect.height*.18;
      const end=Math.min(top,start-80);
      const progress=clamp((start-rect.top)/Math.max(80,start-end));
      r.target=r.max*(r.direction==='right'?1-progress:progress);
      // Frame-rate independent easing, no forced wheel events or layout movement.
      const delta=r.target-r.value;
      if(Math.abs(delta)>.5){r.value+=delta*(1-Math.exp(-dt/70));moving=true;}
      else r.value=r.target;
      r.el.scrollLeft=r.value;
      paintMeter(r);
    });
    if(moving)raf=requestAnimationFrame(tick);else last=0;
  }
  function request(){if(!raf)raf=requestAnimationFrame(tick);}
  function refresh(){measure();request();}
  addEventListener('scroll',()=>{
    // Resume scroll-driven movement only when the visitor moves the page.
    rails.forEach(r=>{if(!r.el.matches(':focus-within')&&!r.controls.matches(':focus-within'))r.manual=false;});
    request();
  },{passive:true});
  addEventListener('resize',refresh,{passive:true});
  addEventListener('load',refresh,{once:true});
  $('motionToggle')?.addEventListener('click',refresh);
  reduced.addEventListener?.('change',refresh);
  if('ResizeObserver' in window){
    const obs=new ResizeObserver(refresh);rails.forEach(r=>obs.observe(r.el));
  }
  if('MutationObserver' in window){
    const obs=new MutationObserver(refresh);
    obs.observe(galEl,{subtree:true,attributes:true,attributeFilter:['hidden'],childList:true});
  }
  document.fonts?.ready.then(refresh);
  refresh();

  // A separate GPU-friendly gallery. Movement is independent of the sponsor rails.
  function setupGalleryMotion(){
    const viewport=document.createElement('div');
    viewport.className='rh-gallery-window';
    viewport.setAttribute('role','region');viewport.setAttribute('aria-label','Gallery photographs');
    viewport.tabIndex=0;
    galEl.before(viewport);viewport.appendChild(galEl);
    galEl.classList.add('rh-gallery-track');
    const controls=document.createElement('div');controls.className='rh-row-bar';
    controls.innerHTML='<button type="button" aria-label="Previous gallery photos">‹</button><div class="rh-meter" aria-hidden="true"><span></span></div><button type="button" aria-label="Next gallery photos">›</button>';
    viewport.after(controls);
    const meter=controls.querySelector('.rh-meter span'),buttons=controls.querySelectorAll('button');
    let max=0,x=0,target=0,frame=0,previous=0,manual=false,initialized=false;
    const paused=()=>document.body.classList.contains('motion-paused');
    const bound=v=>Math.max(0,Math.min(max,v));
    function paint(){
      galEl.style.transform='translate3d('+(-x).toFixed(2)+'px,0,0)';
      meter.style.transform='scaleX('+(max?x/max:0)+')';
      buttons[0].disabled=x<=1;buttons[1].disabled=x>=max-1;
    }
    function run(now){
      frame=0;
      const dt=previous?Math.min(48,now-previous):16;previous=now;
      const delta=target-x;
      if(Math.abs(delta)<.25){x=target;paint();previous=0;return;}
      // Ease gently and cap speed so a quick wheel movement never jerks the strip.
      const step=Math.sign(delta)*Math.min(Math.abs(delta)*(1-Math.exp(-dt/165)),dt*1.35);
      x=bound(x+step);paint();
      frame=requestAnimationFrame(run);
    }
    function requestMove(to,instant=false){
      target=bound(to);
      if(instant){if(frame)cancelAnimationFrame(frame);frame=0;previous=0;x=target;paint();}
      else if(!frame)frame=requestAnimationFrame(run);
    }
    function scrollTarget(){
      const r=viewport.getBoundingClientRect(),nav=document.querySelector('.top');
      const top=(nav?nav.getBoundingClientRect().height:68)+8;
      // Begin just before the strip enters the viewport and finish at the top.
      // The longer travel window gives the photo track a slower visual pace.
      const start=innerHeight+r.height*.40;
      const end=top-r.height*.35;
      return max*(1-clamp((start-r.top)/Math.max(1,start-end)));
    }
    function measureGallery(){
      max=viewport.getClientRects().length?Math.max(0,galEl.offsetWidth-viewport.clientWidth):0;
      controls.hidden=max<=2;
      if(!initialized&&max>2){initialized=true;requestMove(paused()?0:scrollTarget(),true);}
      else {x=bound(x);target=bound(target);paint();}
      if(!manual&&!paused())requestMove(scrollTarget());
    }
    buttons.forEach((button,i)=>button.addEventListener('click',()=>{
      manual=true;requestMove(target+(i?1:-1)*Math.max(180,viewport.clientWidth*.67));
    }));
    viewport.addEventListener('keydown',e=>{
      if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
      e.preventDefault();manual=true;requestMove(target+(e.key==='ArrowRight'?1:-1)*Math.max(180,viewport.clientWidth*.67));
    });
    // Keep a focused thumbnail fully visible for keyboard navigation.
    viewport.addEventListener('focusin',e=>{
      const tile=e.target.closest('.gt');if(!tile)return;
      manual=true;
      const a=tile.getBoundingClientRect(),b=viewport.getBoundingClientRect();
      if(a.left<b.left)requestMove(x+a.left-b.left,true);
      else if(a.right>b.right)requestMove(x+a.right-b.right,true);
    });
    let touchStart=null,suppressClick=false;
    viewport.addEventListener('pointerdown',e=>{
      if(e.pointerType==='touch')touchStart={x:e.clientX,y:e.clientY};
    },{passive:true});
    viewport.addEventListener('pointerup',e=>{
      if(!touchStart)return;
      const dx=e.clientX-touchStart.x,dy=e.clientY-touchStart.y;touchStart=null;
      if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(dy)){
        suppressClick=true;manual=true;requestMove(target-Math.sign(dx)*Math.max(180,viewport.clientWidth*.70));
        setTimeout(()=>{suppressClick=false;},350);
      }
    },{passive:true});
    viewport.addEventListener('pointercancel',()=>{touchStart=null;});
    viewport.addEventListener('click',e=>{if(suppressClick){e.preventDefault();e.stopPropagation();}},true);
    addEventListener('scroll',()=>{
      if(!viewport.matches(':focus-within')&&!controls.matches(':focus-within'))manual=false;
      if(!manual&&!paused())requestMove(scrollTarget());
    },{passive:true});
    addEventListener('resize',measureGallery,{passive:true});
    addEventListener('load',measureGallery,{once:true});
    $('motionToggle')?.addEventListener('click',()=>{
      if(paused()){requestMove(x,true);}else{manual=false;measureGallery();}
    });
    if('ResizeObserver' in window){const obs=new ResizeObserver(measureGallery);obs.observe(viewport);obs.observe(galEl);}
    if('MutationObserver' in window){const obs=new MutationObserver(measureGallery);obs.observe(galEl,{subtree:true,attributes:true,attributeFilter:['hidden'],childList:true});}
    document.fonts?.ready.then(measureGallery);
    measureGallery();
  }
  setupGalleryMotion();

  // Searchable FAQ.
  $('faqList').innerHTML=FAQ.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')+'<p id="faqNone" class="empty-state" hidden>No matching questions. Try another search.</p>';
  $('faqSearch').oninput=e=>{
    const q=e.target.value.trim().toLowerCase();
    let shown=0;
    $('faqList').querySelectorAll('details').forEach(d=>{d.hidden=!d.textContent.toLowerCase().includes(q);if(!d.hidden)shown++;});
    $('faqNone').hidden=shown!==0;
  };

  // Contact and directions: avoid an empty embedded map on slow connections.
  $('cAddr').textContent=CONTACT.address;
  const mapQuery='University of Calcutta Technology Campus Salt Lake Kolkata';
  $('directions').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(mapQuery);
  if(REFLEXONS.mapEmbed){$('map').hidden=false;$('map').src='https://www.google.com/maps?q='+encodeURIComponent(mapQuery)+'&output=embed';}
  $('cEmail').hidden=!emailReady;
  $('emailStatus').textContent=emailReady?'':'Official email details are awaiting confirmation.';
  if(emailReady){$('cEmail').textContent=CONTACT.email;$('cEmail').href='mailto:'+CONTACT.email;}
  $('cPeople').innerHTML=CONTACT.people.filter(p=>filled(p.name)||filled(p.tel)).map(p=>
    `<div class="cm"><small>${esc(p.role)}</small>${filled(p.name)?`<h3>${esc(p.name)}</h3>`:''}${filled(p.tel)?`<span>${esc(p.tel)}</span>`:''}</div>`
  ).join('');

  // Keep the social dock visible. Only confirmed URLs become clickable.
  const ICON={
    Instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>',
    Facebook:'<path fill="currentColor" stroke="none" d="M13 22v-8h3l.5-4H13V8.2c0-1.1.3-1.8 1.9-1.8H17V3.1C16.6 3 15.5 3 14.3 3 11.8 3 10 4.5 10 7.3V10H7v4h3v8z"/>',
    YouTube:'<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.5l5 2.5-5 2.5z" fill="currentColor"/>',
    LinkedIn:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V16M8 7.6v.01M12 16v-5.5M12 13c0-1.6 1-2.6 2.4-2.6S16.5 11.4 16.5 13v3"/>',
    WhatsApp:'<path d="M3 21l1.6-4.6A8.5 8.5 0 1 1 8 19.6z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8c-1-.5-2-1.5-2.5-2.5l.8-1-1-2z"/>'
  };
  const social=CONTACT.social.map(([name,url])=>({name,url:link(url)}));
  const icon=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[n]||''}</svg>`;
  const dockItem=({name,url})=>url
    ? `<a class="social-link" href="${esc(url)}" target="_blank" rel="noopener" aria-label="Open official ${esc(name)}" title="${esc(name)}">${icon(name)}<span>${esc(name)}</span></a>`
    : `<span class="social-link is-pending" title="Official ${esc(name)} link coming soon" aria-label="${esc(name)} link pending">${icon(name)}<span>${esc(name)}</span></span>`;
  $('socialDock').hidden=false;
  $('socialDock').innerHTML=social.map(dockItem).join('');
  $('fSocial').innerHTML=social.map(({name,url})=>url
    ? `<a class="footer-social" href="${esc(url)}" target="_blank" rel="noopener" aria-label="Open official ${esc(name)}">${icon(name)}<span>${esc(name)}</span></a>`
    : `<span class="footer-social is-pending" title="Official link coming soon">${icon(name)}<span>${esc(name)}</span></span>`
  ).join('')+ (social.some(s=>!s.url)?'<p class="social-note">Official links will be added soon.</p>':'');
  $('fMail').textContent=emailReady?CONTACT.email:'';

  // Netlify Forms: activate only after configuration. No fake success on Live Server.
  const cform=document.querySelector('.cForm');
  cform.hidden=!REFLEXONS.contactFormEnabled;
  $('contactPending').hidden=REFLEXONS.contactFormEnabled;
  const submit=cform.querySelector('button[type="submit"]');
  cform.addEventListener('submit',async e=>{
    e.preventDefault();
    const msg=$('formMsg');
    if(!REFLEXONS.contactFormEnabled||/^(localhost|127\.0\.0\.1|0\.0\.0\.0)$/.test(location.hostname)||location.protocol==='file:'){
      msg.textContent='Message not sent. The form must be tested on the deployed Netlify site.';return;
    }
    submit.disabled=true;msg.textContent='Sending…';
    try{
      const body=new URLSearchParams(new FormData(cform));
      const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:body.toString()});
      if(!r.ok)throw new Error('Send failed');
      cform.reset();msg.textContent='Message submitted. Thank you.';
    }catch{msg.textContent=emailReady?'Could not send the message. Please email '+CONTACT.email+'.':'Could not send the message. Please try again later.';}
    finally{submit.disabled=false;}
  });
  $('year').textContent='2027';
})();