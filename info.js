(function () {
  /* ===== EDIT REAL INFORMATION HERE ===== */
  // Add genuine photos to assets/gallery/. Missing files are automatically omitted. Optional: caption:'Event name', alt:'Description', src:'assets/gallery/photo.jpg'.
  const GALLERY = [
    {s:'1',c:'Highlights'},{s:'2',c:'Highlights'},
    {s:'3',c:'Highlights'},{s:'4',c:'Highlights'},
    {s:'5',c:'Highlights'},{s:'6',c:'Highlights'},
    {s:'7',c:'Highlights'},{s:'8',c:'Highlights'},
    // Former opening photos: keep their existing paths, display only in Gallery.
    ...Array.from({length:8},(_,i)=>{
      const number=String(i+1).padStart(2,'0');
      return {src:'assets/intro/'+number+'.webp',c:'Highlights',
        alt:'Reflexons event photograph '+number,defer:true};
    })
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
      ['WhatsApp','https://whatsapp.com/channel/0029VbBQlru9sBI2FxPFSA35']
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
    registerCard('Participants','Event registration','Browse competitions and registration details.',REFLEXONS.participantsForm,'#events','Explore events')+
    registerCard('Alumni','Alumni registration','Reconnect at the alumni reunion.',REFLEXONS.alumniForm,'#reunion','Explore the reunion','alumni-register');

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
    chipsEl.hidden=new Set(usable.map(p=>p.g.c)).size<2;
    galleryTop.classList.toggle('rx-count-only',chipsEl.hidden);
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
  const deferredGallery=[];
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
    const load=()=>{
      im.src=p.g.thumb||src(p.g);
      if(im.complete&&im.naturalWidth>0)done();
    };
    if(p.g.defer)deferredGallery.push(load);else load();
  });
  // Former intro photos can be large: request them near the actual Gallery,
  // instead of competing with the video, loader and hero at startup.
  if(deferredGallery.length){
    const loadDeferred=()=>deferredGallery.splice(0).forEach(load=>load());
    if('IntersectionObserver' in window){
      const photoObserver=new IntersectionObserver((entries,observer)=>{
        if(entries.some(entry=>entry.isIntersecting)){
          observer.disconnect();loadDeferred();
        }
      },{rootMargin:'500px 0px',threshold:0});
      photoObserver.observe(gallery);
      window.addEventListener('beforeprint',loadDeferred,{once:true});
    }else loadDeferred();
  }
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
      teamGrid.innerHTML=empty('Committee announcement pending','Official committee list pending.');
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
    empty('2027 partnerships','2027 sponsors to be announced.');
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
    const r={el,direction,controls,meter,buttons,max:0,target:0,value:0,manual:false,manualUntil:0,visible:false,travel:direction==='right'?-1:1,initialized:false};
    function manual(){r.manual=true;r.manualUntil=performance.now()+2500;request();}
    el.addEventListener('pointerdown',manual,{passive:true});
    el.addEventListener('keydown',manual);
    el.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY))manual();},{passive:true});
    el.addEventListener('focusin',manual);
    el.addEventListener('scroll',()=>{
      if(r.manual){r.value=el.scrollLeft;r.target=r.value;r.manualUntil=performance.now()+2000;paintMeter(r);}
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
    let moving=false;
    rails.forEach(r=>{
      if(!r.visible||r.max<=2||motionOff()||document.hidden)return;
      if(r.manual){
        if(now<r.manualUntil){moving=true;return;}
        r.manual=false;r.value=r.el.scrollLeft;
      }
      // Slow, uninterrupted motion, with eased reversal at each end.
      // No clones, no abrupt wrap, and no frame work when the strip is offscreen.
      const remaining=r.travel>0?r.max-r.value:r.value;
      if(remaining<=.6)r.travel*=-1;
      const distance=r.travel>0?r.max-r.value:r.value;
      const velocity=Math.max(9,36*Math.min(1,distance/72));
      r.value=Math.max(0,Math.min(r.max,r.value+r.travel*velocity*dt/1000));
      const offset=Math.round(r.value);
      if(Math.abs(r.el.scrollLeft-offset)>.5)r.el.scrollLeft=offset;
      paintMeter(r);moving=true;
    });
    if(moving)raf=requestAnimationFrame(tick);else last=0;
  }
  function request(){if(!raf&&!document.hidden){last=0;raf=requestAnimationFrame(tick);}}
  function refresh(){measure();request();}
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(e=>{
        const r=rails.find(r=>r.el===e.target);
        if(r)r.visible=e.isIntersecting;
      });
      request();
    },{threshold:0});
    rails.forEach(r=>observer.observe(r.el));
  }else{
    function visibility(){
      rails.forEach(r=>{const rect=r.el.getBoundingClientRect();r.visible=rect.bottom>0&&rect.top<innerHeight;});
      request();
    }
    addEventListener('scroll',visibility,{passive:true});visibility();
  }
  addEventListener('resize',refresh,{passive:true});
  addEventListener('load',refresh,{once:true});
  document.addEventListener('visibilitychange',request);
  $('motionToggle')?.addEventListener('click',()=>setTimeout(refresh,0));
  reduced.addEventListener?.('change',refresh);
  if('ResizeObserver' in window){
    const obs=new ResizeObserver(refresh);rails.forEach(r=>obs.observe(r.el));
  }
  document.fonts?.ready.then(refresh);
  refresh();

  // Cinematic 3D photo reel: smooth motion and no cloned tiles.
  // Original thumbnail buttons still open the existing full-size lightbox.
  function setupGalleryMotion(){
    const viewport=document.createElement('div');
    viewport.className='rx-depth-window';
    viewport.setAttribute('role','region');
    viewport.setAttribute('aria-label','Reflexons photo reel');
    viewport.tabIndex=0;
    galEl.before(viewport);viewport.append(galEl);
    galEl.classList.add('rx-depth-track');
    const controls=document.createElement('div');
    controls.className='rx-depth-controls';
    controls.innerHTML='<span class="rx-reel-position"><b>01</b><span>/ 08</span></span><div class="rx-reel-progress" aria-hidden="true"><span></span></div><button type="button" aria-label="Previous photo">←</button><button type="button" aria-label="Pause gallery" aria-pressed="false">Pause</button><button type="button" aria-label="Next photo">→</button>';
    viewport.after(controls);
    const [prev,pause,next]=controls.querySelectorAll('button');
    const counter=controls.querySelector('.rx-reel-position b');
    const total=controls.querySelector('.rx-reel-position span');
    const progress=controls.querySelector('.rx-reel-progress span');
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const originals=photos.map(p=>p.tile).filter(Boolean);
    let active=[],phase=0,target=0,frame=0,last=0,width=0,cardWidth=0,paused=false,visible=false;
    let manualUntil=0,drag=null,shownIndex=-1, autoImpulse=0,oldY=scrollY;
    const modulo=(v,m)=>((v%m)+m)%m;
    const globalPause=()=>document.body.classList.contains('motion-paused');
    const locked=()=>paused||globalPause()||drag||lb.open;
    const pad=n=>String(n).padStart(2,'0');
    const visibleState=new WeakMap();
    function sync(){
      const old=active[active.length?modulo(Math.round(phase),active.length):0];
      active=originals.filter(tile=>!tile.hidden&&!tile.disabled);
      controls.hidden=active.length<2;
      width=viewport.clientWidth;
      cardWidth=active[0]?.offsetWidth||width*.28;
      const found=active.indexOf(old);
      if(found>=0){phase=target=found;}
      else if(active.length){phase=target=modulo(Math.round(phase),active.length);}
      else {phase=target=0;}
      shownIndex=-1;total.textContent='/ '+pad(active.length);
      render();wake();
    }
    function render(){
      const count=active.length;
      if(!count||!width)return;
      const index=modulo(Math.round(phase),count);
      if(index!==shownIndex){
        shownIndex=index;counter.textContent=pad(index+1);
        progress.style.transform='scaleX('+((index+1)/count)+')';
      }
      // A broad curved reel: a clear centre image and smaller curved outer frames.
      const gap=cardWidth*.94+Math.max(12,Math.min(26,width*.018));
      const limit=width/(2*gap)+cardWidth/(2*gap)+.40;
      active.forEach((tile,i)=>{
        const d=modulo(i-phase+count/2,count)-count/2;
        const abs=Math.abs(d),side=Math.sign(d);
        const edge=Math.min(1,abs/2.1);
        const x=side*gap*Math.min(abs,limit+.2);
        const y=edge*edge*18;
        const z=-96*edge*edge;
        const rotation=-side*Math.pow(edge,.84)*54;
        const scale=1-edge*.16;
        const alpha=Math.max(0,Math.min(1,(limit-abs)*3.4))*(1-edge*.24);
        const onscreen=alpha>.08;
        if(visibleState.get(tile)!==onscreen){
          visibleState.set(tile,onscreen);
          tile.style.visibility=onscreen?'visible':'hidden';
          tile.style.pointerEvents=onscreen?'auto':'none';
          tile.tabIndex=onscreen?0:-1;
          tile.setAttribute('aria-hidden',String(!onscreen));
        }
        if(!onscreen)return;
        tile.style.transform='translate(-50%,-50%) translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0px) perspective(760px) translateZ('+z.toFixed(2)+'px) rotateY('+rotation.toFixed(2)+'deg) scale('+scale.toFixed(3)+')';
        tile.style.opacity=String(alpha);
        tile.style.zIndex=String(100-Math.round(abs*15));
      });
    }
    function tick(now){
      frame=0;
      if(!visible||document.hidden){last=0;return;}
      const dt=last?Math.min(50,now-last):16;last=now;
      const auto=active.length>1&&!locked()&&now>=manualUntil;
      if(auto){
        target-=dt*.000145+autoImpulse;
        autoImpulse*=Math.exp(-dt/200);
        if(Math.abs(autoImpulse)<.0001)autoImpulse=0;
      } else autoImpulse=0;
      const delta=target-phase;
      if(Math.abs(delta)>.0008){
        phase+=reduced.matches?delta:delta*(1-Math.exp(-dt/105));
        render();
      }else if(phase!==target){phase=target;render();}
      if(auto||Math.abs(target-phase)>.0008)frame=requestAnimationFrame(tick);
      else{
        last=0;
        // Resume after a manual step without running idle animation frames.
        if(!locked()&&now<manualUntil)setTimeout(wake,Math.max(0,manualUntil-now)+10);
      }
    }
    function wake(){
      if(!frame&&visible&&!document.hidden){last=0;frame=requestAnimationFrame(tick);}
    }
    function step(n){
      if(active.length<2)return;
      manualUntil=performance.now()+1700;
      autoImpulse=0;target=Math.round(target)+n;
      if(reduced.matches){phase=target;render();}
      wake();
    }
    function reflect(){
      pause.textContent=paused?'Play':'Pause';
      pause.setAttribute('aria-label',paused?'Play gallery':'Pause gallery');
      pause.setAttribute('aria-pressed',String(paused));
    }
    prev.onclick=()=>step(-1);next.onclick=()=>step(1);
    pause.onclick=()=>{paused=!paused;if(paused){target=phase;}reflect();wake();};
    viewport.addEventListener('keydown',e=>{
      if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
      e.preventDefault();step(e.key==='ArrowLeft'?-1:1);
    });
    viewport.addEventListener('focusin',()=>{manualUntil=performance.now()+1200;target=phase;wake();});
    let suppressClickUntil=0;
    viewport.addEventListener('pointerdown',e=>{
      if(e.button!==0)return;
      drag={x:e.clientX,y:e.clientY,phase,moved:false,id:e.pointerId};target=phase;
    },{passive:true});
    viewport.addEventListener('pointermove',e=>{
      if(!drag||e.pointerId!==drag.id||active.length<2)return;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(!drag.moved&&Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>10){drag=null;wake();return;}
      if(Math.abs(dx)>7)drag.moved=true;
      if(drag.moved){
        phase=target=drag.phase-dx/Math.max(100,cardWidth*.94);
        viewport.classList.add('rx-dragging');render();
      }
    },{passive:true});
    function stopDrag(){
      if(drag?.moved){suppressClickUntil=performance.now()+350;manualUntil=performance.now()+1300;target=Math.round(phase);}
      drag=null;viewport.classList.remove('rx-dragging');wake();
    }
    addEventListener('pointerup',stopDrag,{passive:true});
    addEventListener('pointercancel',stopDrag,{passive:true});
    viewport.addEventListener('click',e=>{
      if(performance.now()<suppressClickUntil){e.preventDefault();e.stopImmediatePropagation();}
    },true);
    originals.forEach(tile=>new MutationObserver(sync).observe(tile,{attributes:true,attributeFilter:['hidden','disabled']}));
    if('ResizeObserver' in window)new ResizeObserver(sync).observe(viewport);
    else addEventListener('resize',sync,{passive:true});
    if('IntersectionObserver' in window){
      new IntersectionObserver(entries=>{
        visible=entries[0].isIntersecting;
        if(visible){render();wake();}
        else if(frame){cancelAnimationFrame(frame);frame=0;last=0;}
      },{threshold:0}).observe(viewport);
    }else visible=true;
    addEventListener('scroll',()=>{
      const dy=scrollY-oldY;oldY=scrollY;
      if(visible&&!locked()&&!reduced.matches)autoImpulse=Math.max(-.012,Math.min(.012,autoImpulse+dy*.00005));
      wake();
    },{passive:true});
    lb.addEventListener('close',()=>{manualUntil=performance.now()+400;wake();});
    document.addEventListener('visibilitychange',wake);
    $('motionToggle')?.addEventListener('click',()=>setTimeout(wake,0));
    reduced.addEventListener?.('change',()=>{target=phase;wake();});
    reflect();sync();
  }
  const depthGalleryStyle=document.createElement('style');
  depthGalleryStyle.textContent=`
    #gallery .gallery-top {margin:8px auto 12px;}
    #gallery .gallery-top.rx-count-only {justify-content:flex-end;}
    #gallery #gChips[hidden] {display:none!important;}
    #gallery #galleryCount {font-size:.78rem;letter-spacing:.035em;}
    #gallery .rx-depth-window {
      position:relative;width:100%;max-width:var(--content,1160px);
      margin:0 auto;overflow:hidden;isolation:isolate;touch-action:pan-y;container-type:inline-size;
      height:clamp(315px,36vw,440px);cursor:grab;
    }
    #gallery .rx-depth-window.rx-dragging,#gallery .rx-depth-window.rx-dragging .gt {cursor:grabbing!important;}
    #gallery .rx-depth-window::after {
      content:'';position:absolute;inset:0;z-index:110;pointer-events:none;
      background:linear-gradient(90deg,#09090bd9 0%,#65081228 5%,transparent 15%,transparent 85%,#65081228 95%,#09090bd9 100%);
    }
    #gallery.nogal .rx-depth-window,#gallery.nogal .rx-depth-controls {display:none!important;}
    #gallery #gGrid.rx-depth-track {
      display:block!important;position:absolute;inset:0;width:100%;height:100%;
      max-width:none;margin:0;padding:0;overflow:visible;transform:none!important;
    }
    #gallery #gGrid.rx-depth-track .gt {
      position:absolute;left:50%;top:48%;display:block;
      width:clamp(148px,26cqw,300px);height:clamp(195px,28cqw,325px);transform-origin:center;
      aspect-ratio:auto;min-width:0;margin:0;isolation:isolate;
      border:1px solid #ffffff25;border-radius:3px;overflow:hidden;
      transform:translate(-50%,-50%);will-change:transform,opacity;
      transition:border-color .2s;box-shadow:0 12px 24px #0005;background:#181719;
      backface-visibility:hidden;
    }
    #gallery #gGrid.rx-depth-track .gt[hidden],#gallery #gGrid.rx-depth-track .gt:disabled {display:none!important;}
    #gallery #gGrid.rx-depth-track .gt img {display:block;width:100%;height:100%;object-fit:cover;user-select:none;-webkit-user-drag:none;}
    #gallery #gGrid.rx-depth-track .gt .gt-caption {display:none;}
    #gallery #gGrid.rx-depth-track .gt:hover,#gallery #gGrid.rx-depth-track .gt:focus-visible {border-color:var(--accent);outline:none;}
    #gallery .rx-depth-controls {
      display:flex;align-items:center;justify-content:center;gap:8px;
      max-width:var(--content,1160px);margin:2px auto 0;
    }
    #gallery .rx-depth-controls[hidden] {display:none!important;}
    #gallery .rx-reel-position {display:flex;align-items:baseline;gap:5px;font:600 .78rem Arial,sans-serif;white-space:nowrap;}
    #gallery .rx-reel-position b {color:var(--text);font-size:1.1rem;font-variant-numeric:tabular-nums;}
    #gallery .rx-reel-position span {color:var(--muted);}
    #gallery .rx-reel-progress {width:clamp(50px,15vw,160px);height:3px;background:#ffffff20;overflow:hidden;margin-inline:8px;}
    #gallery .rx-reel-progress span {display:block;background:var(--accent);height:100%;transform:scaleX(0);transform-origin:left;transition:transform .3s ease;}
    #gallery .rx-depth-controls button {
      min-height:38px;min-width:40px;padding:6px 12px;
      border:1px solid #ffffff35;background:#151517;color:#f6f4f0;
      border-radius:2px;font:600 .78rem Arial,sans-serif;
    }
    #gallery .rx-depth-controls button:hover,#gallery .rx-depth-controls button:focus-visible {border-color:var(--accent);}
    #gallery .rx-depth-window:focus-visible {outline:1px solid var(--accent);outline-offset:4px;}
    @media(max-width:640px){
      #gallery .rx-depth-window {height:clamp(265px,78vw,360px);}
      #gallery #gGrid.rx-depth-track .gt {width:66cqw;height:67cqw;max-height:290px;}
      #gallery .rx-depth-controls {gap:5px;}
      #gallery .rx-reel-progress {margin-inline:3px;}
    }
    @media print {
      #gallery .rx-depth-window {height:auto;overflow:visible;}
      #gallery #gGrid.rx-depth-track {position:static;display:flex!important;flex-wrap:wrap;}
      #gallery #gGrid.rx-depth-track .gt {position:static;transform:none!important;opacity:1!important;visibility:visible!important;}
      #gallery .rx-depth-controls,#gallery .rx-depth-window::after {display:none!important;}
    }
  `;
  document.head.append(depthGalleryStyle);
  setupGalleryMotion();

  // Concise copy: no repeated introduction under self-explanatory headings.
  function compactCopy(){
    ['#gallery > .community-intro','#gallery > .section-note','#gallery > .lead',
     '#committee > .community-intro','#sponsors > .community-intro',
     '#register > .register-intro'].forEach(sel=>document.querySelectorAll(sel).forEach(el=>el.hidden=true));
    const copyStyle=document.createElement('style');
    copyStyle.textContent=`
      html body .community-intro[hidden],html body .register-intro[hidden],html body #gallery > p[hidden]{display:none!important;}
      html body.rx-editorial > .rh-aurora.rx-outside::before {animation-play-state:paused!important;}
      html body.rx-editorial .section-note {max-width:var(--content,1160px);margin:12px auto 22px;font-size:.86rem;}
      html body.rx-editorial .community-intro {max-width:var(--content,1160px);margin:10px auto 20px;}
    `;
    document.head.append(copyStyle);
    const set=(sel,txt)=>{const n=document.querySelector(sel);if(n)n.textContent=txt;};
    set('#explore .about-fest > h2 + p','Coding, competition, culture and reunion.');
    set('#reunion .reunion-invite > h3 + p','Reconnect with classmates, teachers and students.');
    if(!REFLEXONS.scheduleConfirmed){
      set('#eventNotice','Draft lineup · Dates and venues are provisional.');
      set('#scheduleNotice','Draft schedule · Official 2027 dates and venues pending.');
    }
    if(!REFLEXONS.contactFormEnabled)set('#contactPending > p','Official contact details and enquiry form pending.');
    // Pause background animation outside the visible area, without altering layout.
    if('IntersectionObserver' in window){
      const sectionObserver=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('rx-outside',!e.isIntersecting)),{rootMargin:'180px 0px'});
      document.querySelectorAll('body > .rh-aurora').forEach(el=>sectionObserver.observe(el));
      const video=document.querySelector('.rx-feature-video');
      if(video){
        let inView=false;
        function syncVideo(){
          if(inView&&!document.hidden&&!motionOff()&&!reduced.matches)video.play()?.catch(()=>{});
          else video.pause();
        }
        new IntersectionObserver(es=>{inView=es[0].isIntersecting;syncVideo();},{threshold:.05}).observe(video);
        document.addEventListener('visibilitychange',syncVideo);
        $('motionToggle')?.addEventListener('click',()=>setTimeout(syncVideo,0));
        reduced.addEventListener?.('change',syncVideo);
      }
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',compactCopy,{once:true});
  else compactCopy();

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