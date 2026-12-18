(function () {
  // Add only verified department milestones and genuine alumni memories.
  // For more years: {y: 2005, t:'Title', x:'Verified memory'}
  const MILESTONES = [
    {y: 1980, t: 'Department founded', x: 'The Department of Computer Science and Engineering begins at the University of Calcutta.'},
    {y: 1985, t: 'The first Reflexons', x: 'The department’s tech fest and reunion is born.'},
    // Historical notes above are from the supplied archive. Confirm before launch.
    {y: 2027, t: 'Reflexons ’27', x: 'A new opportunity for students and alumni to get together, celebrate and reconnect.'}
  ];

  const $ = id => document.getElementById(id);
  const slider = $('yearRange'), big = $('yearBig'), ticks = $('ticks');
  const btn = $('alumniBtn'), status = $('alumniStatus');
  let form = '';
  try { const u = new URL(REFLEXONS.alumniForm); if (['https:', 'http:'].includes(u.protocol)) form = u.href; } catch {}
  if (form) {
    btn.href = form; btn.target = '_blank'; btn.rel = 'noopener';
    btn.textContent = 'Register as alumnus'; status.textContent = 'The alumni form is available.';
  } else {
    btn.href = '#register'; btn.textContent = 'Registration information';
    status.textContent = 'The alumni form will be announced here.';
  }
  ticks.innerHTML = MILESTONES.map(m => `<button type="button" data-y="${m.y}" aria-pressed="false">${m.y}</button>`).join('');
  function update() {
    const y = Number(slider.value);
    big.textContent = y;
    const m = MILESTONES.find(m => m.y === y);
    $('mTitle').textContent = m ? m.t : `Archive · ${y}`;
    $('mText').textContent = m ? m.x : 'No memory for this year has been published yet. Alumni can help the department build this archive.';
    [...ticks.children].forEach(b => {
      const active = Number(b.dataset.y) === y;
      b.classList.toggle('on', active);
      b.setAttribute('aria-pressed', String(active));
    });
    $('yearPrev').disabled = y <= Number(slider.min);
    $('yearNext').disabled = y >= Number(slider.max);
  }
  function move(n) {
    slider.value = Math.max(Number(slider.min), Math.min(Number(slider.max), Number(slider.value) + n));
    update();
  }
  ticks.onclick = e => { const b = e.target.closest('button'); if (b) { slider.value = b.dataset.y; update(); } };
  $('yearPrev').onclick = () => move(-1);
  $('yearNext').onclick = () => move(1);
  slider.oninput = update;
  update();
})();