/* ===== EDIT YOUR EVENTS HERE (dates below are LAST YEAR's, update for 2027) ===== */
const G = 'https://docs.google.com/forms/d/e/';
const EVENTS = [
 {t:'Code Combat',c:'Coding',d:'Feb 27',v:'206 & 207',x:'Competitive coding battle testing logic, speed and accuracy.',f:G+'1FAIpQLSeiIwkcfak1olPtcgSFTz7q82UIMUWHJakoBIPaOppVywm43Q/viewform',i:'https://i.ibb.co/hR0PKfc2/code-combat.jpg'},
 {t:'Sudoku',c:'Brainstorming',d:'Feb 27',v:'206 / 209',x:'Logic-based puzzle competition.',f:G+'1FAIpQLScOjxKeb_uJOO7A_PhV1svBnGlVCWEDgtlodRgGW_GflNWr1g/viewform',i:'https://i.ibb.co/27n6q51N/Nine-x-nine-sudoko.jpg'},
 {t:'BGMI',c:'Gaming',d:'Feb 28',v:'GF / 404',x:'Battle royale esports showdown.',f:G+'1FAIpQLSdhoW2e0ezFSeqKYmgZOCBJOdjPUJnqZDAgEbtBIJNKlDzNxg/viewform',i:'https://i.ibb.co/ds6cMJHb/BG-MI.jpg'},
 {t:'Capture The Flag',c:'Coding',d:'Mar 01',v:'Online',x:'Cybersecurity challenge to exploit systems.',f:'https://shellctf.me/',i:'https://i.ibb.co/rKMgFjGJ/ctf.jpg'},
 {t:'Cricket',c:'Outdoor Games',d:'Mar 01',v:'Campus Ground',x:'Full-scale cricket tournament.',f:'',i:'https://i.ibb.co/1YPrcbj6/cricket.jpg'},
 {t:'Blood on the Clocktower',c:'Brainstorming',d:'Mar 02',v:'TBA',x:'Social deduction game.',f:'',i:''},
 {t:'Debate',c:'Brainstorming',d:'Mar 05',v:'206',x:'Showcase critical thinking.',f:G+'1FAIpQLSf407Tys1tiX8NwOsNYY4JgFUEBbLtxUfMnr01B786s0jJ_4g/viewform',i:'https://i.ibb.co/k2BYx8TQ/Debate.jpg'},
 {t:'Chess',c:'Brainstorming',d:'Mar 06',v:'206 / 404',x:'Classic battle of minds.',f:G+'1FAIpQLSdBnFGmWVukZn_Se4paYHexoQQc9I5DT9mDvZtK6yOWx2wfkg/viewform',i:'https://i.ibb.co/73yTDjN/chess.jpg'},
 {t:'Free Fire',c:'Gaming',d:'Mar 07',v:'GF',x:'Mobile esports competition.',f:G+'1FAIpQLSczq6ntDkJuw1XuOSW7SJRiTfc5D_ztiJOg7dSnddBPGZkkXg/viewform',i:'https://i.ibb.co/tppBMJSR/free-fire.jpg'},
 {t:'Quiz',c:'Brainstorming',d:'Mar 07',v:'206',x:'Fast-paced quiz competition.',f:G+'1FAIpQLSdRKvefa-pdSjCuByZEjV3R7j9mW3i3uGFwQ-Uk_se6XunCnA/viewform',i:'https://i.ibb.co/fVxd7yf2/Chaturanga.jpg'},
 {t:'Football',c:'Outdoor Games',d:'Mar 08',v:'Campus Ground',x:'Inter-team football matches.',f:'',i:'https://i.ibb.co/VYHyWT4X/football.jpg'},
 {t:'Badminton',c:'Outdoor Games',d:'Mar 09',v:'Campus Ground',x:'Agility and endurance matches.',f:'',i:'https://i.ibb.co/VpQL47Xp/smash.jpg'},
 {t:'eFootball',c:'Gaming',d:'Mar 09',v:'Offline',x:'Competitive football esports.',f:G+'1FAIpQLSc5UkzzWXOri9JdvnDR2F7_rn-bFAmzdPSyn62XF0AxKkTPOA/viewform',i:'https://i.ibb.co/PsGcQjnm/e-Football.jpg'},
 {t:'Hackathon',c:'Coding',d:'Mar 10',v:'206',x:'Build innovative solutions in a high-intensity hackathon.',f:G+'1FAIpQLScQGdLgD49HjMhYIduyOpQ8YV46qF0My4VzDyHPOhz7qZBqEg/viewform',i:'https://i.ibb.co/5xGXvLJ5/nexgenhack.jpg'},
 {t:'Treasure Hunt',c:'Misc',d:'Mar 11',v:'206 / 207',x:'Solve clues and uncover treasure.',f:G+'1FAIpQLSeM0fiE1PjRc1szOXip3JWlE1Y08er3MWfZVDKJ3mNAVkzjdg/viewform',i:'https://i.ibb.co/JW63wcP7/treasure-hunt.jpg'},
 {t:'Valorant',c:'Gaming',d:'Mar 12-13',v:'206',x:'Tactical shooter tournament.',f:'',i:''},
 {t:'EAFC',c:'Gaming',d:'Mar 12',v:'209',x:'Football gaming competition.',f:'',i:''},
 {t:'External Event',c:'Cultural',d:'Mar 15',v:'Campus Ground',x:'External performances and attractions.',f:'',i:'',soon:true}
];
/* Optional extra fields per event: tm:'10:00 AM' (time), p:'Rs 20,000' (prize), s:'2-4' (team size), r:'rulebook link' */
/* ================================================================ */

const cats = [...new Set(EVENTS.map(e => e.c))];
const $ = id => document.getElementById(id);
const COL = {Coding:'#f7b500', Gaming:'#e8604f', Brainstorming:'#f2e9d6', 'Outdoor Games':'#8fbf6a', Misc:'#d98a3d', Cultural:'#c9709a'};
const colOf = c => COL[c] || '#f7b500';
const dayMonth = d => { const m = d.match(/^([A-Za-z]+)\s+(.+)$/); return m ? {m: m[1].toUpperCase().slice(0, 3), n: m[2]} : {m: '', n: d}; };
let cat = 'All', q = '';
const failedPosters = new Set();

// stats strip
const dayCount = new Set(EVENTS.map(e => e.d)).size;
const canRegister = e => REFLEXONS.eventRegistrationConfirmed && !!e.f && !e.soon;
$('eventNotice').hidden = REFLEXONS.scheduleConfirmed && REFLEXONS.eventRegistrationConfirmed;
$('eventNotice').textContent = !REFLEXONS.scheduleConfirmed ? 'Draft lineup · dates and venues are provisional; verify the official 2027 programme before travelling.' : 'Official event registration links are pending confirmation.';
$('stats').innerHTML = [[EVENTS.length, 'Events'], [cats.length, 'Categories'], [dayCount, REFLEXONS.scheduleConfirmed ? 'Date slots' : 'Draft dates']]
  .map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join('');

// marquee ticker
const tickerHTML = EVENTS.map(e => `<span>${e.t} <em>${e.d}</em></span>`).join('');
$('marquee').innerHTML = `<div class="track">${tickerHTML}${tickerHTML}</div>`;

// Filters and search: one compact catalogue instead of separate scrolling rows.
const filterBar = $('filters');
filterBar.innerHTML = ['All', ...cats].map(c =>
  `<button type="button" data-c="${c}" aria-pressed="${c === 'All'}"${c === 'All' ? ' class="on"' : ''}>${c}<i>${c === 'All' ? EVENTS.length : EVENTS.filter(e => e.c === c).length}</i></button>`).join('');
filterBar.onclick = ev => {
  const b = ev.target.closest('button'); if (!b) return;
  cat = b.dataset.c;
  [...filterBar.children].forEach(x => {
    x.classList.toggle('on', x === b);
    x.setAttribute('aria-pressed', String(x === b));
  });
  render();
};
$('search').oninput = ev => { q = ev.target.value.trim().toLowerCase(); render(); };

// Posters are optional: a missing or failed image gets a readable text-first card.
function card(e) {
  const i = EVENTS.indexOf(e), {m, n} = dayMonth(e.d);
  const st = e.soon ? 'Coming soon' : canRegister(e) ? 'Register' : 'Details';
  const hasPoster = !!e.i && !failedPosters.has(i);
  return `<article class="ev${hasPoster ? '' : ' no-poster'}" data-i="${i}" style="--c:${colOf(e.c)}" tabindex="0" role="button" aria-label="View details for ${e.t}">
    <div class="pic">${hasPoster ? `<img src="${e.i}" alt="" loading="lazy" decoding="async">` : ''}</div><div class="glow"></div>
    <div class="stub"><b>${n}</b><span>${m}</span></div>
    <div class="info"><small>${e.c}</small><h3>${e.t}</h3><p class="ev-desc">${e.x}</p>
    <div class="row2"><span>${e.v}</span><em class="chip${st === 'Register' ? ' open' : ''}">${st}</em></div></div></article>`;
}

// A single responsive grid fills each row. In All, related events stay adjacent,
// but a small category no longer reserves an entire horizontal section.
const resultCount = document.createElement('p');
resultCount.className = 'event-results';
resultCount.setAttribute('role', 'status');
$('grid').before(resultCount);
function render() {
  const g = $('grid');
  const ordered = cat === 'All' ? cats.flatMap(c => EVENTS.filter(e => e.c === c)) : EVENTS.filter(e => e.c === cat);
  const list = ordered.filter(e => [e.t, e.c, e.x, e.v].join(' ').toLowerCase().includes(q));
  resultCount.textContent = list.length === EVENTS.length
    ? `Showing all ${EVENTS.length} events`
    : `Showing ${list.length} of ${EVENTS.length} events`;
  g.className = 'grid';
  g.innerHTML = list.length ? list.map(card).join('') : '<p class="none">No matching events. Try a different category or search.</p>';
}

// Keep the fallback persistent when users switch filters and return to a card.
$('grid').addEventListener('error', ev => {
  if (ev.target.tagName !== 'IMG') return;
  const c = ev.target.closest('.ev');
  if (!c) return;
  failedPosters.add(+c.dataset.i);
  c.classList.add('no-poster');
  ev.target.remove();
}, true);
render();

// 3D tilt + cursor glow (mouse devices only)
const gridEl = $('grid');
if (matchMedia('(hover:hover) and (pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gridEl.addEventListener('pointermove', ev => {
    const c = ev.target.closest('.ev'); if (!c) return;
    const r = c.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
    c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
    c.style.transform = `rotateY(${(x - .5) * 10}deg) rotateX(${(.5 - y) * 10}deg) translateY(-4px)`;
  });
  gridEl.addEventListener('pointerout', ev => { const c = ev.target.closest('.ev'); if (c) c.style.transform = ''; });
}

// detail popup
function openEv(i) {
  const e = EVENTS[i];
  const hasPoster = !!e.i && !failedPosters.has(i);
  const bg = hasPoster ? ` style="background-image:url('${e.i}')"` : '';
  $('evBody').classList.toggle('text-only', !hasPoster);
  const act = canRegister(e) ? `<a class="cta" href="${e.f}" target="_blank" rel="noopener">Register now</a>`
    : `<span class="chip">${e.soon ? 'Coming soon' : 'Registration opens soon'}</span>`;
  $('evBody').innerHTML = `<div class="mpic"${bg}></div><div class="mtxt" style="--c:${colOf(e.c)}">
    <small>${e.c}</small><h3>${e.t}</h3><p>${e.x}</p>
    <dl><div><dt>${REFLEXONS.scheduleConfirmed ? 'Date' : 'Draft date'}</dt><dd>${e.d}</dd></div><div><dt>${REFLEXONS.scheduleConfirmed ? 'Venue' : 'Draft venue'}</dt><dd>${e.v}</dd></div>${e.tm ? `<div><dt>Time</dt><dd>${e.tm}</dd></div>` : ''}${e.p ? `<div><dt>Prize</dt><dd>${e.p}</dd></div>` : ''}${e.s ? `<div><dt>Team size</dt><dd>${e.s}</dd></div>` : ''}</dl>${e.r && REFLEXONS.eventRegistrationConfirmed ? `<a class="rule" href="${e.r}" target="_blank" rel="noopener">Rulebook ↗</a>` : ''}${act}</div>`;
  $('evModal').showModal();
}
gridEl.addEventListener('click', ev => {
  const c = ev.target.closest('.ev'); if (c) openEv(+c.dataset.i);
});
gridEl.addEventListener('keydown', ev => {
  if (ev.key === 'Enter' || ev.key === ' ') {
    const c = ev.target.closest('.ev');
    if (c) { ev.preventDefault(); openEv(+c.dataset.i); }
  }
});
$('evClose').onclick = () => $('evModal').close();
$('evModal').addEventListener('click', ev => { if (ev.target === $('evModal')) $('evModal').close(); });