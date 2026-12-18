/* ====== SETTINGS ====== */
const FEST_DATE = new Date(REFLEXONS.festDate); // edit the launch settings in index.html
/* ====================== */

// ---- Preloader: boot text + year counter 1985 -> 2027 ----
const pre = document.getElementById('preloader'), yrEl = document.getElementById('yr'), logEl = document.getElementById('log');
const bootLines = ['> booting reflexons.exe', '> mounting department archive', '> loading the Reflexons archive', '> ready'];
document.body.classList.add('loading');
bootLines.forEach((l, i) => setTimeout(() => logEl.textContent += l + '\n', 400 + i * 650));

function scramble(el, text) {
  const chars = '01<>/{}#$%&'; let f = 0;
  const id = setInterval(() => {
    el.textContent = [...text].map((c, i) => i < f / 2 ? c : chars[Math.floor(Math.random() * chars.length)]).join('');
    if (++f > text.length * 2) { el.textContent = text; clearInterval(id); }
  }, 40);
}
let entryDone = false;
function finishLoad() {
  if (entryDone) return; entryDone = true;
  pre.classList.add('done'); document.body.classList.remove('loading');
  scramble(document.getElementById('title'), 'REFLEXONS');
}
const t0 = performance.now();
function yearStep(now) {
  const k = Math.min(1, (now - t0) / 2600), e = 1 - Math.pow(1 - k, 3);
  yrEl.textContent = Math.round(1985 + 42 * e);
  if (k < 1) return requestAnimationFrame(yearStep);
  setTimeout(() => document.readyState === 'complete' ? finishLoad() : addEventListener('load', finishLoad), 300);
}
requestAnimationFrame(yearStep);
setTimeout(finishLoad, 5500);

// ---- Video: two copies crossfade, so the loop never goes blank ----
const bgv = document.getElementById('bgv'), bgv2 = document.getElementById('bgv2'), vbtn = document.getElementById('vbtn');
const vids = [bgv, bgv2];
const TRIM_END = 5;   // seconds hidden at the END of the video (raise it if you still see the face)
const FADE = 1.2;     // crossfade length in seconds
let cur = 0, swapping = false;
vids.forEach(v => { v.muted = true; v.querySelector('source').addEventListener('error', () => {vids.forEach(x => x.style.display = 'none'); vbtn.hidden = true;}); });
const endOf = v => Math.max(3, (v.duration || 10) - TRIM_END);
const tryPlay = () => vids[cur].play().catch(() => {});
tryPlay(); bgv.addEventListener('canplay', tryPlay);
['click', 'scroll', 'mousemove', 'touchstart'].forEach(ev => addEventListener(ev, tryPlay, {once: true}));
vids.forEach((v, i) => v.addEventListener('timeupdate', () => {
  if (i !== cur || swapping || v.paused) return;
  if (v.currentTime >= endOf(v) - FADE) {
    swapping = true;
    const n = vids[1 - cur]; n.currentTime = 0;
    n.play().then(() => {
      n.classList.add('on'); v.classList.remove('on');
      setTimeout(() => { v.pause(); cur = 1 - cur; swapping = false; }, FADE * 1000 + 150);
    }).catch(() => { swapping = false; });
  }
}));
vbtn.onclick = () => {
  const v = vids[cur];
  if (v.paused) { v.play(); vbtn.textContent = 'Pause video'; } else { v.pause(); vbtn.textContent = 'Play video'; }
};

// ---- Countdown ----
const pad = n => String(n).padStart(2, '0');
const cd = ['d', 'h', 'm', 's'].map(id => document.getElementById(id));
const dateLabel = document.getElementById('dateNote');
document.getElementById('festTag').textContent = (REFLEXONS.edition ? REFLEXONS.edition + ' ' : '') + 'Annual Tech Fest & Reunion';
const dateReady = Number.isFinite(FEST_DATE.getTime());
dateLabel.textContent = REFLEXONS.scheduleConfirmed && dateReady
  ? 'Starts ' + new Intl.DateTimeFormat('en-IN',{dateStyle:'long',timeStyle:'short',timeZone:'Asia/Kolkata'}).format(FEST_DATE) + ' IST'
  : dateReady ? 'Planning countdown · official dates to be confirmed' : 'Official dates to be announced';
if (!dateReady) document.querySelector('.count').hidden = true;
function clockTick() {
  if (!dateReady) return;
  const diff = Math.max(0, FEST_DATE - new Date());
  [Math.floor(diff / 864e5), Math.floor(diff / 36e5) % 24, Math.floor(diff / 6e4) % 60, Math.floor(diff / 1e3) % 60]
    .forEach((v, i) => cd[i].textContent = pad(v));
}
clockTick(); setInterval(clockTick, 1000);

// ---- Mouse parallax ----
const layers = document.querySelectorAll('[data-depth]');
addEventListener('mousemove', e => {
  const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
  layers.forEach(l => l.style.transform = `translate(${-x * l.dataset.depth}px,${-y * l.dataset.depth}px)`);
});

// ---- Section badge + dock highlight ----
const badge = document.getElementById('badge'), dockLinks = document.querySelectorAll('#dock a');
const names = {home: "REFLEXONS'27", events: 'EVENTS', reunion: 'REUNION', schedule: 'SCHEDULE', register: 'REGISTER', gallery: 'GALLERY', committee: 'COMMITTEE', sponsors: 'SPONSORS', faq: 'FAQ', contact: 'CONTACT'};
let spyBusy = false;
function spy() {
  spyBusy = false;
  const line = innerHeight * .4; let cur = 'home';
  Object.keys(names).forEach(id => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= line) cur = id; });
  document.querySelector('.top').classList.toggle('solid', scrollY > 60);
  badge.textContent = names[cur];
  dockLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur));
}
addEventListener('scroll', () => { if (!spyBusy) { spyBusy = true; requestAnimationFrame(spy); } }, {passive: true});
addEventListener('resize', spy); spy();