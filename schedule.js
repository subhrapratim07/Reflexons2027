(function () {
  const $ = id => document.getElementById(id);
  const tabs = $('dayTabs'), box = $('dayList');
  const MON = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
  const year = 2027, confirmed = REFLEXONS.scheduleConfirmed;
  const parse = d => {
    const m = d.match(/^([A-Za-z]{3})\w*\s+(\d+)(?:\s*-\s*(\d+))?$/);
    if (!m || !MON.includes(m[1].toLowerCase())) return null;
    return {month: MON.indexOf(m[1].toLowerCase()), start: +m[2], end: +(m[3] || m[2])};
  };
  const order = d => { const p = parse(d); return p ? p.month * 32 + p.start : 999; };
  const days = [...new Set(EVENTS.map(e => e.d))].sort((a,b) => order(a)-order(b));
  const p2 = n => String(n).padStart(2,'0');
  const ymd = d => d.getFullYear() + p2(d.getMonth()+1) + p2(d.getDate());
  const timeValue = t => {
    const m = (t || '').match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
    return m ? (+m[1] % 12 + (m[3].toUpperCase() === 'PM' ? 12 : 0))*60 + +m[2] : 9999;
  };
  const listFor = d => EVENTS.filter(e => e.d === d).sort((a,b) => timeValue(a.tm) - timeValue(b.tm));
  const categories = [...new Set(EVENTS.map(e=>e.c))];
  const countFor = c => c==='All'?EVENTS.length:EVENTS.filter(e=>e.c===c).length;
  const matches = e => sc==='All'||e.c===sc;
  const matchingDays = () => days.filter(d=>listFor(d).some(matches));
  let day = days[0], sc = 'All', mode = 'day';
  // Global category controls are independent of the date selection.
  const filters = document.createElement('div');
  filters.className='schedule-category-controls';
  filters.innerHTML='<p class="schedule-category-label">Filter by event category <span>· entire programme</span></p><div class="sChips" role="group" aria-label="Schedule event categories"></div>';
  const chips = filters.querySelector('.sChips');
  const dateContainer = $('dayCarousel') || tabs;
  dateContainer.before(filters);
  $('viewAll').textContent='Full schedule';
  $('printBtn').title='Print the complete programme (all categories)';



  // Self-contained timeline styling: keep the rest of index.html unchanged.
  const routeStyle = document.createElement('style');
  routeStyle.id = 'reflexons-curved-schedule';
  routeStyle.textContent = `
#schedule .timeline.route-timeline {
  --route-width: clamp(160px,22vw,270px);
  position: relative;
  padding: 0;
  margin: 10px auto 0;
  max-width: 980px;
}
#schedule .route-timeline::before { content: none; }
#schedule .route-timeline .tl {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0,1fr) var(--route-width) minmax(0,1fr);
  gap: 0;
  align-items: center;
  padding: 12px 0;
  min-height: 156px;
  margin: 0;
}
#schedule .route-timeline .tcard {
  grid-column: 3;
  grid-row: 1;
  position: relative;
  z-index: 1;
  padding: clamp(15px,2vw,23px);
  border: 1px solid #caafff63;
  border-top: 2px solid #c3a1ff;
  border-radius: 13px;
  background: linear-gradient(135deg,#2d1e48e8,#171124eb);
  box-shadow: 0 10px 30px #08051155, inset 0 1px 0 #e3caff15;
  overflow-wrap: anywhere;
  transition: opacity .42s ease, transform .42s ease, border-color .42s ease, box-shadow .42s ease;
}
#schedule .route-timeline .tl:nth-of-type(even) .tcard { grid-column: 1; }
#schedule .route-time {
  display: flex; flex-wrap: wrap; align-items: center; gap: 8px;
  margin-bottom: 10px; color: var(--accent-soft,#d8c5ff);
  font: 700 .80rem/1.4 var(--font-body,system-ui);
}
#schedule .route-time span {
  display: inline-flex; align-items: center; padding: 4px 9px;
  border: 1px solid #b99aff44; border-radius: 5px;
  background: #b99aff12;
}
#schedule .route-rail {
  position: absolute; inset: 0 auto 0 50%; width: var(--route-width);
  transform: translateX(-50%); pointer-events: none;
}
/* A continuous original violet route: only the reached portion is luminous. */
#schedule .route-map {
  position:absolute; inset:0; width:100%; height:100%;
  pointer-events:none; overflow:visible; z-index:0;
}
#schedule .route-map path { fill:none;stroke-linecap:round;stroke-linejoin:round; }
#schedule .route-base { stroke:none; }
#schedule .route-drawn { stroke:#f0d7ff;stroke-width:2.6;filter:drop-shadow(0 0 3px #ce8aff); }
#schedule .route-tip { fill:#fff2ff; filter:drop-shadow(0 0 6px #f2adff); }
#schedule .route-node {
  position:absolute;left:var(--node-x,74%);top:50%;width:10px;height:10px;border-radius:50%;
  background:#b89be4;border:1px solid #dec3ff;
  transform:translate(-50%,-50%);z-index:1;
  transition:background .28s,box-shadow .28s,opacity .28s;
}
#schedule .route-node.reached {
  background:#f7e8ff;opacity:1;box-shadow:0 0 0 4px #ba86ff30,0 0 12px #e1b8ff;
}
#schedule .route-connector {
  position:absolute;left:var(--node-x,74%);right:0;top:50%;height:0;
  border-top:1px dashed #d4b3ffb0;
  transform-origin:left center;
  transition:transform .36s ease,opacity .3s ease;
}
#schedule .route-timeline .tl:nth-of-type(even) .route-connector {
  left:0;right:calc(100% - var(--node-x,26%));transform-origin:right center;
}
#schedule .route-timeline.route-live .tl:not(.route-reached) .route-node { opacity:.28; }
#schedule .route-timeline.route-live .tl:not(.route-reached) .route-connector { transform:scaleX(0);opacity:.2; }
#schedule .route-timeline.route-live .tl:not(.route-reached) .tcard { opacity:.62;transform:translateY(10px); }
#schedule .route-timeline.route-live .tl.route-reached .tcard {
  opacity:1;transform:none;border-color:#e1c0ff9c;
  box-shadow:0 10px 30px #08051155,0 0 18px #b97fff20;
}
#schedule .route-timeline.route-live .tl:focus-within .tcard,
#schedule .route-timeline.route-live .tl:hover .tcard { opacity:1;transform:none; }

/* One event or a small screen: use a compact curved path on the left. */
#schedule .route-timeline.route-single { --route-width: 58px; }
#schedule .route-single .tl { --node-x:62% !important; }
#schedule .route-single .tl { grid-template-columns: var(--route-width) minmax(0,1fr); }
#schedule .route-single .tl .tcard { grid-column: 2; }
#schedule .route-single .route-rail { left: 0; transform: none; }
@media(max-width: 760px) {
  #schedule .timeline.route-timeline { --route-width: 38px; }
  #schedule .route-timeline .tl { grid-template-columns: var(--route-width) minmax(0,1fr); padding-block: 9px; }
  #schedule .route-timeline .tl:nth-of-type(n) .tcard { grid-column: 2; }
  #schedule .route-timeline .route-rail { left: 0; transform: none; }
  #schedule .route-timeline .tl:nth-of-type(n) { --node-x:62% !important; }
  #schedule .route-timeline .tl:nth-of-type(n) .route-node { width:9px;height:9px; }
  #schedule .route-timeline .tl:nth-of-type(n) .route-connector { left:62%;right:0;transform-origin:left center; }
}
@media(prefers-reduced-motion: reduce) {
  #schedule .route-drawn { transition:none; }
}
body.motion-paused #schedule .route-drawn { transition:none; }
#schedule .schedule-category-controls {max-width:980px;margin:0 auto 18px;}
#schedule .schedule-category-label {font-size:.83rem;font-weight:700;color:var(--text);margin:0 0 10px;text-align:left;}
#schedule .schedule-category-label span {font-size:.76rem;color:var(--muted);font-weight:400;}
#schedule .schedule-category-controls .sChips {justify-content:flex-start;gap:7px;margin:0;}
#schedule .schedule-category-controls button {display:flex;align-items:center;gap:7px;min-height:40px;}
#schedule .schedule-category-controls button.on {color:#fff;}
#schedule .schedule-category-controls button i {font-style:normal;font-size:.7rem;opacity:.87;}
#schedule .schedule-filter-status {font-size:.8rem;color:var(--muted);margin:0 0 14px;}
#schedule .dayTabs[hidden],#schedule .day-carousel[hidden]{display:none!important;}
#schedule .schedule-category-controls button:focus-visible {outline:2px solid var(--accent-soft);outline-offset:2px;}

`;
  document.head.appendChild(routeStyle);
  function timeline(list, full = false) {
    return `<div class="timeline route-timeline${list.length===1?' route-single':''}">
      <svg class="route-map" aria-hidden="true" focusable="false" preserveAspectRatio="none"><path class="route-base"/><path class="route-drawn"/><circle class="route-tip" r="4.5" visibility="hidden"/></svg>
      ${list.map((e,k)=>card(e,k,full)).join('')}</div>`;
  }
  // A single smooth path through the actual node coordinates, drawn by scroll.
  // Scroll is mapped to each milestone’s actual path length, including loops.
  let route=null,routeResize=null,routeRAF=0,lastFrame=0;
  const reduceRoute=window.matchMedia('(prefers-reduced-motion: reduce)');
  const clip=n=>Math.max(0,Math.min(1,n));
  const motionOff=()=>reduceRoute.matches||document.body.classList.contains('motion-paused');
  // Interpolate within a measured segment instead of searching the tip's Y:
  // a rounded loop temporarily travels upwards, so Y is not monotonic.
  function targetLength(){
    if(!route||!route.length)return 0;
    if(motionOff())return route.length;
    const y=innerHeight*.68-route.wrap.getBoundingClientRect().top;
    const stops=route.stops;
    if(y<=stops[0].y)return 0;
    for(let i=1;i<stops.length;i++){
      const a=stops[i-1],b=stops[i];
      if(y<=b.y){
        const t=clip((y-a.y)/Math.max(1,b.y-a.y));
        return a.len+(b.len-a.len)*t;
      }
    }
    return route.length;
  }
  // A deterministic set of beautiful, differently shaped segments.
  // All points and control points stay inside the central rail.
  function routeSegment(a,b,i,count,railLeft,railWidth){
    const dy=b.y-a.y;
    const compact=railWidth<100;
    const xlo=railLeft+7,xhi=railLeft+railWidth-7;
    const bounded=x=>Math.max(xlo,Math.min(xhi,x));
    const c=(x1,y1,x2,y2,x,y)=>' C '+[x1,y1,x2,y2,x,y].map(n=>Number(n.toFixed(2))).join(' ');
    const curve=(p,q,t1=.35,t2=.35)=>c(p.x,p.y+(q.y-p.y)*t1,q.x,q.y-(q.y-p.y)*t2,q.x,q.y);
    const interior=i>1&&i<=count;
    const loop=interior&&!compact&&count>=5&&dy>105&&(i%7===3||i%11===7);
    if(loop){
      // One softly rounded loop, then the thread flows towards the next event.
      const r=Math.min(36,railWidth*.19,dy*.21);
      const cy=a.y+dy*.52;
      const cx=railLeft+railWidth*(i%2?.53:.47);
      const dir=i%2?1:-1;
      const x0=cx-dir*r,x1=cx+dir*r,k=r*.55228475;
      const entry={x:x0,y:cy};
      return curve(a,entry,.40,.37)
        +c(x0,cy+k,cx-dir*k,cy+r,cx,cy+r)
        +c(cx+dir*k,cy+r,x1,cy+k,x1,cy)
        +c(x1,cy-k,cx+dir*k,cy-r,cx,cy-r)
        +c(cx-dir*k,cy-r,x0,cy-k,x0,cy)
        +curve(entry,b,.37,.4);
    }
    if(compact||count<=3)return curve(a,b,.42,.42);
    switch(i%5){
      case 0:return curve(a,b,.67,.19);
      case 1:return curve(a,b,.30,.64);
      case 2:return curve(a,b,.16,.58);
      case 3:{
        const mid={x:bounded(railLeft+railWidth*.84),y:a.y+dy*.43};
        return curve(a,mid,.38,.32)+curve(mid,b,.36,.36);
      }
      default:{
        const mid={x:bounded(railLeft+railWidth*.17),y:a.y+dy*.62};
        return curve(a,mid,.48,.32)+curve(mid,b,.28,.43);
      }
    }
  }
  function paintRoute(){
    const {length,value,trace,tip,nodes,marks}=route;
    trace.style.strokeDashoffset=String(Math.max(0,length-value));
    trace.style.visibility=value>.3?'visible':'hidden';
    const point=trace.getPointAtLength(Math.max(0,Math.min(length,value)));
    tip.setAttribute('cx',point.x);tip.setAttribute('cy',point.y);
    tip.setAttribute('visibility',value>1&&value<length-1?'visible':'hidden');
    nodes.forEach((node,i)=>{
      const reached=value+.5>=marks[i];
      node.classList.toggle('reached',reached);
      node.closest('.tl')?.classList.toggle('route-reached',reached);
    });
  }
  function drawRoute(now){
    routeRAF=0;if(!route||!route.length)return;
    const dt=lastFrame?Math.min(50,now-lastFrame):16;lastFrame=now;
    const delta=route.target-route.value;
    if(motionOff()||Math.abs(delta)<.35){
      route.value=route.target;lastFrame=0;paintRoute();return;
    }
    route.value+=delta*(1-Math.exp(-dt/68));
    paintRoute();
    routeRAF=requestAnimationFrame(drawRoute);
  }
  function requestRoute(){
    if(!route||!route.length)return;
    route.target=targetLength();
    if(!routeRAF)routeRAF=requestAnimationFrame(drawRoute);
  }
  function measureRoute(){
    if(!route)return;
    const {wrap,svg,base,trace,nodes}=route,rect=wrap.getBoundingClientRect();
    if(!rect.width||!rect.height||!nodes.length)return;
    const points=nodes.map(node=>{const n=node.getBoundingClientRect();return{x:n.left+n.width/2-rect.left,y:n.top+n.height/2-rect.top};});
    const first=points[0],last=points[points.length-1];
    const rail=nodes[0].closest('.tl').querySelector('.route-rail').getBoundingClientRect();
    const railLeft=rail.left-rect.left,railWidth=rail.width;
    const center=railLeft+railWidth*.5;
    const start={x:railWidth<100?first.x:center-railWidth*.14,y:Math.max(0,first.y-52)};
    const end={x:railWidth<100?last.x:center+railWidth*.10,y:Math.min(rect.height,last.y+52)};
    const pathPoints=[start,...points,end];
    let d='M '+start.x+' '+start.y;
    const stops=[{y:start.y,len:0}];
    svg.setAttribute('viewBox',`0 0 ${rect.width} ${rect.height}`);
    // Measure each completed prefix: these arc lengths identify exact milestones.
    // Unlike a binary search in Y, this works even when a loop doubles back.
    trace.style.visibility='hidden';
    for(let i=1;i<pathPoints.length;i++){
      const a=pathPoints[i-1],b=pathPoints[i];
      d+=routeSegment(a,b,i,points.length,railLeft,railWidth);
      trace.setAttribute('d',d);
      stops.push({y:b.y,len:trace.getTotalLength()});
    }
    base.setAttribute('d',d);
    const length=stops[stops.length-1].len;
    route.startY=start.y;route.endY=end.y;route.length=length;
    route.stops=stops;route.marks=stops.slice(1,-1).map(p=>p.len);
    trace.style.strokeDasharray=length+' '+length;
    // First render at the actual scroll position; no fake loading or hidden content.
    route.value=route.target=targetLength();
    wrap.classList.add('route-live');
    paintRoute();
  }
  function initRoute(){
    routeResize?.disconnect();
    if(routeRAF){cancelAnimationFrame(routeRAF);routeRAF=0;}
    lastFrame=0;
    const wrap=box.querySelector('.route-timeline');
    if(!wrap){route=null;return;}
    const svg=wrap.querySelector('.route-map'),nodes=[...wrap.querySelectorAll('.route-node')];
    route={wrap,svg,base:svg.querySelector('.route-base'),trace:svg.querySelector('.route-drawn'),tip:svg.querySelector('.route-tip'),nodes,marks:[],stops:[],startY:0,endY:0,length:0,value:0,target:0};
    measureRoute();
    if('ResizeObserver' in window){routeResize=new ResizeObserver(measureRoute);routeResize.observe(wrap);}
  }
  addEventListener('scroll',requestRoute,{passive:true});
  addEventListener('resize',measureRoute,{passive:true});
  $('motionToggle')?.addEventListener('click',requestRoute);
  reduceRoute.addEventListener?.('change',requestRoute);
  document.fonts?.ready.then(measureRoute);

  $('scheduleNotice').textContent = confirmed
    ? 'Browse events by date or view the full programme.'
    : 'Planning preview · dates and venues are from the previous event data. The official 2027 programme is not yet confirmed.';

  function calLink(e) {
    const p = parse(e.d);
    if (!confirmed || !p) return '';
    const s = new Date(year,p.month,p.start), en = new Date(year,p.month,p.end+1);
    return 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
      action:'TEMPLATE', text:"Reflexons '27: " + e.t, dates:ymd(s)+'/'+ymd(en),
      details: e.x + '\nCheck the official schedule for the start time.',
      location:e.v
    });
  }

  function renderFilters(){
    chips.innerHTML=['All',...categories].map(c=>`<button type="button" data-c="${c}" aria-pressed="${c===sc}"${c===sc?' class="on"':''}>${c} <i>${countFor(c)}</i></button>`).join('');
  }
  function renderDates(){
    const visible=matchingDays();
    tabs.innerHTML = visible.map(d=>{
      const {m,n}=dayMonth(d), c=listFor(d).filter(matches).length;
      return `<button type="button" role="tab" data-d="${d}" aria-selected="false" tabindex="-1"><span>${m}</span><b>${n}</b><i>${c} event${c===1?'':'s'}</i></button>`;
    }).join('');
    return visible;
  }
  renderFilters();
  renderDates();

  function card(e,k,full=false) {
    const link = REFLEXONS.eventRegistrationConfirmed && e.f && !e.soon
      ? `<a href="${e.f}" target="_blank" rel="noopener">Register</a>`
      : '<em>Registration pending</em>';
    const cal = calLink(e);
    return `<div class="tl" style="--c:${colOf(e.c)};--k:${Math.min(k,6)};--node-x:${[76,39,58,20,82,46,67,27,48,16,86,34,72,44,55,23,80,37][k%18]}%">
      <div class="route-rail" aria-hidden="true">
        <span class="route-connector"></span><span class="route-node"></span>
      </div>
      <div class="tcard">
        <div class="route-time">${full?`<span>${e.d}</span>`:''}<span>${e.tm || 'Time TBA'}</span></div>
        <small>${e.c}</small><h3>${e.t}</h3><p>${e.x}</p>
        <div class="pills"><span>${confirmed ? 'Venue' : 'Draft venue'}: ${e.v}</span>${link}${cal ? `<a class="cal" href="${cal}" target="_blank" rel="noopener">+ Calendar (all day)</a>` : ''}</div>
      </div></div>`;
  }
  function show(d, scroll = true, refreshDates = false) {
    if (d) day = d;
    const visible=refreshDates?renderDates():matchingDays();
    if(!visible.includes(day))day=visible[0];
    $('viewDay').classList.toggle('on',mode==='day');
    $('viewAll').classList.toggle('on',mode==='all');
    $('viewDay').setAttribute('aria-pressed',String(mode==='day'));
    $('viewAll').setAttribute('aria-pressed',String(mode==='all'));
    tabs.hidden = mode==='all';
    if($('dayCarousel'))$('dayCarousel').hidden=mode==='all'||!visible.length;
    if (!visible.length) {box.innerHTML='<p class="empty-state">No events match this category.</p>';initRoute();return;}
    [...tabs.children].forEach(b => {
      const on = b.dataset.d===day;
      b.classList.toggle('on',on);b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;
      if (on && scroll && mode==='day') tabs.scrollTo({left:Math.max(0,b.getBoundingClientRect().left-tabs.getBoundingClientRect().left+tabs.scrollLeft-(tabs.clientWidth-b.clientWidth)/2),behavior:motionOff()?'auto':'smooth'});
    });
    const total=countFor(sc);
    if(mode==='all'){
      const list=visible.flatMap(d=>listFor(d).filter(matches));
      box.innerHTML=`<div class="sum"><h3>${sc==='All'?'Full programme':sc+' programme'}</h3><p>${total} event${total===1?'':'s'} · ${visible.length} date slot${visible.length===1?'':'s'}</p></div>`+timeline(list,true);
      initRoute();return;
    }
    const all=listFor(day),list=all.filter(matches),cs=[...new Set(list.map(e=>e.c))];
    const scope=sc==='All'?`${all.length} event${all.length===1?'':'s'} on this date`:`${list.length} of ${all.length} events on this date · ${total} ${sc} event${total===1?'':'s'} in programme`;
    box.innerHTML=`<div class="sum"><h3>${day}</h3><p>${scope}</p></div><p class="schedule-filter-status">${cs.join(', ')}</p>`+timeline(list);
    initRoute();
  }
  tabs.onclick = ev => {const b=ev.target.closest('button[data-d]');if(b){mode='day';show(b.dataset.d);}};
  tabs.onkeydown = ev => {
    const visible=matchingDays(),ix=visible.indexOf(day);
    let nx;
    if(ev.key==='ArrowRight')nx=visible[Math.min(ix+1,visible.length-1)];
    else if(ev.key==='ArrowLeft')nx=visible[Math.max(ix-1,0)];
    else if(ev.key==='Home')nx=visible[0];
    else if(ev.key==='End')nx=visible.at(-1);
    else return;
    ev.preventDefault();
    if(nx){show(nx);tabs.querySelector('.on')?.focus();}
  };
  $('viewDay').onclick=()=>{mode='day';show(day);};
  $('viewAll').onclick=()=>{mode='all';show(day,false);};
  chips.onclick=ev=>{
    const b=ev.target.closest('button[data-c]');
    if(!b)return;
    sc=b.dataset.c;
    renderFilters();
    // If the current date has no events in this category, select the first matching date.
    show(day,true,true);
    chips.querySelector('.on')?.focus({preventScroll:true});
  };
  show(day,false);

  const pr=document.createElement('div'); pr.id='printSched';
  pr.innerHTML="<h1>Reflexons '27 Schedule</h1><p>Department of Computer Science &amp; Engineering, University of Calcutta</p>"+
    (!confirmed ? '<p><b>Planning preview — not the official confirmed 2027 schedule.</b></p>' : '')+
    days.map(d=>`<h2>${d}</h2><ul>${listFor(d).map(e=>`<li><b>${e.t}</b> (${e.c}) — ${e.tm||'Time TBA'} — ${e.v}</li>`).join('')}</ul>`).join('');
  document.body.appendChild(pr);
  $('printBtn').onclick=()=>window.print();
})();