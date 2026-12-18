/* REFLEXONS '27 — Alumni reunion overview.
   Replace reunion.js only. No changes to index.html or other scripts. */
(function () {
  'use strict';
  const section = document.getElementById('reunion');
  if (!section || section.dataset.reunionOverview === 'true') return;
  const panel = section.querySelector('.archive-panel');
  const invite = section.querySelector('.reunion-invite');
  const btn = document.getElementById('alumniBtn');
  const status = document.getElementById('alumniStatus');
  if (!panel || !invite || !btn || !status) return;
  section.dataset.reunionOverview = 'true';

  const INVITE_PHOTO = 'assets/reunion/2023.jpg';
  const style = document.createElement('style');
  style.id = 'reflexons-reunion-overview';
  style.textContent = `
    html body #reunion .reunion-layout {
      display:grid;grid-template-columns:minmax(0,.91fr) minmax(0,1.09fr);
      align-items:stretch;gap:clamp(16px,2.3vw,28px);
      max-width:var(--content,1160px);margin:0 auto;text-align:left;
    }
    html body #reunion .rx-reunion-overview,
    html body #reunion .reunion-invite {
      min-width:0;width:100%;border:1px solid #ffffff26;
      border-radius:8px;padding:clamp(20px,2.5vw,32px);
      background:linear-gradient(145deg,#1e1e20,#141416 83%);
      box-shadow:0 15px 45px #0005;
    }
    html body #reunion .archive-panel.tm.rx-reunion-overview {
      position:relative;isolation:isolate;overflow:hidden;
      display:flex;flex-direction:column;align-items:stretch;
      justify-content:flex-start;gap:0;text-align:left;margin:0;
      border-top:2px solid var(--accent,#df1926);
    }
    html body #reunion .rx-reunion-overview::before {
      content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;
      background:radial-gradient(ellipse at 100% 0%,#9b09191d,transparent 58%);
    }
    html body #reunion .rx-reunion-overview .eyebrow,
    html body #reunion .reunion-invite .eyebrow {
      color:var(--accent-soft,#ffc8c6);font-size:.72rem;
      letter-spacing:.12em;text-transform:uppercase;margin:0;
    }
    html body #reunion .rx-overview-heading {
      font:900 clamp(2rem,3.5vw,3.55rem)/1.04 Arial,Helvetica,sans-serif;
      letter-spacing:-.05em;text-transform:uppercase;margin:15px 0 22px;
      color:var(--text,#f7f5f4);
    }
    html body #reunion .rx-overview-heading span {color:var(--accent,#df1926);}
    html body #reunion .rx-reunion-facts {margin:0;padding:0;}
    html body #reunion .rx-reunion-facts > div {
      padding:13px 0;border-top:1px solid #ffffff20;
      display:grid;grid-template-columns:minmax(94px,.65fr) minmax(0,1fr);
      align-items:baseline;gap:12px;text-align:left;
    }
    html body #reunion .rx-reunion-facts > div:last-child {border-bottom:1px solid #ffffff20;}
    html body #reunion .rx-reunion-facts dt {
      color:var(--muted,#c2bdc0);font-size:.78rem;line-height:1.45;
    }
    html body #reunion .rx-reunion-facts dd {
      color:var(--text,#f7f5f4);font-size:.92rem;font-weight:700;
      line-height:1.4;margin:0;overflow-wrap:anywhere;
    }
    html body #reunion .rx-reunion-facts .rx-status-open {color:var(--accent-soft,#ffc8c6);}
    html body #reunion .rx-reunion-expect {
      margin:20px 0 16px;padding:0;
      display:flex;flex-wrap:wrap;gap:7px;
      list-style:none;
    }
    html body #reunion .rx-reunion-expect li {
      margin:0;padding:6px 10px;border:1px solid #ffffff25;
      border-radius:3px;background:#10101260;font-size:.75rem;
      color:var(--text,#f7f5f4);line-height:1.4;
    }
    html body #reunion .rx-reunion-directions {
      display:inline-flex;align-items:center;gap:8px;align-self:flex-start;
      margin-top:auto;padding:12px 0 0;
      color:var(--accent-soft,#ffc8c6);font-weight:700;font-size:.84rem;
      text-decoration:none;
    }
    html body #reunion .rx-reunion-directions:hover {color:white;text-decoration:underline;text-underline-offset:4px;}
    html body #reunion .reunion-invite {
      display:flex;flex-direction:column;align-items:flex-start;
      justify-content:flex-start;gap:12px;
      border-top:2px solid var(--accent,#df1926);
    }
    html body #reunion .ra-invite-photo {
      position:relative;width:100%;aspect-ratio:16/9;
      margin:0 0 3px;border-radius:5px;overflow:hidden;
      background:#101012;border:1px solid #ffffff20;
    }
    html body #reunion .ra-invite-photo[hidden]{display:none!important;}
    html body #reunion .ra-invite-photo img {
      display:block;width:100%;height:100%;object-fit:cover;object-position:50% 48%;
    }
    html body #reunion .ra-invite-photo::after {
      content:"";position:absolute;inset:0;pointer-events:none;
      background:linear-gradient(0deg,#0b0b0dd5,transparent 42%);
    }
    html body #reunion .ra-invite-photo figcaption {
      position:absolute;left:12px;bottom:10px;z-index:1;color:#fff;font-size:.73rem;
    }
    html body.rx-editorial #reunion .reunion-invite h3,
    html body #reunion .reunion-invite h3 {
      font:900 clamp(1.95rem,3.15vw,3.2rem)/1.05 Arial,Helvetica,sans-serif;
      letter-spacing:-.04em;text-transform:uppercase;
      color:var(--text,#f7f5f4);margin:0;max-width:100%;
    }
    html body #reunion .reunion-invite h3::first-line {color:inherit;}
    html body #reunion .reunion-invite h3 span {display:block;}
    html body #reunion .reunion-invite h3 span:first-child {color:var(--accent,#df1926);}
    html body #reunion .reunion-invite > p:not(.eyebrow) {
      color:var(--muted,#c2bdc0);font-size:.88rem;line-height:1.5;margin:0;
      max-width:none;
    }
    html body #reunion .reunion-invite .reunion-action {
      align-self:stretch;margin-top:auto;padding-top:8px;gap:7px;
    }
    html body #reunion .reunion-action #alumniBtn {align-self:flex-start;max-width:100%;}
    html body #reunion .reunion-action #alumniStatus {font-size:.74rem;color:var(--muted,#c2bdc0);}
    @media(max-width:830px){
      html body #reunion .reunion-layout {grid-template-columns:minmax(0,1fr);max-width:680px;}
      html body #reunion .rx-overview-heading {font-size:clamp(2rem,7.5vw,3rem);}
      html body.rx-editorial #reunion .reunion-invite h3,
      html body #reunion .reunion-invite h3 {font-size:clamp(1.85rem,6.6vw,3rem);}
    }
    @media(max-width:390px){
      html body #reunion .rx-reunion-facts > div {grid-template-columns:minmax(74px,.6fr) minmax(0,1fr);gap:8px;}
      html body #reunion .rx-reunion-overview,html body #reunion .reunion-invite {padding:16px;}
    }
  `;
  document.head.appendChild(style);

  // Reuse the existing left container but remove its old archive/slider entirely.
  panel.classList.add('rx-reunion-overview');
  panel.setAttribute('aria-labelledby','rxReunionDetails');
  panel.innerHTML = `
    <p class="eyebrow">For CSE alumni</p>
    <h3 id="rxReunionDetails" class="rx-overview-heading">Reunion<br><span>at a glance.</span></h3>
    <dl class="rx-reunion-facts">
      <div><dt>Reunion date</dt><dd>To be announced</dd></div>
      <div><dt>Campus</dt><dd>Technology Campus, Salt Lake</dd></div>
      <div><dt>Registration</dt><dd id="rxReunionFormState">Form pending</dd></div>
    </dl>
    <ul class="rx-reunion-expect" aria-label="Reunion highlights">
      <li>Reconnect with your batch</li>
      <li>Meet faculty and students</li>
      <li>Share your memories</li>
    </ul>
    <a class="rx-reunion-directions" href="#contact">Campus &amp; directions <span aria-hidden="true">↗</span></a>
  `;

  // Keep exactly one photograph in the reunion panel, on the right.
  invite.querySelectorAll('.ra-invite-photo,.ra-upcoming').forEach(el=>el.remove());
  const figure = document.createElement('figure');
  figure.className = 'ra-invite-photo';
  const image = document.createElement('img');
  image.alt = 'Reflexons reunion archive photograph, 2023';
  image.loading = 'lazy';
  image.decoding = 'async';
  const caption = document.createElement('figcaption');
  caption.textContent = 'From the 2023 reunion archive';
  image.addEventListener('error',()=>{figure.hidden=true;},{once:true});
  figure.append(image,caption);
  image.src = INVITE_PHOTO;
  invite.prepend(figure);

  const title=invite.querySelector('h3');
  if(title)title.innerHTML='<span>Back to campus.</span><span>Back to your batch.</span>';
  const kicker=invite.querySelector('.eyebrow');
  if(kicker)kicker.textContent='Alumni reunion · 2027';

  // Reuse official registration settings, never present a draft form as confirmed.
  let form='';
  try {
    const url=new URL(REFLEXONS.alumniForm);
    if(['http:','https:'].includes(url.protocol))form=url.href;
  } catch {}
  const formState = document.getElementById('rxReunionFormState');
  if(form){
    btn.href=form;btn.target='_blank';btn.rel='noopener';
    btn.textContent='Register as alumnus ↗';
    status.textContent='Alumni registration is open.';
    formState.textContent='Form available';
    formState.classList.add('rx-status-open');
  }else{
    btn.href='#register';btn.removeAttribute('target');btn.removeAttribute('rel');
    btn.textContent='Registration information ↗';
    status.textContent='Official alumni form pending.';
    formState.textContent='Form pending';
  }
})();