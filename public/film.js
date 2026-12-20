(() => {
  const hero = document.getElementById('hero-film');
  const full = document.getElementById('full-film');
  const dlg = document.getElementById('film-dialog');
  const toggle = document.getElementById('film-toggle');
  const audio = document.getElementById('film-sound');
  const open = document.getElementById('film-full-open');
  const status = document.getElementById('film-status');
  let userPaused = matchMedia('(prefers-reduced-motion: reduce)').matches, resume = false;
  if (userPaused) hero.autoplay = false;
  function syncPlay() {
    const paused = hero.paused;
    document.getElementById('film-toggle-icon').textContent = paused ? '▷' : 'Ⅱ';
    document.getElementById('film-toggle-text').textContent = paused ? 'Oynat' : 'Duraklat';
    toggle.setAttribute('aria-label', paused ? 'Videoyu oynat' : 'Videoyu duraklat');
  }
  function syncSound() {
    audio.setAttribute('aria-pressed', String(!hero.muted));
    document.getElementById('film-sound-text').textContent = hero.muted ? 'Sesi aç' : 'Sesi kapat';
    document.getElementById('film-sound-wave').setAttribute('d', hero.muted ? 'm16 9 5 6m0-6-5 6' : 'M15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12');
  }
  hero.addEventListener('play', syncPlay);
  hero.addEventListener('pause', syncPlay);
  hero.addEventListener('volumechange', syncSound);
  toggle.addEventListener('click', () => {
    if (hero.paused) { userPaused = false; hero.play().catch(syncPlay); }
    else { userPaused = true; hero.pause(); }
  });
  audio.addEventListener('click', () => { hero.muted = !hero.muted; syncSound(); });
  open.addEventListener('click', () => {
    resume = !hero.paused;
    hero.pause();
    full.currentTime = 0;
    dlg.showModal();
    full.play().catch(() => {});
  });
  document.getElementById('film-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('close', () => {
    full.pause();
    if (resume && !userPaused) hero.play().catch(syncPlay);
  });
  syncPlay(); syncSound();
  // Join the original file's binary parts without re-encoding or modifying a single byte.
  Promise.all(['00', '01', '02', '03', '04'].map(async part => {
    const response = await fetch('/assets/premium/original-film-' + part + '.bin');
    if (!response.ok) throw new Error('Video download failed');
    return response.arrayBuffer();
  })).then(parts => {
    const source = URL.createObjectURL(new Blob(parts, {type: 'video/mp4'}));
    hero.src = source;
    full.src = source;
    status.hidden = true;
    toggle.disabled = audio.disabled = open.disabled = false;
    if (!userPaused) hero.play().catch(syncPlay);
  }).catch(() => {
    status.textContent = 'Video yüklenemedi. Sayfayı yenileyin.';
  });
})();
