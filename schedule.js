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
  let day = days[0], sc = 'All', mode = 'day';


  // Self-contained timeline styling: keep the rest of index.html unchanged.
  const routeStyle = document.createElement('style');
  routeStyle.id = 'reflexons-curved-schedule';
  routeStyle.textContent = `
#schedule .timeline.route-timeline {
  --route-width: clamp(148px,19vw,238px);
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
#schedule .route-base { stroke:#d7b8ff;stroke-width:1.5;opacity:.07; }
#schedule .route-drawn { stroke:#efd7ff;stroke-width:2.8; }
#schedule .route-tip { fill:#f8eaff; filter:drop-shadow(0 0 5px #c990ff); }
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
#schedule .route-timeline.route-live .tl:not(.route-reached) .tcard { opacity:.48;transform:translateY(6px); }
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
`;
  document.head.appendChild(routeStyle);
  function timeline(list, full = false) {
    return `<div class="timeline route-timeline${list.length===1?' route-single':''}">
      <svg class="route-map" aria-hidden="true" focusable="false" preserveAspectRatio="none"><path class="route-base"/><path class="route-drawn"/><circle class="route-tip" r="3.5" visibility="hidden"/></svg>
      ${list.map((e,k)=>card(e,k,full)).join('')}</div>`;
  }
  // A single smooth path through the actual node coordinates, drawn by scroll.
  // Arc-length matching keeps the glowing tip, dots and card reveals synchronized.
  let route=null,routeResize=null,routeRAF=0,lastFrame=0;
  const reduceRoute=window.matchMedia('(prefers-reduced-motion: reduce)');
  const clip=n=>Math.max(0,Math.min(1,n));
  const motionOff=()=>reduceRoute.matches||document.body.classList.contains('motion-paused');
  function lengthAtY(path,length,y){
    // The route is monotonic in Y (no loops), so binary search is deterministic.
    let lo=0,hi=length;
    for(let i=0;i<19;i++){
      const mid=(lo+hi)/2;
      if(path.getPointAtLength(mid).y<y)lo=mid;else hi=mid;
    }
    return (lo+hi)/2;
  }
  function targetLength(){
    if(!route||!route.length)return 0;
    if(motionOff())return route.length;
    const y=innerHeight*.70-route.wrap.getBoundingClientRect().top;
    if(y<=route.startY)return 0;
    if(y>=route.endY)return route.length;
    return lengthAtY(route.trace,route.length,y);
  }
  function paintRoute(){
    const {length,value,trace,tip,nodes,marks}=route;
    trace.style.strokeDashoffset=String(Math.max(0,length-value));
    const point=trace.getPointAtLength(value);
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
    route.value+=delta*(1-Math.exp(-dt/85));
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
    const single=points.length===1;
    const center=single?first.x:rect.width/2;
    const start={x:center,y:Math.max(0,first.y-46)};
    const end={x:center,y:Math.min(rect.height,last.y+46)};
    // Rounded cubic curves flow continuously between successive milestones.
    const pathPoints=[start,...points,end];
    let d='M '+start.x+' '+start.y;
    for(let i=1;i<pathPoints.length;i++){
      const a=pathPoints[i-1],b=pathPoints[i],dy=(b.y-a.y)*.49;
      d+=' C '+a.x+' '+(a.y+dy)+' '+b.x+' '+(b.y-dy)+' '+b.x+' '+b.y;
    }
    svg.setAttribute('viewBox',`0 0 ${rect.width} ${rect.height}`);
    base.setAttribute('d',d);trace.setAttribute('d',d);
    const length=trace.getTotalLength();
    route.startY=start.y;route.endY=end.y;route.length=length;
    route.marks=points.map(p=>lengthAtY(trace,length,p.y));
    trace.style.strokeDasharray=String(length);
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
    route={wrap,svg,base:svg.querySelector('.route-base'),trace:svg.querySelector('.route-drawn'),tip:svg.querySelector('.route-tip'),nodes,marks:[],startY:0,endY:0,length:0,value:0,target:0};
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

  tabs.innerHTML = days.map((d,i) => {
    const {m,n} = dayMonth(d);
    const c = listFor(d).length;
    return `<button type="button" role="tab" data-d="${d}" aria-selected="${i===0}" tabindex="${i===0 ? 0 : -1}"><span>${m}</span><b>${n}</b><i>${c} event${c===1?'':'s'}</i></button>`;
  }).join('');

  function card(e,k,full=false) {
    const link = REFLEXONS.eventRegistrationConfirmed && e.f && !e.soon
      ? `<a href="${e.f}" target="_blank" rel="noopener">Register</a>`
      : '<em>Registration pending</em>';
    const cal = calLink(e);
    return `<div class="tl" style="--c:${colOf(e.c)};--k:${Math.min(k,6)};--node-x:${[76,24,68,32,82,18][k%6]}%">
      <div class="route-rail" aria-hidden="true">
        <span class="route-connector"></span><span class="route-node"></span>
      </div>
      <div class="tcard">
        <div class="route-time">${full?`<span>${e.d}</span>`:''}<span>${e.tm || 'Time TBA'}</span></div>
        <small>${e.c}</small><h3>${e.t}</h3><p>${e.x}</p>
        <div class="pills"><span>${confirmed ? 'Venue' : 'Draft venue'}: ${e.v}</span>${link}${cal ? `<a class="cal" href="${cal}" target="_blank" rel="noopener">+ Calendar (all day)</a>` : ''}</div>
      </div></div>`;
  }
  function show(d, scroll = true) {
    if (d) day = d;
    $('viewDay').classList.toggle('on',mode==='day');
    $('viewAll').classList.toggle('on',mode==='all');
    $('viewDay').setAttribute('aria-pressed',String(mode==='day'));
    $('viewAll').setAttribute('aria-pressed',String(mode==='all'));
    tabs.hidden = mode==='all';
    if (!days.length) { box.innerHTML = '<p class="empty-state">Schedule coming soon.</p>'; initRoute();return; }
    [...tabs.children].forEach(b => {
      const on = b.dataset.d===day;
      b.classList.toggle('on',on); b.setAttribute('aria-selected',String(on)); b.tabIndex=on?0:-1;
      if (on && scroll && mode==='day') tabs.scrollTo({left: Math.max(0,b.getBoundingClientRect().left-tabs.getBoundingClientRect().left+tabs.scrollLeft-(tabs.clientWidth-b.clientWidth)/2),behavior:'smooth'});
    });
    if (mode==='all') {
      box.innerHTML = `<div class="sum"><h3>Full programme</h3><p>${EVENTS.length} events · ${days.length} date slots</p></div>` + timeline(days.flatMap(listFor),true);
      initRoute();return;
    }
    const all = listFor(day), cs = [...new Set(all.map(e=>e.c))];
    if (sc !== 'All' && !cs.includes(sc)) sc='All';
    const list = all.filter(e=>sc==='All'||e.c===sc);
    const chips = cs.length > 1 ? `<div class="sChips">${['All',...cs].map(c=>`<button type="button" data-c="${c}" aria-pressed="${c===sc}"${c===sc?' class="on"':''}>${c}</button>`).join('')}</div>` : '';
    box.innerHTML = `<div class="sum"><h3>${day}</h3><p>${all.length} event${all.length===1?'':'s'} · ${cs.join(', ')}</p></div>${chips}${timeline(list)}`;
    initRoute();
  }
  tabs.onclick = ev => { const b=ev.target.closest('button'); if(b){mode='day';sc='All';show(b.dataset.d);} };
  tabs.onkeydown = ev => {
    const ix = days.indexOf(day);
    let nx;
    if(ev.key==='ArrowRight') nx=days[Math.min(ix+1,days.length-1)];
    else if(ev.key==='ArrowLeft') nx=days[Math.max(ix-1,0)];
    else if(ev.key==='Home') nx=days[0];
    else if(ev.key==='End') nx=days[days.length-1];
    else return;
    ev.preventDefault();
    if(nx){sc='All';show(nx);tabs.querySelector('.on').focus();}
  };
  $('viewDay').onclick=()=>{mode='day';sc='All';show(day);};
  $('viewAll').onclick=()=>{mode='all';show(day,false);};
  box.onclick=ev=>{const b=ev.target.closest('.sChips button');if(b){sc=b.dataset.c;show(day,false);box.querySelector('.sChips .on')?.focus();}};
  show(day,false);

  const pr=document.createElement('div'); pr.id='printSched';
  pr.innerHTML="<h1>Reflexons '27 Schedule</h1><p>Department of Computer Science &amp; Engineering, University of Calcutta</p>"+
    (!confirmed ? '<p><b>Planning preview — not the official confirmed 2027 schedule.</b></p>' : '')+
    days.map(d=>`<h2>${d}</h2><ul>${listFor(d).map(e=>`<li><b>${e.t}</b> (${e.c}) — ${e.tm||'Time TBA'} — ${e.v}</li>`).join('')}</ul>`).join('');
  document.body.appendChild(pr);
  $('printBtn').onclick=()=>window.print();
})();